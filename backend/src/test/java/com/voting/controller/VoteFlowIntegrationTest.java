package com.voting.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.voting.domain.*;
import com.voting.dto.AuthDtos;
import com.voting.dto.VoteDtos;
import com.voting.repository.CandidateRepository;
import com.voting.repository.ElectionRepository;
import com.voting.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;

import static org.springframework.http.MediaType.APPLICATION_JSON;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {
        "spring.datasource.url=jdbc:h2:mem:testdb;MODE=PostgreSQL",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "spring.flyway.enabled=false"
})
class VoteFlowIntegrationTest {
    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private ElectionRepository electionRepository;
    @Autowired
    private CandidateRepository candidateRepository;
    @Autowired
    private UserRepository userRepository;

    private Long electionId;
    private Long candidateId;

    @BeforeEach
    void setup() {
        userRepository.deleteAll();
        candidateRepository.deleteAll();
        electionRepository.deleteAll();
        Election election = electionRepository.save(Election.builder()
                .title("College Election")
                .description("Annual election")
                .status(ElectionStatus.ACTIVE)
                .startsAt(LocalDateTime.now().minusHours(1))
                .endsAt(LocalDateTime.now().plusHours(2))
                .build());
        electionId = election.getId();
        candidateId = candidateRepository.save(Candidate.builder()
                .name("Alice")
                .party("Independent")
                .constituency("CSE")
                .election(election)
                .build()).getId();
    }

    @Test
    void shouldRegisterLoginAndCastVote() throws Exception {
        AuthDtos.RegisterRequest registerRequest = new AuthDtos.RegisterRequest();
        registerRequest.setEmail("voter@test.com");
        registerRequest.setPassword("password123");
        registerRequest.setFullName("Voter");
        mockMvc.perform(post("/api/auth/register")
                        .contentType(APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isOk());

        AuthDtos.LoginRequest loginRequest = new AuthDtos.LoginRequest();
        loginRequest.setEmail("voter@test.com");
        loginRequest.setPassword("password123");
        String loginResponse = mockMvc.perform(post("/api/auth/login")
                        .contentType(APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();

        String token = objectMapper.readTree(loginResponse).get("token").asText();
        VoteDtos.VoteRequest voteRequest = new VoteDtos.VoteRequest();
        voteRequest.setElectionId(electionId);
        voteRequest.setCandidateId(candidateId);
        mockMvc.perform(post("/api/votes")
                        .header("Authorization", "Bearer " + token)
                        .contentType(APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(voteRequest)))
                .andExpect(status().isOk());
    }
}
