package com.voting.controller;

import com.voting.dto.ElectionDtos;
import com.voting.service.ElectionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/elections")
public class ElectionController {
    private final ElectionService electionService;

    @GetMapping
    public List<ElectionDtos.ElectionResponse> list() {
        return electionService.list();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ElectionDtos.ElectionResponse create(@Valid @RequestBody ElectionDtos.ElectionRequest request) {
        return electionService.create(request);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ElectionDtos.ElectionResponse update(@PathVariable Long id, @Valid @RequestBody ElectionDtos.ElectionRequest request) {
        return electionService.update(id, request);
    }
}
