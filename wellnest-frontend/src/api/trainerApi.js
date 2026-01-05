// src/api/trainerApi.js
import apiClient from "./apiClient";

/**
 * Trainer API - connects frontend to Spring Boot backend
 */

// Get all trainers
export const getAllTrainers = () => apiClient.get("/trainers");

// Match trainers based on goal and location filters
export const matchTrainers = (goal = 'All', location = 'Any') => {
    return apiClient.get("/trainers/match", {
        params: { goal, location }
    });
};

// Get a specific trainer by ID
export const getTrainerById = (id) => apiClient.get(`/trainers/${id}`);

// Get all users enrolled with the authenticated trainer
export const fetchEnrolledUsers = () => apiClient.get("/trainers/enrolled-users");

// Plan Assignment Functions

// Assign meal plan to a user
export const assignMealPlan = (userId, planData) => {
    return apiClient.post(`/trainers/assign-meal-plan/${userId}`, planData);
};

// Assign workout plan to a user
export const assignWorkoutPlan = (userId, planData) => {
    return apiClient.post(`/trainers/assign-workout-plan/${userId}`, planData);
};

// Update meal plan
export const updateMealPlan = (planId, planData) => {
    return apiClient.put(`/trainers/meal-plan/${planId}`, planData);
};

// Update workout plan
export const updateWorkoutPlan = (planId, planData) => {
    return apiClient.put(`/trainers/workout-plan/${planId}`, planData);
};

// Delete meal plan
export const deleteMealPlan = (planId) => {
    return apiClient.delete(`/trainers/meal-plan/${planId}`);
};

// Delete workout plan
export const deleteWorkoutPlan = (planId) => {
    return apiClient.delete(`/trainers/workout-plan/${planId}`);
};

// Get meal plan for editing
export const getMealPlan = (planId) => {
    return apiClient.get(`/trainers/meal-plan/${planId}`);
};

// Get workout plan for editing
export const getWorkoutPlan = (planId) => {
    return apiClient.get(`/trainers/workout-plan/${planId}`);
};
