package com.voting.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

public class VoteDtos {
    @Data
    public static class VoteRequest {
        @NotNull
        private Long electionId;
        @NotNull
        private Long candidateId;
    }

    @Data
    public static class VoteResponse {
        private final String message;
    }
}
