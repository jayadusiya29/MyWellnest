import React, { useState, useEffect } from 'react';
import { assignWorkoutPlan, updateWorkoutPlan, getWorkoutPlan } from '../api/trainerApi';

const WorkoutPlanModal = ({ isOpen, onClose, user, editingPlan, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    durationDays: '',
    instructions: '',
    exercises: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingPlan, setLoadingPlan] = useState(false);

  // Load existing plan data when editing
  useEffect(() => {
    if (editingPlan && editingPlan.id && isOpen) {
      setLoadingPlan(true);
      getWorkoutPlan(editingPlan.id)
        .then(response => {
          const plan = response.data;
          setFormData({
            name: plan.name || '',
            description: plan.description || '',
            durationDays: plan.durationDays ? plan.durationDays.toString() : '',
            instructions: plan.instructions || '',
            exercises: plan.exercises || []
          });
        })
        .catch(err => {
          console.error('Error loading workout plan:', err);
          setError('Failed to load workout plan data');
        })
        .finally(() => {
          setLoadingPlan(false);
        });
    } else if (!editingPlan) {
      // Reset form for new plan
      setFormData({
        name: '',
        description: '',
        durationDays: '',
        instructions: '',
        exercises: []
      });
    }
  }, [editingPlan, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addExercise = () => {
    setFormData(prev => ({
      ...prev,
      exercises: [...prev.exercises, {
        exerciseType: 'Strength',
        exerciseName: '',
        duration: '',
        sets: '',
        reps: '',
        notes: ''
      }]
    }));
  };

  const removeExercise = (index) => {
    setFormData(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index)
    }));
  };

  const updateExercise = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      exercises: prev.exercises.map((exercise, i) => 
        i === index ? { ...exercise, [field]: value } : exercise
      )
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const planData = {
        ...formData,
        durationDays: formData.durationDays ? parseInt(formData.durationDays) : null,
        exercises: formData.exercises.map(exercise => ({
          ...exercise,
          duration: exercise.duration ? parseInt(exercise.duration) : null,
          sets: exercise.sets ? parseInt(exercise.sets) : null,
          reps: exercise.reps ? parseInt(exercise.reps) : null
        }))
      };

      if (editingPlan && editingPlan.id) {
        // Update existing plan
        await updateWorkoutPlan(editingPlan.id, planData);
      } else {
        // Create new plan
        await assignWorkoutPlan(user.id, planData);
      }
      
      onSuccess();
      onClose();
      setFormData({ 
        name: '', 
        description: '', 
        durationDays: '', 
        instructions: '', 
        exercises: [] 
      });
    } catch (err) {
      setError(`Failed to ${editingPlan ? 'update' : 'assign'} workout plan. Please try again.`);
      console.error(`Error ${editingPlan ? 'updating' : 'assigning'} workout plan:`, err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            {editingPlan ? 'Edit' : 'Assign'} Workout Plan {editingPlan ? 'for' : 'to'} {user?.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {loadingPlan && (
          <div className="mb-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded">
            Loading workout plan data...
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plan Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., Strength Training Program"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (Days)
              </label>
              <input
                type="number"
                name="durationDays"
                value={formData.durationDays}
                onChange={handleChange}
                min="1"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="e.g., 30"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="2"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Brief description of the workout plan"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              General Instructions
            </label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="General guidelines and instructions for the workout plan"
            />
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Exercises
              </label>
              <button
                type="button"
                onClick={addExercise}
                className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
              >
                + Add Exercise
              </button>
            </div>

            {formData.exercises.map((exercise, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 mb-3">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-800">Exercise {index + 1}</h4>
                  <button
                    type="button"
                    onClick={() => removeExercise(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Exercise Type
                    </label>
                    <select
                      value={exercise.exerciseType}
                      onChange={(e) => updateExercise(index, 'exerciseType', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                    >
                      <option value="Strength">Strength</option>
                      <option value="Cardio">Cardio</option>
                      <option value="Flexibility">Flexibility</option>
                      <option value="Balance">Balance</option>
                      <option value="HIIT">HIIT</option>
                      <option value="Endurance">Endurance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Exercise Name
                    </label>
                    <input
                      type="text"
                      value={exercise.exerciseName}
                      onChange={(e) => updateExercise(index, 'exerciseName', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      placeholder="e.g., Push-ups"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Duration (min)
                    </label>
                    <input
                      type="number"
                      value={exercise.duration}
                      onChange={(e) => updateExercise(index, 'duration', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      placeholder="e.g., 15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Sets
                    </label>
                    <input
                      type="number"
                      value={exercise.sets}
                      onChange={(e) => updateExercise(index, 'sets', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      placeholder="e.g., 3"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Reps
                    </label>
                    <input
                      type="number"
                      value={exercise.reps}
                      onChange={(e) => updateExercise(index, 'reps', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      placeholder="e.g., 12"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Notes
                    </label>
                    <input
                      type="text"
                      value={exercise.notes}
                      onChange={(e) => updateExercise(index, 'notes', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500"
                      placeholder="Optional notes"
                    />
                  </div>
                </div>
              </div>
            ))}

            {formData.exercises.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No exercises added yet. Click "Add Exercise" to start building the plan.</p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || loadingPlan}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? (editingPlan ? 'Updating...' : 'Assigning...') : (editingPlan ? 'Update Plan' : 'Assign Plan')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WorkoutPlanModal;