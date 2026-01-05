import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUsers, FiBookOpen, FiUser, FiActivity, FiMail, FiTarget, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import { fetchCurrentUser } from "../api/userApi";
import { fetchEnrolledUsers, deleteMealPlan, deleteWorkoutPlan } from "../api/trainerApi";
import MealPlanModal from "../components/MealPlanModal";
import WorkoutPlanModal from "../components/WorkoutPlanModal";

const TrainerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [enrolledUsers, setEnrolledUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(true);
  const [error, setError] = useState("");
  const [usersError, setUsersError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showMealPlanModal, setShowMealPlanModal] = useState(false);
  const [showWorkoutPlanModal, setShowWorkoutPlanModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null); // For editing existing plans

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    
    if (!token) {
      navigate("/");
      return;
    }

    // Redirect non-trainers to regular dashboard
    if (role !== 'ROLE_TRAINER') {
      navigate("/dashboard");
      return;
    }

    const loadUser = async () => {
      try {
        const res = await fetchCurrentUser();
        setUser(res.data);
      } catch (err) {
        setError("Failed to load user");
      } finally {
        setLoading(false);
      }
    };

    const loadEnrolledUsers = async () => {
      try {
        const res = await fetchEnrolledUsers();
        setEnrolledUsers(res.data);
      } catch (err) {
        setUsersError("Failed to load enrolled users");
      } finally {
        setUsersLoading(false);
      }
    };

    loadUser();
    loadEnrolledUsers();
  }, [navigate]);

  const handlePlanAssignmentSuccess = () => {
    // Reload enrolled users to get updated plan status
    const loadEnrolledUsers = async () => {
      try {
        const res = await fetchEnrolledUsers();
        setEnrolledUsers(res.data);
      } catch (err) {
        setUsersError("Failed to reload enrolled users");
      }
    };
    loadEnrolledUsers();
  };

  const handleDeletePlan = async (planId, planType) => {
    if (!window.confirm(`Are you sure you want to delete this ${planType} plan?`)) {
      return;
    }

    try {
      if (planType === 'meal') {
        await deleteMealPlan(planId);
      } else {
        await deleteWorkoutPlan(planId);
      }
      handlePlanAssignmentSuccess(); // Reload the user list
    } catch (err) {
      alert(`Failed to delete ${planType} plan. Please try again.`);
      console.error(`Error deleting ${planType} plan:`, err);
    }
  };

  const openMealPlanModal = (user, existingPlan = null) => {
    setSelectedUser(user);
    setEditingPlan(existingPlan);
    setShowMealPlanModal(true);
  };

  const openWorkoutPlanModal = (user, existingPlan = null) => {
    setSelectedUser(user);
    setEditingPlan(existingPlan);
    setShowWorkoutPlanModal(true);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f8fafc'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{ color: '#ef4444' }}>{error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Trainer Dashboard</h1>
        <p>Welcome back, {user?.name}!</p>
      </div>

      <div className="dashboard-grid">
        {/* Welcome Card */}
        <div className="dash-box" style={{ gridColumn: 'span 2' }}>
          <div className="dash-box-icon">
            <FiUsers />
          </div>
          <h3>Welcome to WellNest Trainer Portal</h3>
          <p>
            As a certified trainer, you have access to essential tools to support your fitness journey 
            and stay connected with the WellNest community.
          </p>
          <div style={{ marginTop: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="/profile" className="link-btn primary">
              <FiUser size={16} />
              Manage Profile
            </a>
            <a href="/blog" className="link-btn outline">
              <FiBookOpen size={16} />
              Health Blog
            </a>
          </div>
        </div>

        {/* My Clients Section */}
        <div className="dash-box" style={{ gridColumn: 'span 2' }}>
          <div className="dash-box-icon">
            <FiUsers />
          </div>
          <h3>My Clients ({enrolledUsers.length})</h3>
          
          {usersLoading ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>
              Loading clients...
            </div>
          ) : usersError ? (
            <div style={{ padding: '20px', textAlign: 'center', color: '#ef4444' }}>
              {usersError}
            </div>
          ) : enrolledUsers.length === 0 ? (
            <div style={{ 
              padding: '20px', 
              textAlign: 'center', 
              color: '#64748b',
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              margin: '12px 0'
            }}>
              <FiUsers size={32} style={{ marginBottom: '8px', opacity: 0.5 }} />
              <p style={{ margin: 0, fontSize: '14px' }}>
                No clients enrolled yet. Share your trainer profile to start building your client base!
              </p>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
              gap: '12px', 
              marginTop: '12px',
              maxHeight: '400px',
              overflowY: 'auto'
            }}>
              {enrolledUsers.map((client) => (
                <div key={client.id} style={{
                  padding: '16px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <FiUser color="#64748b" size={20} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>
                        {client.name}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                        <FiMail size={12} color="#64748b" />
                        <span style={{ fontSize: '12px', color: '#64748b' }}>
                          {client.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {client.fitnessGoal && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <FiTarget size={14} color="#2563eb" />
                      <span style={{ fontSize: '14px', color: '#374151' }}>
                        Goal: {client.fitnessGoal}
                      </span>
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#64748b' }}>
                    {client.age && (
                      <span>Age: {client.age}</span>
                    )}
                    {client.gender && (
                      <span>Gender: {client.gender}</span>
                    )}
                  </div>
                  
                  {(client.weightKg || client.targetWeightKg) && (
                    <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                      {client.weightKg && <span>Current: {client.weightKg}kg</span>}
                      {client.weightKg && client.targetWeightKg && <span> → </span>}
                      {client.targetWeightKg && <span>Target: {client.targetWeightKg}kg</span>}
                    </div>
                  )}

                  {/* Plan Status Indicators */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px', marginBottom: '12px' }}>
                    <div style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 500,
                      backgroundColor: client.hasMealPlan ? '#dcfce7' : '#f3f4f6',
                      color: client.hasMealPlan ? '#166534' : '#6b7280'
                    }}>
                      {client.hasMealPlan ? '✓ Meal Plan' : 'No Meal Plan'}
                    </div>
                    <div style={{
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 500,
                      backgroundColor: client.hasWorkoutPlan ? '#dcfce7' : '#f3f4f6',
                      color: client.hasWorkoutPlan ? '#166534' : '#6b7280'
                    }}>
                      {client.hasWorkoutPlan ? '✓ Workout Plan' : 'No Workout Plan'}
                    </div>
                  </div>

                  {/* Plan Assignment Buttons */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    {/* Meal Plan Section */}
                    <div style={{ flex: 1 }}>
                      {client.hasMealPlan ? (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={() => openMealPlanModal(client, { id: client.mealPlanId })}
                            style={{
                              flex: 1,
                              padding: '6px 8px',
                              fontSize: '11px',
                              fontWeight: 500,
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              backgroundColor: '#f59e0b',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px'
                            }}
                          >
                            <FiEdit2 size={10} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeletePlan(client.mealPlanId, 'meal')}
                            style={{
                              padding: '6px 8px',
                              fontSize: '11px',
                              fontWeight: 500,
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              backgroundColor: '#ef4444',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <FiTrash2 size={10} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => openMealPlanModal(client)}
                          style={{
                            width: '100%',
                            padding: '6px 12px',
                            fontSize: '12px',
                            fontWeight: 500,
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            backgroundColor: '#3b82f6',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px'
                          }}
                        >
                          <FiPlus size={12} />
                          Assign Meal Plan
                        </button>
                      )}
                    </div>

                    {/* Workout Plan Section */}
                    <div style={{ flex: 1 }}>
                      {client.hasWorkoutPlan ? (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={() => openWorkoutPlanModal(client, { id: client.workoutPlanId })}
                            style={{
                              flex: 1,
                              padding: '6px 8px',
                              fontSize: '11px',
                              fontWeight: 500,
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              backgroundColor: '#f59e0b',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '4px'
                            }}
                          >
                            <FiEdit2 size={10} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeletePlan(client.workoutPlanId, 'workout')}
                            style={{
                              padding: '6px 8px',
                              fontSize: '11px',
                              fontWeight: 500,
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              backgroundColor: '#ef4444',
                              color: 'white',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <FiTrash2 size={10} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => openWorkoutPlanModal(client)}
                          style={{
                            width: '100%',
                            padding: '6px 12px',
                            fontSize: '12px',
                            fontWeight: 500,
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            backgroundColor: '#10b981',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px'
                          }}
                        >
                          <FiPlus size={12} />
                          Assign Workout Plan
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <div style={{ 
                    fontSize: '11px', 
                    color: '#64748b', 
                    marginTop: '8px',
                    paddingTop: '8px',
                    borderTop: '1px solid #e2e8f0'
                  }}>
                    Enrolled: {new Date(client.enrollmentDate).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Summary */}
        <div className="dash-box">
          <div className="dash-box-icon">
            <FiUser />
          </div>
          <h3>Your Profile</h3>
          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FiUser color="#64748b" />
                </div>
              )}
              <div>
                <h4 style={{ margin: 0, fontSize: '16px' }}>{user?.name}</h4>
                <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>
                  {user?.email}
                </p>
              </div>
            </div>
            <div style={{ 
              padding: '8px 12px', 
              backgroundColor: '#dcfce7', 
              color: '#166534', 
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 500,
              textAlign: 'center'
            }}>
              Certified Trainer
            </div>
          </div>
        </div>

        

        {/* Daily Health Tip */}
        <div className="dash-box" style={{ gridColumn: 'span 2' }}>
          <div className="dash-box-icon">
            <FiActivity />
          </div>
          <h3>Daily Health Tip</h3>
          <p style={{ 
            fontSize: '16px', 
            fontStyle: 'italic', 
            color: '#374151',
            margin: '12px 0',
            padding: '16px',
            backgroundColor: '#f8fafc',
            borderRadius: '8px',
            borderLeft: '4px solid #2563eb'
          }}>
            "Regular physical activity is one of the most important things you can do for your health. 
            As a trainer, you're not just building strength - you're building healthier communities."
          </p>
        </div>
      </div>

      {/* Plan Assignment Modals */}
      <MealPlanModal
        isOpen={showMealPlanModal}
        onClose={() => {
          setShowMealPlanModal(false);
          setEditingPlan(null);
        }}
        user={selectedUser}
        editingPlan={editingPlan}
        onSuccess={handlePlanAssignmentSuccess}
      />
      
      <WorkoutPlanModal
        isOpen={showWorkoutPlanModal}
        onClose={() => {
          setShowWorkoutPlanModal(false);
          setEditingPlan(null);
        }}
        user={selectedUser}
        editingPlan={editingPlan}
        onSuccess={handlePlanAssignmentSuccess}
      />
    </div>
  );
};

export default TrainerDashboard;