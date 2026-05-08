package com.voting.mapper;

import com.voting.audit.AuditLog;
import com.voting.dto.AuditLogResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AuditMapper {
    AuditLogResponse toResponse(AuditLog auditLog);
}
