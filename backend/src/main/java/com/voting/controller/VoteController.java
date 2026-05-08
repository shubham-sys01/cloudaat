package com.voting.controller;

import com.voting.dto.VoteDtos;
import com.voting.service.VoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/votes")
public class VoteController {
    private final VoteService voteService;

    @PreAuthorize("hasRole('VOTER')")
    @PostMapping
    public VoteDtos.VoteResponse cast(@Valid @RequestBody VoteDtos.VoteRequest request, Authentication authentication) {
        return voteService.castVote(authentication.getName(), request);
    }

    @PreAuthorize("hasRole('VOTER')")
    @GetMapping("/my-elections")
    public java.util.List<Long> myVotedElectionIds(Authentication authentication) {
        return voteService.votedElectionIds(authentication.getName());
    }

    @GetMapping("/results/{electionId}")
    public Map<Long, Long> results(@PathVariable Long electionId) {
        return voteService.results(electionId);
    }
}
