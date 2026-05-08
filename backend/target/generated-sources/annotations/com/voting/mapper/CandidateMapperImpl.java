package com.voting.mapper;

import com.voting.domain.Candidate;
import com.voting.domain.Election;
import com.voting.dto.CandidateDtos;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-05-08T16:19:24+0000",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class CandidateMapperImpl implements CandidateMapper {

    @Override
    public CandidateDtos.CandidateResponse toResponse(Candidate candidate) {
        if ( candidate == null ) {
            return null;
        }

        CandidateDtos.CandidateResponse candidateResponse = new CandidateDtos.CandidateResponse();

        candidateResponse.setElectionId( candidateElectionId( candidate ) );
        candidateResponse.setId( candidate.getId() );
        candidateResponse.setName( candidate.getName() );
        candidateResponse.setParty( candidate.getParty() );
        candidateResponse.setConstituency( candidate.getConstituency() );

        return candidateResponse;
    }

    private Long candidateElectionId(Candidate candidate) {
        if ( candidate == null ) {
            return null;
        }
        Election election = candidate.getElection();
        if ( election == null ) {
            return null;
        }
        Long id = election.getId();
        if ( id == null ) {
            return null;
        }
        return id;
    }
}
