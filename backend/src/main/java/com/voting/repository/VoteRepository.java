package com.voting.repository;

import com.voting.domain.Vote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface VoteRepository extends JpaRepository<Vote, Long> {
    boolean existsByElectionIdAndVoterId(Long electionId, Long voterId);
    List<Vote> findByVoterId(Long voterId);

    @Query("select v.encryptedCandidatePayload from Vote v where v.election.id = :electionId")
    List<String> findEncryptedPayloadsByElection(@Param("electionId") Long electionId);
}
