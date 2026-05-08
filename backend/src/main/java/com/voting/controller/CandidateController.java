package com.voting.controller;

import com.voting.dto.CandidateDtos;
import com.voting.service.CandidateService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/candidates")
public class CandidateController {
    private final CandidateService candidateService;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public CandidateDtos.CandidateResponse create(@Valid @RequestBody CandidateDtos.CandidateRequest request) {
        return candidateService.create(request);
    }

    @GetMapping("/election/{electionId}")
    public List<CandidateDtos.CandidateResponse> byElection(@PathVariable Long electionId) {
        return candidateService.byElection(electionId);
    }
}
