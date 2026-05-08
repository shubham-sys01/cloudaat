package com.voting.mapper;

import com.voting.domain.Election;
import com.voting.dto.ElectionDtos;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ElectionMapper {
    ElectionDtos.ElectionResponse toResponse(Election election);
}
