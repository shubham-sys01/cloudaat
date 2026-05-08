package com.voting.service;

import com.voting.audit.AuditableAction;
import com.voting.domain.Election;
import com.voting.domain.ElectionStatus;
import com.voting.domain.User;
import com.voting.domain.Vote;
import com.voting.dto.VoteDtos;
import com.voting.encryption.EncryptionService;
import com.voting.exception.AppException;
import com.voting.repository.CandidateRepository;
import com.voting.repository.ElectionRepository;
import com.voting.repository.UserRepository;
import com.voting.repository.VoteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class VoteService {
    private final VoteRepository voteRepository;
    private final UserRepository userRepository;
    private final ElectionRepository electionRepository;
    private final CandidateRepository candidateRepository;
    private final EncryptionService encryptionService;

    @AuditableAction("VOTE_CAST")
    public VoteDtos.VoteResponse castVote(String voterEmail, VoteDtos.VoteRequest request) {
        User voter = userRepository.findByEmail(voterEmail).orElseThrow(() -> new AppException("Voter not found"));
        Election election = electionRepository.findById(request.getElectionId()).orElseThrow(() -> new AppException("Election not found"));
        if (election.getStatus() != ElectionStatus.ACTIVE) {
            throw new AppException("Election is not active");
        }
        if (!candidateRepository.existsById(request.getCandidateId())) {
            throw new AppException("Candidate not found");
        }
        if (voteRepository.existsByElectionIdAndVoterId(election.getId(), voter.getId())) {
            throw new AppException("You already voted in this election");
        }
        String payload = election.getId() + ":" + request.getCandidateId();
        String encrypted = encryptionService.encrypt(payload);
        voteRepository.save(Vote.builder()
                .election(election)
                .voter(voter)
                .encryptedCandidatePayload(encrypted)
                .castAt(LocalDateTime.now())
                .build());
        return new VoteDtos.VoteResponse("Vote cast successfully");
    }

    public Map<Long, Long> results(Long electionId) {
        Election election = electionRepository.findById(electionId).orElseThrow(() -> new AppException("Election not found"));
        if (election.getStatus() != ElectionStatus.COMPLETED) {
            throw new AppException("Results are available only after completion");
        }
        Map<Long, Long> count = new HashMap<>();
        for (String encrypted : voteRepository.findEncryptedPayloadsByElection(electionId)) {
            String[] parts = encryptionService.decrypt(encrypted).split(":");
            Long candidateId = Long.parseLong(parts[1]);
            count.put(candidateId, count.getOrDefault(candidateId, 0L) + 1);
        }
        return count;
    }

    public List<Long> votedElectionIds(String voterEmail) {
        User voter = userRepository.findByEmail(voterEmail).orElseThrow(() -> new AppException("Voter not found"));
        return voteRepository.findByVoterId(voter.getId())
                .stream()
                .map(v -> v.getElection().getId())
                .distinct()
                .toList();
    }
}
