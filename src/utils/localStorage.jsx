// LocalStorage Keys
const STORAGE_KEYS = {
  USERS: 'sgpa_users',
  SUBJECT_NAMES: 'sgpa_subject_names',
};

// ============================================
// USERS MANAGEMENT
// ============================================

/**
 * Get all users from localStorage
 * @returns {Array} Array of user objects
 */
export const getAllUsers = () => {
  try {
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

/**
 * Add a new user
 * @param {string} userName - Name of the user
 * @returns {Object} The newly created user object
 */
export const addUser = (userName) => {
  try {
    const users = getAllUsers();
    
    // Check if user already exists
    const existingUser = users.find(
      (user) => user.name.toLowerCase() === userName.toLowerCase()
    );
    
    if (existingUser) {
      throw new Error('User with this name already exists');
    }

    const newUser = {
      id: generateId(),
      name: userName.trim(),
      subjects: [],
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    
    return newUser;
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
};

/**
 * Get a specific user by ID
 * @param {string} userId - User ID
 * @returns {Object|null} User object or null if not found
 */
export const getUserData = (userId) => {
  try {
    const users = getAllUsers();
    return users.find((user) => user.id === userId) || null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

/**
 * Update user's basic info (name)
 * @param {string} userId - User ID
 * @param {Object} updates - Object containing fields to update
 * @returns {Object|null} Updated user object or null
 */
export const updateUser = (userId, updates) => {
  try {
    const users = getAllUsers();
    const userIndex = users.findIndex((user) => user.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    users[userIndex] = {
      ...users[userIndex],
      ...updates,
      id: userId, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return users[userIndex];
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

/**
 * Delete a user
 * @param {string} userId - User ID
 * @returns {boolean} Success status
 */
export const deleteUser = (userId) => {
  try {
    const users = getAllUsers();
    const filteredUsers = users.filter((user) => user.id !== userId);
    
    if (users.length === filteredUsers.length) {
      throw new Error('User not found');
    }

    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(filteredUsers));
    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

// ============================================
// SUBJECTS MANAGEMENT
// ============================================

/**
 * Save subjects for a user
 * @param {string} userId - User ID
 * @param {Array} subjects - Array of subject objects
 * @returns {boolean} Success status
 */
export const saveUserSubjects = (userId, subjects) => {
  try {
    const users = getAllUsers();
    const userIndex = users.findIndex((user) => user.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    users[userIndex].subjects = subjects;
    users[userIndex].updatedAt = new Date().toISOString();
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return true;
  } catch (error) {
    console.error('Error saving subjects:', error);
    throw error;
  }
};

/**
 * Add a single subject to user
 * @param {string} userId - User ID
 * @param {Object} subject - Subject object
 * @returns {Object} Added subject
 */
export const addSubject = (userId, subject) => {
  try {
    const user = getUserData(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    const newSubject = {
      id: generateId(),
      ...subject,
      createdAt: new Date().toISOString(),
    };

    user.subjects.push(newSubject);
    saveUserSubjects(userId, user.subjects);
    
    // Add subject name to suggestions
    addSubjectName(subject.name);
    
    return newSubject;
  } catch (error) {
    console.error('Error adding subject:', error);
    throw error;
  }
};

/**
 * Update a subject
 * @param {string} userId - User ID
 * @param {string} subjectId - Subject ID
 * @param {Object} updates - Fields to update
 * @returns {Object} Updated subject
 */
export const updateSubject = (userId, subjectId, updates) => {
  try {
    const user = getUserData(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    const subjectIndex = user.subjects.findIndex((s) => s.id === subjectId);
    
    if (subjectIndex === -1) {
      throw new Error('Subject not found');
    }

    user.subjects[subjectIndex] = {
      ...user.subjects[subjectIndex],
      ...updates,
      id: subjectId, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };

    saveUserSubjects(userId, user.subjects);
    
    // Update subject name in suggestions if name changed
    if (updates.name) {
      addSubjectName(updates.name);
    }
    
    return user.subjects[subjectIndex];
  } catch (error) {
    console.error('Error updating subject:', error);
    throw error;
  }
};

/**
 * Delete a subject
 * @param {string} userId - User ID
 * @param {string} subjectId - Subject ID
 * @returns {boolean} Success status
 */
export const deleteSubject = (userId, subjectId) => {
  try {
    const user = getUserData(userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    const filteredSubjects = user.subjects.filter((s) => s.id !== subjectId);
    
    if (user.subjects.length === filteredSubjects.length) {
      throw new Error('Subject not found');
    }

    saveUserSubjects(userId, filteredSubjects);
    return true;
  } catch (error) {
    console.error('Error deleting subject:', error);
    throw error;
  }
};

// ============================================
// SUBJECT NAMES (Autocomplete Suggestions)
// ============================================

/**
 * Get all previously entered subject names
 * @returns {Array} Array of unique subject names
 */
export const getSubjectNames = () => {
  try {
    const names = localStorage.getItem(STORAGE_KEYS.SUBJECT_NAMES);
    return names ? JSON.parse(names) : [];
  } catch (error) {
    console.error('Error getting subject names:', error);
    return [];
  }
};

/**
 * Add a subject name to suggestions list
 * @param {string} subjectName - Name of the subject
 * @returns {Array} Updated array of subject names
 */
export const addSubjectName = (subjectName) => {
  try {
    const names = getSubjectNames();
    const trimmedName = subjectName.trim();
    
    // Check if name already exists (case-insensitive)
    const exists = names.some(
      (name) => name.toLowerCase() === trimmedName.toLowerCase()
    );
    
    if (!exists && trimmedName) {
      names.push(trimmedName);
      localStorage.setItem(STORAGE_KEYS.SUBJECT_NAMES, JSON.stringify(names));
    }
    
    return names;
  } catch (error) {
    console.error('Error adding subject name:', error);
    return getSubjectNames();
  }
};

/**
 * Remove a subject name from suggestions
 * @param {string} subjectName - Name to remove
 * @returns {Array} Updated array of subject names
 */
export const removeSubjectName = (subjectName) => {
  try {
    const names = getSubjectNames();
    const filteredNames = names.filter(
      (name) => name.toLowerCase() !== subjectName.toLowerCase()
    );
    
    localStorage.setItem(STORAGE_KEYS.SUBJECT_NAMES, JSON.stringify(filteredNames));
    return filteredNames;
  } catch (error) {
    console.error('Error removing subject name:', error);
    return getSubjectNames();
  }
};

/**
 * Search subject names based on query
 * @param {string} query - Search query
 * @returns {Array} Filtered subject names
 */
export const searchSubjectNames = (query) => {
  try {
    const names = getSubjectNames();
    
    if (!query || query.trim() === '') {
      return names;
    }
    
    const lowerQuery = query.toLowerCase().trim();
    return names.filter((name) =>
      name.toLowerCase().includes(lowerQuery)
    );
  } catch (error) {
    console.error('Error searching subject names:', error);
    return [];
  }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Generate a unique ID
 * @returns {string} Unique ID
 */
const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Clear all data from localStorage (for testing/reset)
 * @returns {boolean} Success status
 */
export const clearAllData = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.SUBJECT_NAMES);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

/**
 * Export all data as JSON (for backup)
 * @returns {Object} All data
 */
export const exportData = () => {
  try {
    return {
      users: getAllUsers(),
      subjectNames: getSubjectNames(),
      exportedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error exporting data:', error);
    return null;
  }
};

/**
 * Import data from JSON (for restore)
 * @param {Object} data - Data to import
 * @returns {boolean} Success status
 */
export const importData = (data) => {
  try {
    if (data.users) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(data.users));
    }
    if (data.subjectNames) {
      localStorage.setItem(STORAGE_KEYS.SUBJECT_NAMES, JSON.stringify(data.subjectNames));
    }
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
};