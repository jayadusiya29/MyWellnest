package com.wellnest.app.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserPlansResponse {
    private MealPlanResponse mealPlan;
    private WorkoutPlanResponse workoutPlan;
    private String trainerName;

    public UserPlansResponse() {
    }

    public UserPlansResponse(MealPlanResponse mealPlan, WorkoutPlanResponse workoutPlan, String trainerName) {
        this.mealPlan = mealPlan;
        this.workoutPlan = workoutPlan;
        this.trainerName = trainerName;
    }
}