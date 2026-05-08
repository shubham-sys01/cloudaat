package com.voting.service;

import com.voting.audit.AuditableAction;
import com.voting.domain.Election;
import com.voting.domain.ElectionStatus;
import com.voting.dto.ElectionDtos;
import com.voting.exception.AppException;
import com.voting.mapper.ElectionMapper;
import com.voting.repository.ElectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ElectionService {
    private final ElectionRepository electionRepository;
    private final ElectionMapper electionMapper;

    @AuditableAction("ELECTION_CREATED")
    public ElectionDtos.ElectionResponse create(ElectionDtos.ElectionRequest request) {
        validateRequest(request);
        Election election = Election.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .startsAt(request.getStartsAt())
                .endsAt(request.getEndsAt())
                .status(request.getStatus())
                .build();
        return electionMapper.toResponse(electionRepository.save(election));
    }

    @AuditableAction("ELECTION_UPDATED")
    public ElectionDtos.ElectionResponse update(Long id, ElectionDtos.ElectionRequest request) {
        validateRequest(request);
        Election election = electionRepository.findById(id).orElseThrow(() -> new AppException("Election not found"));
        election.setTitle(request.getTitle());
        election.setDescription(request.getDescription());
        election.setStartsAt(request.getStartsAt());
        election.setEndsAt(request.getEndsAt());
        election.setStatus(request.getStatus());
        return electionMapper.toResponse(electionRepository.save(election));
    }

    public List<ElectionDtos.ElectionResponse> list() {
        return electionRepository.findAll().stream().map(electionMapper::toResponse).toList();
    }

    private void validateRequest(ElectionDtos.ElectionRequest request) {
        if (!request.getEndsAt().isAfter(request.getStartsAt())) {
            throw new AppException("Election end time must be after start time");
        }
        LocalDateTime now = LocalDateTime.now();
        if (request.getStatus() == ElectionStatus.UPCOMING && !request.getStartsAt().isAfter(now)) {
            throw new AppException("Upcoming election must start in the future");
        }
        if (request.getStatus() == ElectionStatus.ACTIVE && (now.isBefore(request.getStartsAt()) || now.isAfter(request.getEndsAt()))) {
            throw new AppException("Active election must be within the start and end time window");
        }
        if (request.getStatus() == ElectionStatus.COMPLETED && request.getEndsAt().isAfter(now)) {
            throw new AppException("Completed election must have an end time in the past");
        }
    }
}
