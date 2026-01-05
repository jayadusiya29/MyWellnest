package com.wellnest.app.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class MealPlanResponse {
    private Long id;
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
    private String trainerName;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<MealPlanRequest.MealItem> meals;

    public MealPlanResponse() {
    }

    public MealPlanResponse(Long id, String name, String description, Integer durationDays, 
                           String instructions, String trainerName, LocalDateTime createdAt, 
                           LocalDateTime updatedAt, List<MealPlanRequest.MealItem> meals) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.durationDays = durationDays;
        this.instructions = instructions;
        this.trainerName = trainerName;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.meals = meals;
    }
}