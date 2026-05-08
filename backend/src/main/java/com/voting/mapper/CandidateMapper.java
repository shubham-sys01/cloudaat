package com.voting.mapper;

import com.voting.domain.Candidate;
import com.voting.dto.CandidateDtos;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface CandidateMapper {
    @Mapping(target = "electionId", source = "election.id")
    CandidateDtos.CandidateResponse toResponse(Candidate candidate);
}
