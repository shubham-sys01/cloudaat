package com.voting.dto;

import com.voting.domain.ElectionStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

public class ElectionDtos {
    @Data
    public static class ElectionRequest {
        @NotBlank
        private String title;
        @NotBlank
        private String description;
        @NotNull
        private LocalDateTime startsAt;
        @NotNull
        private LocalDateTime endsAt;
        @NotNull
        private ElectionStatus status;
    }

    @Data
    public static class ElectionResponse {
        private Long id;
        private String title;
        private String description;
        private ElectionStatus status;
        private LocalDateTime startsAt;
        private LocalDateTime endsAt;
    }
}
