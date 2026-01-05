import React, { useState, useEffect } from 'react';
import { assignMealPlan, updateMealPlan, getMealPlan } from '../api/trainerApi';

const MealPlanModal = ({ isOpen, onClose, user, editingPlan, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    durationDays: '',
    instructions: '',
    meals: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingPlan, setLoadingPlan] = useState(false);

  // Load existing plan data when editing
  useEffect(() => {
    if (editingPlan && editingPlan.id && isOpen) {
      setLoadingPlan(true);
      getMealPlan(editingPlan.id)
        .then(response => {
          const plan = response.data;
          setFormData({
            name: plan.name || '',
            description: plan.description || '',
            durationDays: plan.durationDays ? plan.durationDays.toString() : '',
            instructions: plan.instructions || '',
            meals: plan.meals || []
          });
        })
        .catch(err => {
          console.error('Error loading meal plan:', err);
          setError('Failed to load meal plan data');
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
        meals: []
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

  const addMeal = () => {
    setFormData(prev => ({
      ...prev,
      meals: [...prev.meals, {
        mealType: 'Breakfast',
        foodName: '',
        calories: '',
        protein: '',
        fat: '',
        notes: ''
      }]
    }));
  };

  const removeMeal = (index) => {
    setFormData(prev => ({
      ...prev,
      meals: prev.meals.filter((_, i) => i !== index)
    }));
  };

  const updateMeal = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      meals: prev.meals.map((meal, i) => 
        i === index ? { ...meal, [field]: value } : meal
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
        meals: formData.meals.map(meal => ({
          ...meal,
          calories: meal.calories ? parseInt(meal.calories) : null,
          protein: meal.protein ? parseFloat(meal.protein) : null,
          fat: meal.fat ? parseFloat(meal.fat) : null
        }))
      };

      if (editingPlan && editingPlan.id) {
        // Update existing plan
        await updateMealPlan(editingPlan.id, planData);
      } else {
        // Create new plan
        await assignMealPlan(user.id, planData);
      }
      
      onSuccess();
      onClose();
      setFormData({ 
        name: '', 
        description: '', 
        durationDays: '', 
        instructions: '', 
        meals: [] 
      });
    } catch (err) {
      setError(`Failed to ${editingPlan ? 'update' : 'assign'} meal plan. Please try again.`);
      console.error(`Error ${editingPlan ? 'updating' : 'assigning'} meal plan:`, err);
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
            {editingPlan ? 'Edit' : 'Assign'} Meal Plan {editingPlan ? 'for' : 'to'} {user?.name}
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
            Loading meal plan data...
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Weight Loss Meal Plan"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief description of the meal plan"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="General guidelines and instructions for the meal plan"
            />
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Meals
              </label>
              <button
                type="button"
                onClick={addMeal}
                className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
              >
                + Add Meal
              </button>
            </div>

            {formData.meals.map((meal, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 mb-3">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-medium text-gray-800">Meal {index + 1}</h4>
                  <button
                    type="button"
                    onClick={() => removeMeal(index)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Meal Type
                    </label>
                    <select
                      value={meal.mealType}
                      onChange={(e) => updateMeal(index, 'mealType', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Dinner">Dinner</option>
                      <option value="Snack">Snack</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Food Name
                    </label>
                    <input
                      type="text"
                      value={meal.foodName}
                      onChange={(e) => updateMeal(index, 'foodName', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g., Grilled Chicken Salad"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Calories
                    </label>
                    <input
                      type="number"
                      value={meal.calories}
                      onChange={(e) => updateMeal(index, 'calories', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g., 350"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Protein (g)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={meal.protein}
                      onChange={(e) => updateMeal(index, 'protein', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g., 25.5"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Fat (g)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={meal.fat}
                      onChange={(e) => updateMeal(index, 'fat', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="e.g., 12.3"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Notes
                    </label>
                    <input
                      type="text"
                      value={meal.notes}
                      onChange={(e) => updateMeal(index, 'notes', e.target.value)}
                      className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Optional notes"
                    />
                  </div>
                </div>
              </div>
            ))}

            {formData.meals.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No meals added yet. Click "Add Meal" to start building the plan.</p>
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
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? (editingPlan ? 'Updating...' : 'Assigning...') : (editingPlan ? 'Update Plan' : 'Assign Plan')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MealPlanModal;