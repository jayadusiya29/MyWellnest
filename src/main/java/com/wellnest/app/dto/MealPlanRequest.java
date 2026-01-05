package com.wellnest.app.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class MealPlanRequest {
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
    private List<MealItem> meals;

    @Getter
    @Setter
    public static class MealItem {
        private String mealType; // Breakfast, Lunch, Dinner, Snack
        private String foodName;
        private Integer calories;
        private Double protein; // in grams
        private Double fat; // in grams
        private String notes;

        public MealItem() {
        }

        public MealItem(String mealType, String foodName, Integer calories, Double protein, Double fat, String notes) {
            this.mealType = mealType;
            this.foodName = foodName;
            this.calories = calories;
            this.protein = protein;
            this.fat = fat;
            this.notes = notes;
        }
    }

    public MealPlanRequest() {
    }

    public MealPlanRequest(String name, String description, Integer durationDays, String instructions, List<MealItem> meals) {
        this.name = name;
        this.description = description;
        this.durationDays = durationDays;
        this.instructions = instructions;
        this.meals = meals;
    }
}