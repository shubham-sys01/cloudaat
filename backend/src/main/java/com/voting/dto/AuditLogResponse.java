package com.voting.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AuditLogResponse {
    private Long id;
    private String action;
    private String userEmail;
    private String ipAddress;
    private LocalDateTime createdAt;
}
