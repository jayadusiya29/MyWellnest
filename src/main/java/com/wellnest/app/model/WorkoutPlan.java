package com.wellnest.app.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Setter
@Getter
@Entity
@Table(name = "workout_plans")
public class WorkoutPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer durationDays;

    @Column(columnDefinition = "TEXT")
    private String instructions;

    // Structured exercise data as JSON
    @Column(columnDefinition = "JSON")
    private String exercisesData;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "trainer_id", nullable = false)
    private Trainer trainer;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public WorkoutPlan() {
    }

    public WorkoutPlan(String name, String description, Integer durationDays, String instructions, String exercisesData, User user, Trainer trainer) {
        this.name = name;
        this.description = description;
        this.durationDays = durationDays;
        this.instructions = instructions;
        this.exercisesData = exercisesData;
        this.user = user;
        this.trainer = trainer;
    }
}