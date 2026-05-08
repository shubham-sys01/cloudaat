package com.voting.audit;

import com.voting.repository.AuditLogRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.time.LocalDateTime;

@Aspect
@Component
@RequiredArgsConstructor
public class AuditAspect {
    private final AuditLogRepository auditLogRepository;

    @Pointcut("@annotation(auditableAction)")
    public void auditableMethods(AuditableAction auditableAction) {}

    @AfterReturning(value = "auditableMethods(auditableAction)", argNames = "auditableAction")
    public void logAction(AuditableAction auditableAction) {
        String email = SecurityContextHolder.getContext().getAuthentication() != null
                ? String.valueOf(SecurityContextHolder.getContext().getAuthentication().getPrincipal())
                : "anonymous";
        String ip = "unknown";
        var attrs = RequestContextHolder.getRequestAttributes();
        if (attrs instanceof ServletRequestAttributes sra) {
            HttpServletRequest req = sra.getRequest();
            ip = req.getRemoteAddr();
        }
        auditLogRepository.save(AuditLog.builder()
                .action(auditableAction.value())
                .userEmail(email)
                .ipAddress(ip)
                .createdAt(LocalDateTime.now())
                .build());
    }
}
