package com.voting.mapper;

import com.voting.domain.Election;
import com.voting.dto.ElectionDtos;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-05-08T16:19:24+0000",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class ElectionMapperImpl implements ElectionMapper {

    @Override
    public ElectionDtos.ElectionResponse toResponse(Election election) {
        if ( election == null ) {
            return null;
        }

        ElectionDtos.ElectionResponse electionResponse = new ElectionDtos.ElectionResponse();

        electionResponse.setId( election.getId() );
        electionResponse.setTitle( election.getTitle() );
        electionResponse.setDescription( election.getDescription() );
        electionResponse.setStatus( election.getStatus() );
        electionResponse.setStartsAt( election.getStartsAt() );
        electionResponse.setEndsAt( election.getEndsAt() );

        return electionResponse;
    }
}
