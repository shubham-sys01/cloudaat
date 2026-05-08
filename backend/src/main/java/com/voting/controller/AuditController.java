package com.voting.controller;

import com.voting.dto.AuditLogResponse;
import com.voting.service.AuditService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/audit")
public class AuditController {
    private final AuditService auditService;

    @PreAuthorize("hasAnyRole('ADMIN','AUDITOR')")
    @GetMapping
    public List<AuditLogResponse> list() {
        return auditService.list();
    }

    @PreAuthorize("hasAnyRole('ADMIN','AUDITOR')")
    @GetMapping(value = "/export", produces = "text/csv")
    public org.springframework.http.ResponseEntity<byte[]> exportCsv() {
        StringBuilder sb = new StringBuilder("id,action,userEmail,ipAddress,createdAt\n");
        for (AuditLogResponse log : auditService.list()) {
            sb.append(log.getId()).append(",").append(log.getAction()).append(",").append(log.getUserEmail())
                    .append(",").append(log.getIpAddress()).append(",").append(log.getCreatedAt()).append("\n");
        }
        return org.springframework.http.ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=audit-logs.csv")
                .contentType(new MediaType("text", "csv"))
                .body(sb.toString().getBytes(StandardCharsets.UTF_8));
    }
}
