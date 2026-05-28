import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Goal {
  id: string;
  title: string;
  description?: string;
  targetDate: string;
  progress: number; // 0-100
  category: 'academic' | 'personal' | 'skill';
  completed: boolean;
  createdAt: string;
}

interface GoalContextType {
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  getGoalsByCategory: (category: 'academic' | 'personal' | 'skill') => Goal[];
  getActiveGoals: () => Goal[];
  getCompletedGoals: () => Goal[];
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

export const GoalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [goals, setGoals] = useState<Goal[]>([]);

  // Load goals from localStorage on mount
  useEffect(() => {
    const savedGoals = localStorage.getItem('studyflow_goals');
    if (savedGoals) {
      try {
        setGoals(JSON.parse(savedGoals));
      } catch (error) {
        console.error('Failed to load goals from localStorage:', error);
      }
    }
  }, []);

  // Save goals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('studyflow_goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = (goal: Omit<Goal, 'id' | 'createdAt'>) => {
    const newGoal: Goal = {
      ...goal,
      id: `goal_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setGoals([...goals, newGoal]);
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals(goals.map(goal => goal.id === id ? { ...goal, ...updates } : goal));
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const getGoalsByCategory = (category: 'academic' | 'personal' | 'skill') => {
    return goals.filter(goal => goal.category === category);
  };

  const getActiveGoals = () => {
    return goals.filter(goal => !goal.completed);
  };

  const getCompletedGoals = () => {
    return goals.filter(goal => goal.completed);
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        getGoalsByCategory,
        getActiveGoals,
        getCompletedGoals,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};

export const useGoal = () => {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoal must be used within GoalProvider');
  }
  return context;
};
