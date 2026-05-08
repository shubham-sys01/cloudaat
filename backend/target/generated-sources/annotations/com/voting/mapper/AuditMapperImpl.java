package com.voting.mapper;

import com.voting.audit.AuditLog;
import com.voting.dto.AuditLogResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-05-08T16:19:24+0000",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class AuditMapperImpl implements AuditMapper {

    @Override
    public AuditLogResponse toResponse(AuditLog auditLog) {
        if ( auditLog == null ) {
            return null;
        }

        AuditLogResponse auditLogResponse = new AuditLogResponse();

        auditLogResponse.setId( auditLog.getId() );
        auditLogResponse.setAction( auditLog.getAction() );
        auditLogResponse.setUserEmail( auditLog.getUserEmail() );
        auditLogResponse.setIpAddress( auditLog.getIpAddress() );
        auditLogResponse.setCreatedAt( auditLog.getCreatedAt() );

        return auditLogResponse;
    }
}
