import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp, FiUser, FiCalendar } from 'react-icons/fi';

const MealPlanCard = ({ mealPlan }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!mealPlan) return null;

  return (
    <div style={{
      backgroundColor: '#fef3c7',
      border: '2px solid #f59e0b',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          backgroundColor: '#f59e0b',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '24px' }}>🍽️</span>
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ 
            margin: 0, 
            fontSize: '20px', 
            fontWeight: 'bold', 
            color: '#92400e' 
          }}>
            {mealPlan.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FiUser size={14} color="#92400e" />
              <span style={{ fontSize: '14px', color: '#92400e' }}>
                by {mealPlan.trainerName}
              </span>
            </div>
            {mealPlan.durationDays && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FiCalendar size={14} color="#92400e" />
                <span style={{ fontSize: '14px', color: '#92400e' }}>
                  {mealPlan.durationDays} days
                </span>
              </div>
            )}
          </div>
        </div>
        <div style={{
          padding: '6px 12px',
          backgroundColor: '#f59e0b',
          color: 'white',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          MEAL PLAN
        </div>
      </div>

      {mealPlan.description && (
        <p style={{ 
          margin: '0 0 16px 0', 
          color: '#92400e', 
          fontSize: '16px',
          lineHeight: '1.5'
        }}>
          {mealPlan.description}
        </p>
      )}

      {/* Structured Meals Display */}
      {mealPlan.meals && mealPlan.meals.length > 0 && (
        <div style={{ marginBottom: '16px' }}>
          <h4 style={{ 
            margin: '0 0 12px 0', 
            color: '#92400e', 
            fontSize: '16px',
            fontWeight: 'bold'
          }}>
            Meal Plan Details:
          </h4>
          <div style={{ display: 'grid', gap: '8px' }}>
            {mealPlan.meals.map((meal, index) => (
              <div key={index} style={{
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '6px',
                padding: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ 
                      backgroundColor: '#f59e0b', 
                      color: 'white', 
                      padding: '2px 8px', 
                      borderRadius: '12px', 
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {meal.mealType}
                    </span>
                    <span style={{ fontWeight: 'bold', color: '#92400e' }}>
                      {meal.foodName}
                    </span>
                  </div>
                  {meal.calories && (
                    <span style={{ 
                      fontSize: '14px', 
                      color: '#92400e',
                      fontWeight: 'bold'
                    }}>
                      {meal.calories} cal
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#92400e' }}>
                  {meal.protein && (
                    <span>Protein: {meal.protein}g</span>
                  )}
                  {meal.fat && (
                    <span>Fat: {meal.fat}g</span>
                  )}
                </div>
                
                {meal.notes && (
                  <div style={{ 
                    marginTop: '8px', 
                    fontSize: '12px', 
                    color: '#92400e',
                    fontStyle: 'italic'
                  }}>
                    {meal.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ borderTop: '1px solid #f59e0b', paddingTop: '16px' }}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: '#92400e',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            padding: 0
          }}
        >
          <span>Detailed Instructions</span>
          {isExpanded ? <FiChevronUp size={20} /> : <FiChevronDown size={20} />}
        </button>

        {isExpanded && (
          <div style={{
            marginTop: '12px',
            padding: '16px',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(245, 158, 11, 0.3)'
          }}>
            <pre style={{
              margin: 0,
              fontFamily: 'inherit',
              fontSize: '14px',
              color: '#92400e',
              lineHeight: '1.6',
              whiteSpace: 'pre-wrap'
            }}>
              {mealPlan.instructions}
            </pre>
          </div>
        )}
      </div>

      <div style={{
        marginTop: '16px',
        fontSize: '12px',
        color: '#92400e',
        opacity: 0.8
      }}>
        Created: {new Date(mealPlan.createdAt).toLocaleDateString()}
        {mealPlan.updatedAt !== mealPlan.createdAt && (
          <span> • Updated: {new Date(mealPlan.updatedAt).toLocaleDateString()}</span>
        )}
      </div>
    </div>
  );
};

export default MealPlanCard;