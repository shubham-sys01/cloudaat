package com.voting.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

public class CandidateDtos {
    @Data
    public static class CandidateRequest {
        @NotBlank
        private String name;
        @NotBlank
        private String party;
        @NotBlank
        private String constituency;
        @NotNull
        private Long electionId;
    }

    @Data
    public static class CandidateResponse {
        private Long id;
        private String name;
        private String party;
        private String constituency;
        private Long electionId;
    }
}
