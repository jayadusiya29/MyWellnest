import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp, FiUser, FiCalendar } from 'react-icons/fi';

const WorkoutPlanCard = ({ workoutPlan }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!workoutPlan) return null;

  return (
    <div style={{
      backgroundColor: '#dcfce7',
      border: '2px solid #10b981',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          backgroundColor: '#10b981',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '24px' }}>💪</span>
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ 
            margin: 0, 
            fontSize: '20px', 
            fontWeight: 'bold', 
            color: '#065f46' 
          }}>
            {workoutPlan.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FiUser size={14} color="#065f46" />
              <span style={{ fontSize: '14px', color: '#065f46' }}>
                by {workoutPlan.trainerName}
              </span>
            </div>
            {workoutPlan.durationDays && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FiCalendar size={14} color="#065f46" />
                <span style={{ fontSize: '14px', color: '#065f46' }}>
                  {workoutPlan.durationDays} days
                </span>
              </div>
            )}
          </div>
        </div>
        <div style={{
          padding: '6px 12px',
          backgroundColor: '#10b981',
          color: 'white',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          WORKOUT PLAN
        </div>
      </div>

      {workoutPlan.description && (
        <p style={{ 
          margin: '0 0 16px 0', 
          color: '#065f46', 
          fontSize: '16px',
          lineHeight: '1.5'
        }}>
          {workoutPlan.description}
        </p>
      )}

      {/* Structured Exercises Display */}
      {workoutPlan.exercises && workoutPlan.exercises.length > 0 && (
        <div style={{ marginBottom: '16px' }}>
          <h4 style={{ 
            margin: '0 0 12px 0', 
            color: '#065f46', 
            fontSize: '16px',
            fontWeight: 'bold'
          }}>
            Exercise Plan Details:
          </h4>
          <div style={{ display: 'grid', gap: '8px' }}>
            {workoutPlan.exercises.map((exercise, index) => (
              <div key={index} style={{
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '6px',
                padding: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ 
                      backgroundColor: '#10b981', 
                      color: 'white', 
                      padding: '2px 8px', 
                      borderRadius: '12px', 
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {exercise.exerciseType}
                    </span>
                    <span style={{ fontWeight: 'bold', color: '#065f46' }}>
                      {exercise.exerciseName}
                    </span>
                  </div>
                  {exercise.duration && (
                    <span style={{ 
                      fontSize: '14px', 
                      color: '#065f46',
                      fontWeight: 'bold'
                    }}>
                      {exercise.duration} min
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#065f46' }}>
                  {exercise.sets && (
                    <span>Sets: {exercise.sets}</span>
                  )}
                  {exercise.reps && (
                    <span>Reps: {exercise.reps}</span>
                  )}
                </div>
                
                {exercise.notes && (
                  <div style={{ 
                    marginTop: '8px', 
                    fontSize: '12px', 
                    color: '#065f46',
                    fontStyle: 'italic'
                  }}>
                    {exercise.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ borderTop: '1px solid #10b981', paddingTop: '16px' }}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: '#065f46',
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
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '8px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            <pre style={{
              margin: 0,
              fontFamily: 'inherit',
              fontSize: '14px',
              color: '#065f46',
              lineHeight: '1.6',
              whiteSpace: 'pre-wrap'
            }}>
              {workoutPlan.instructions}
            </pre>
          </div>
        )}
      </div>

      <div style={{
        marginTop: '16px',
        fontSize: '12px',
        color: '#065f46',
        opacity: 0.8
      }}>
        Created: {new Date(workoutPlan.createdAt).toLocaleDateString()}
        {workoutPlan.updatedAt !== workoutPlan.createdAt && (
          <span> • Updated: {new Date(workoutPlan.updatedAt).toLocaleDateString()}</span>
        )}
      </div>
    </div>
  );
};

export default WorkoutPlanCard;