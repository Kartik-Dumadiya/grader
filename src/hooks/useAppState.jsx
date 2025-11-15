import { useApp } from '../context/AppContext';

/**
 * Custom hook for accessing app state and actions
 * Provides convenient access to context
 */
export const useAppState = () => {
  const context = useApp();

  return {
    // Users
    users: context.users,
    currentUser: context.currentUser,
    addUser: context.addUser,
    selectUser: context.selectUser,
    deleteUser: context.deleteUser,

    // Subjects
    subjects: context.subjects,
    addSubject: context.addSubject,
    updateSubject: context.updateSubject,
    deleteSubject: context.deleteSubject,
    getSubjectById: context.getSubjectById,

    // Subject names (autocomplete)
    subjectNames: context.subjectNames,

    // Goals and SGPA
    setSubjectGoal: context.setSubjectGoal,
    calculateCurrentSGPA: context.calculateCurrentSGPA,
    hasSubjectGoals: context.hasSubjectGoals,

    // Utilities
    loading: context.loading,
    refreshData: context.refreshData,
  };
};