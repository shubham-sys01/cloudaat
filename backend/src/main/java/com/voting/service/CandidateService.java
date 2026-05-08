package com.voting.service;

import com.voting.domain.Candidate;
import com.voting.domain.Election;
import com.voting.dto.CandidateDtos;
import com.voting.exception.AppException;
import com.voting.mapper.CandidateMapper;
import com.voting.repository.CandidateRepository;
import com.voting.repository.ElectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CandidateService {
    private final CandidateRepository candidateRepository;
    private final ElectionRepository electionRepository;
    private final CandidateMapper candidateMapper;

    public CandidateDtos.CandidateResponse create(CandidateDtos.CandidateRequest request) {
        Election election = electionRepository.findById(request.getElectionId())
                .orElseThrow(() -> new AppException("Election not found"));
        boolean duplicateName = candidateRepository.findByElectionId(request.getElectionId()).stream()
                .anyMatch(candidate -> candidate.getName().equalsIgnoreCase(request.getName().trim()));
        if (duplicateName) {
            throw new AppException("Candidate with this name already exists in the election");
        }
        Candidate candidate = Candidate.builder()
                .name(request.getName().trim())
                .party(request.getParty().trim())
                .constituency(request.getConstituency().trim())
                .election(election)
                .build();
        return candidateMapper.toResponse(candidateRepository.save(candidate));
    }

    public List<CandidateDtos.CandidateResponse> byElection(Long electionId) {
        return candidateRepository.findByElectionId(electionId).stream().map(candidateMapper::toResponse).toList();
    }
}
