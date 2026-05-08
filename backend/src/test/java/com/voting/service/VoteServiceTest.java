package com.voting.service;

import com.voting.domain.*;
import com.voting.dto.VoteDtos;
import com.voting.encryption.EncryptionService;
import com.voting.repository.CandidateRepository;
import com.voting.repository.ElectionRepository;
import com.voting.repository.UserRepository;
import com.voting.repository.VoteRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class VoteServiceTest {
    private VoteService voteService;
    private VoteRepository voteRepository;
    private UserRepository userRepository;
    private ElectionRepository electionRepository;
    private CandidateRepository candidateRepository;

    @BeforeEach
    void setUp() {
        voteRepository = Mockito.mock(VoteRepository.class);
        userRepository = Mockito.mock(UserRepository.class);
        electionRepository = Mockito.mock(ElectionRepository.class);
        candidateRepository = Mockito.mock(CandidateRepository.class);
        String[] keys = EncryptionService.generateKeys();
        voteService = new VoteService(voteRepository, userRepository, electionRepository, candidateRepository, new EncryptionService(keys[0], keys[1]));
    }

    @Test
    void shouldCastVoteWhenValid() {
        User user = User.builder().id(1L).email("v@x.com").role(Role.VOTER).build();
        Election election = Election.builder().id(10L).status(ElectionStatus.ACTIVE).startsAt(LocalDateTime.now()).endsAt(LocalDateTime.now()).title("x").description("y").build();
        VoteDtos.VoteRequest request = new VoteDtos.VoteRequest();
        request.setElectionId(10L);
        request.setCandidateId(20L);

        when(userRepository.findByEmail("v@x.com")).thenReturn(Optional.of(user));
        when(electionRepository.findById(10L)).thenReturn(Optional.of(election));
        when(candidateRepository.existsById(20L)).thenReturn(true);
        when(voteRepository.existsByElectionIdAndVoterId(10L, 1L)).thenReturn(false);

        VoteDtos.VoteResponse response = voteService.castVote("v@x.com", request);
        assertEquals("Vote cast successfully", response.getMessage());
        Mockito.verify(voteRepository).save(any(Vote.class));
    }
}
