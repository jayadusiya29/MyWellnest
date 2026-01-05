package com.wellnest.app.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class EnrolledUserResponse {
    private Long id;
    private String name;
    private String email;
    private String fitnessGoal;
    private Integer age;
    private String gender;
    private Double heightCm;
    private Double weightKg;
    private Double targetWeightKg;
    private LocalDateTime enrollmentDate;
    private boolean hasMealPlan;
    private boolean hasWorkoutPlan;
    private Long mealPlanId;
    private Long workoutPlanId;

    public EnrolledUserResponse() {
    }

    public EnrolledUserResponse(Long id, String name, String email, String fitnessGoal,
            Integer age, String gender, Double heightCm, Double weightKg, 
            Double targetWeightKg, LocalDateTime enrollmentDate, boolean hasMealPlan, boolean hasWorkoutPlan,
            Long mealPlanId, Long workoutPlanId) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.fitnessGoal = fitnessGoal;
        this.age = age;
        this.gender = gender;
        this.heightCm = heightCm;
        this.weightKg = weightKg;
        this.targetWeightKg = targetWeightKg;
        this.enrollmentDate = enrollmentDate;
        this.hasMealPlan = hasMealPlan;
        this.hasWorkoutPlan = hasWorkoutPlan;
        this.mealPlanId = mealPlanId;
        this.workoutPlanId = workoutPlanId;
    }
}