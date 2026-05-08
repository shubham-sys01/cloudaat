package com.voting.service;

import com.voting.mapper.AuditMapper;
import com.voting.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuditService {
    private final AuditLogRepository auditLogRepository;
    private final AuditMapper auditMapper;

    public java.util.List<com.voting.dto.AuditLogResponse> list() {
        return auditLogRepository.findAll().stream().map(auditMapper::toResponse).toList();
    }
}
