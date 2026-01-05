package com.wellnest.app.dto;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class WorkoutPlanRequest {
    private String name;
    private String description;
    private Integer durationDays;
    private String instructions;
    private List<ExerciseItem> exercises;

    @Getter
    @Setter
    public static class ExerciseItem {
        private String exerciseType; // Cardio, Strength, Flexibility, etc.
        private String exerciseName;
        private Integer duration; // in minutes
        private Integer sets;
        private Integer reps;
        private String notes;

        public ExerciseItem() {
        }

        public ExerciseItem(String exerciseType, String exerciseName, Integer duration, Integer sets, Integer reps, String notes) {
            this.exerciseType = exerciseType;
            this.exerciseName = exerciseName;
            this.duration = duration;
            this.sets = sets;
            this.reps = reps;
            this.notes = notes;
        }
    }

    public WorkoutPlanRequest() {
    }

    public WorkoutPlanRequest(String name, String description, Integer durationDays, String instructions, List<ExerciseItem> exercises) {
        this.name = name;
        this.description = description;
        this.durationDays = durationDays;
        this.instructions = instructions;
        this.exercises = exercises;
    }
}