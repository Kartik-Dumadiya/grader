import { createContext, useContext, useState, useEffect } from 'react';
import {
    getAllUsers,
    addUser as addUserToStorage,
    getUserData,
    deleteUser as deleteUserFromStorage,
    addSubject as addSubjectToStorage,
    updateSubject as updateSubjectInStorage,
    deleteSubject as deleteSubjectFromStorage,
    saveUserSubjects,
    getSubjectNames,
    addSubjectName,
} from '../utils/localStorage';
import {
    calculateCE,
    calculateLPW,
    calculateRMS,
    getTopAchievableGrades,
    calculateFinalMarks,
    calculateSGPA,
    calculatePredictedSGPA,
} from '../utils/calculations';

// Create Context
const AppContext = createContext();

// Custom hook to use the context
export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

// Provider Component
export const AppProvider = ({ children }) => {
    // ============================================
    // STATE MANAGEMENT
    // ============================================

    const [users, setUsers] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [subjects, setSubjects] = useState([]);
    const [subjectNames, setSubjectNames] = useState([]);
    const [loading, setLoading] = useState(true);

    // ============================================
    // INITIALIZATION
    // ============================================

    useEffect(() => {
        // Load initial data from localStorage
        loadData();
    }, []);

    useEffect(() => {
        // Load subjects when current user changes
        if (currentUser) {
            loadUserSubjects(currentUser.id);
        } else {
            setSubjects([]);
        }
    }, [currentUser]);

    const loadData = () => {
        try {
            setLoading(true);
            const loadedUsers = getAllUsers();
            const loadedSubjectNames = getSubjectNames();

            setUsers(loadedUsers);
            setSubjectNames(loadedSubjectNames);

            // Set first user as current if available
            if (loadedUsers.length > 0) {
                setCurrentUser(loadedUsers[0]);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const loadUserSubjects = (userId) => {
        try {
            const userData = getUserData(userId);
            if (userData) {
                setSubjects(userData.subjects || []);
            }
        } catch (error) {
            console.error('Error loading user subjects:', error);
        }
    };

    // ============================================
    // USER MANAGEMENT
    // ============================================

    const addUser = (userName) => {
        try {
            const newUser = addUserToStorage(userName);
            const updatedUsers = getAllUsers();
            setUsers(updatedUsers);
            setCurrentUser(newUser);
            return newUser;
        } catch (error) {
            console.error('Error adding user:', error);
            throw error;
        }
    };

    const selectUser = (userId) => {
        try {
            const user = users.find((u) => u.id === userId);
            if (user) {
                setCurrentUser(user);
                loadUserSubjects(userId);
            }
        } catch (error) {
            console.error('Error selecting user:', error);
        }
    };

    const deleteUser = (userId) => {
        try {
            deleteUserFromStorage(userId);
            const updatedUsers = getAllUsers();
            setUsers(updatedUsers);

            // If deleted user was current, select another user
            if (currentUser?.id === userId) {
                if (updatedUsers.length > 0) {
                    setCurrentUser(updatedUsers[0]);
                } else {
                    setCurrentUser(null);
                }
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            throw error;
        }
    };

    // ============================================
    // SUBJECT MANAGEMENT
    // ============================================

    const addSubject = (subjectData) => {
        try {
            if (!currentUser) {
                throw new Error('No user selected');
            }

            // Calculate CE and LPW marks if regular subject
            let processedSubject = { ...subjectData };

            if (subjectData.type === 'regular') {
                const ceResult = calculateCE(
                    subjectData.ce.classTest,
                    subjectData.ce.sessional,
                    subjectData.ce.assignment
                );
                const lpwResult = calculateLPW(
                    subjectData.lpw.indexMarks,
                    subjectData.lpw.examMarks
                );

                processedSubject = {
                    ...subjectData,
                    ceMarks: ceResult.ceMarks,
                    lpwMarks: lpwResult.lpwMarks,
                    ceDetails: ceResult,
                    lpwDetails: lpwResult,
                };

                // Calculate grade possibilities
                const gradePossibilities = getTopAchievableGrades(
                    ceResult.ceMarks,
                    lpwResult.lpwMarks
                );
                processedSubject.gradePossibilities = gradePossibilities;
            } else if (subjectData.type === 'rms') {
                // Calculate RMS
                const rmsResult = calculateRMS(
                    subjectData.rms.quiz,
                    subjectData.rms.seminar,
                    subjectData.rms.literature,
                    subjectData.rms.finalReview,
                    subjectData.rms.interimReview
                );

                processedSubject = {
                    ...subjectData,
                    rmsMarks: rmsResult.rmsMarks,
                    grade: rmsResult.grade,
                    gradePoints: rmsResult.gradePoints,
                    rmsDetails: rmsResult,
                };
            }

            const newSubject = addSubjectToStorage(currentUser.id, processedSubject);

            // Update local state
            loadUserSubjects(currentUser.id);

            // Update subject names for autocomplete
            addSubjectName(subjectData.name);
            setSubjectNames(getSubjectNames());

            return newSubject;
        } catch (error) {
            console.error('Error adding subject:', error);
            throw error;
        }
    };

    // ... (keep everything above updateSubject the same)

    const updateSubject = (subjectId, updates) => {
        try {
            if (!currentUser) {
                throw new Error('No user selected');
            }

            const subject = subjects.find((s) => s.id === subjectId);
            if (!subject) {
                throw new Error('Subject not found');
            }

            // Recalculate if marks changed
            let processedUpdates = { ...updates };

            if (subject.type === 'regular') {
                // Get the data - use updated values if provided, otherwise use existing
                const ceData = updates.ce || subject.ce;
                const lpwData = updates.lpw || subject.lpw;

                // Recalculate CE and LPW
                const ceResult = calculateCE(
                    ceData.classTest,
                    ceData.sessional,
                    ceData.assignment
                );
                const lpwResult = calculateLPW(lpwData.indexMarks, lpwData.examMarks);

                processedUpdates = {
                    ...processedUpdates,
                    ce: ceData,
                    lpw: lpwData,
                    ceMarks: ceResult.ceMarks,
                    lpwMarks: lpwResult.lpwMarks,
                    ceDetails: ceResult,
                    lpwDetails: lpwResult,
                };

                // Update grade possibilities
                const gradePossibilities = getTopAchievableGrades(
                    ceResult.ceMarks,
                    lpwResult.lpwMarks
                );
                processedUpdates.gradePossibilities = gradePossibilities;

                // Clear target if CE/LPW changed
                if (updates.ce || updates.lpw) {
                    processedUpdates.targetSEEMarks = undefined;
                    processedUpdates.predictedGrade = undefined;
                    processedUpdates.predictedGradePoints = undefined;
                    processedUpdates.predictedTotal = undefined;
                }
            } else if (subject.type === 'rms' && updates.rms) {
                const rmsResult = calculateRMS(
                    updates.rms.quiz,
                    updates.rms.seminar,
                    updates.rms.literature,
                    updates.rms.finalReview,
                    updates.rms.interimReview
                );

                processedUpdates = {
                    ...processedUpdates,
                    rmsMarks: rmsResult.rmsMarks,
                    grade: rmsResult.grade,
                    gradePoints: rmsResult.gradePoints,
                    rmsDetails: rmsResult,
                };
            }

            updateSubjectInStorage(currentUser.id, subjectId, processedUpdates);

            // Update local state
            loadUserSubjects(currentUser.id);

            // Update subject name if changed
            if (updates.name) {
                addSubjectName(updates.name);
                setSubjectNames(getSubjectNames());
            }
        } catch (error) {
            console.error('Error updating subject:', error);
            throw error;
        }
    };

    // ... (keep everything below the same)

    const deleteSubject = (subjectId) => {
        try {
            if (!currentUser) {
                throw new Error('No user selected');
            }

            deleteSubjectFromStorage(currentUser.id, subjectId);
            loadUserSubjects(currentUser.id);
        } catch (error) {
            console.error('Error deleting subject:', error);
            throw error;
        }
    };

    // ============================================
    // GOAL SETTING & SGPA PREDICTION
    // ============================================

    const setSubjectGoal = (subjectId, targetSEEMarks) => {
        try {
            if (!currentUser) {
                throw new Error('No user selected');
            }

            const subject = subjects.find((s) => s.id === subjectId);
            if (!subject) {
                throw new Error('Subject not found');
            }

            // Calculate final marks with target SEE
            const finalMarks = calculateFinalMarks(
                subject.ceMarks,
                subject.lpwMarks,
                targetSEEMarks
            );

            updateSubjectInStorage(currentUser.id, subjectId, {
                targetSEEMarks,
                predictedGrade: finalMarks.grade,
                predictedGradePoints: finalMarks.gradePoints,
                predictedTotal: finalMarks.totalMarks,
            });

            loadUserSubjects(currentUser.id);
        } catch (error) {
            console.error('Error setting subject goal:', error);
            throw error;
        }
    };

    const calculateCurrentSGPA = () => {
        try {
            // Only include subjects with goals set or RMS subjects
            const subjectsWithGrades = subjects.filter(
                (s) => s.type === 'rms' || s.predictedGradePoints !== undefined
            );

            if (subjectsWithGrades.length === 0) {
                return { sgpa: 0, totalSubjects: 0 };
            }

            const gradeData = subjectsWithGrades.map((s) => ({
                name: s.name,
                gradePoints: s.type === 'rms' ? s.gradePoints : s.predictedGradePoints,
            }));

            return calculateSGPA(gradeData);
        } catch (error) {
            console.error('Error calculating SGPA:', error);
            return { sgpa: 0, totalSubjects: 0 };
        }
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    const refreshData = () => {
        loadData();
    };

    const getSubjectById = (subjectId) => {
        return subjects.find((s) => s.id === subjectId);
    };

    const hasSubjectGoals = () => {
        return subjects.some((s) => s.targetSEEMarks !== undefined || s.type === 'rms');
    };

    // ============================================
    // CONTEXT VALUE
    // ============================================

    const value = {
        // State
        users,
        currentUser,
        subjects,
        subjectNames,
        loading,

        // User actions
        addUser,
        selectUser,
        deleteUser,

        // Subject actions
        addSubject,
        updateSubject,
        deleteSubject,

        // Goal and SGPA
        setSubjectGoal,
        calculateCurrentSGPA,
        hasSubjectGoals,

        // Utilities
        refreshData,
        getSubjectById,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};