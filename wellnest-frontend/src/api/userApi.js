import apiClient from "./apiClient";

// Get current user profile
export const fetchCurrentUser = () => apiClient.get("/users/me");

// Update user profile
export const updateUserProfile = (profileData) => apiClient.put("/users/me/profile", profileData);

// Trainer selection APIs
export const selectTrainer = (trainerId) => apiClient.post(`/users/me/select-trainer/${trainerId}`);

export const getSelectedTrainer = () => apiClient.get("/users/me/selected-trainer");

export const unselectTrainer = () => apiClient.delete("/users/me/selected-trainer");

// Get user's assigned meal and workout plans
export const fetchUserPlans = () => apiClient.get("/users/my-plans");
