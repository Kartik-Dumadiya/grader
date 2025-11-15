// Grade System Configuration
export const GRADE_SYSTEM = [
  { min: 91, max: 100, grade: 'O', label: 'Outstanding', points: 10, color: 'grade-O' },
  { min: 81, max: 90, grade: 'A+', label: 'Excellent', points: 9, color: 'grade-A-plus' },
  { min: 71, max: 80, grade: 'A', label: 'Very Good', points: 8, color: 'grade-A' },
  { min: 61, max: 70, grade: 'B+', label: 'Good', points: 7, color: 'grade-B-plus' },
  { min: 51, max: 60, grade: 'B', label: 'Above Average', points: 6, color: 'grade-B' },
  { min: 41, max: 50, grade: 'C+', label: 'Average', points: 5, color: 'grade-C-plus' },
  { min: 31, max: 40, grade: 'C', label: 'Pass', points: 4, color: 'grade-C' },
  { min: 0, max: 30, grade: 'F', label: 'Fail', points: 0, color: 'grade-C' },
];

// ============================================
// CE (CONTINUOUS EVALUATION) CALCULATIONS
// ============================================

/**
 * Calculate CE component marks
 * @param {number} classTest - Class test marks (out of 20)
 * @param {number} sessional - Sessional exam marks (out of 50, converted to 60)
 * @param {number} assignment - Assignment marks (out of 20)
 * @returns {Object} CE calculation result
 */
export const calculateCE = (classTest, sessional, assignment) => {
  try {
    // Validate inputs
    if (classTest < 0 || classTest > 20) {
      throw new Error('Class test marks must be between 0 and 20');
    }
    if (sessional < 0 || sessional > 50) {
      throw new Error('Sessional marks must be between 0 and 50');
    }
    if (assignment < 0 || assignment > 20) {
      throw new Error('Assignment marks must be between 0 and 20');
    }

    // Convert sessional marks from 50 to 60
    const sessionalConverted = (sessional / 50) * 60;

    // Calculate total out of 100
    const totalOutOf100 = classTest + sessionalConverted + assignment;

    // Convert to out of 30
    const ceMarks = (totalOutOf100 / 100) * 30;

    return {
      classTest,
      sessional,
      sessionalConverted: parseFloat(sessionalConverted.toFixed(2)),
      assignment,
      totalOutOf100: parseFloat(totalOutOf100.toFixed(2)),
      ceMarks: parseFloat(ceMarks.toFixed(2)),
    };
  } catch (error) {
    console.error('Error calculating CE:', error);
    throw error;
  }
};

// ============================================
// LPW (LAB/PRACTICAL WORK) CALCULATIONS
// ============================================

/**
 * Calculate LPW component marks
 * @param {number} indexMarks - LPW index marks (out of 100)
 * @param {number} examMarks - LPW exam marks (out of 40)
 * @returns {Object} LPW calculation result
 */
export const calculateLPW = (indexMarks, examMarks) => {
  try {
    // Validate inputs
    if (indexMarks < 0 || indexMarks > 100) {
      throw new Error('LPW index marks must be between 0 and 100');
    }
    if (examMarks < 0 || examMarks > 40) {
      throw new Error('LPW exam marks must be between 0 and 40');
    }

    // Calculate total out of 140 (100 + 40)
    const totalOutOf140 = indexMarks + examMarks;

    // Convert to out of 30
    const lpwMarks = (totalOutOf140 / 140) * 30;

    return {
      indexMarks,
      examMarks,
      totalOutOf140: parseFloat(totalOutOf140.toFixed(2)),
      lpwMarks: parseFloat(lpwMarks.toFixed(2)),
    };
  } catch (error) {
    console.error('Error calculating LPW:', error);
    throw error;
  }
};

// ============================================
// RMS (RESEARCH METHODOLOGY & SEMINAR) CALCULATIONS
// ============================================

/**
 * Calculate RMS marks and grade
 * @param {number} quiz - Quiz marks (out of 20)
 * @param {number} seminar - Seminar presentation (out of 40)
 * @param {number} literature - Literature review (out of 40)
 * @param {number} finalReview - Final review (out of 60)
 * @param {number} interimReview - Interim review (out of 40)
 * @returns {Object} RMS calculation result
 */
export const calculateRMS = (quiz, seminar, literature, finalReview, interimReview) => {
  try {
    // Validate inputs
    if (quiz < 0 || quiz > 20) throw new Error('Quiz marks must be between 0 and 20');
    if (seminar < 0 || seminar > 40) throw new Error('Seminar marks must be between 0 and 40');
    if (literature < 0 || literature > 40) throw new Error('Literature marks must be between 0 and 40');
    if (finalReview < 0 || finalReview > 60) throw new Error('Final review marks must be between 0 and 60');
    if (interimReview < 0 || interimReview > 40) throw new Error('Interim review marks must be between 0 and 40');

    // Part 1: Quiz + Seminar + Literature (out of 100) -> converted to 50
    const part1Total = quiz + seminar + literature;
    const part1Converted = (part1Total / 100) * 50;

    // Part 2: Final Review + Interim Review (out of 100) -> converted to 50
    const part2Total = finalReview + interimReview;
    const part2Converted = (part2Total / 100) * 50;

    // Final RMS marks (out of 100)
    const rmsMarks = part1Converted + part2Converted;

    // Get grade
    const grade = getGradeFromMarks(rmsMarks);

    return {
      quiz,
      seminar,
      literature,
      finalReview,
      interimReview,
      part1Total: parseFloat(part1Total.toFixed(2)),
      part1Converted: parseFloat(part1Converted.toFixed(2)),
      part2Total: parseFloat(part2Total.toFixed(2)),
      part2Converted: parseFloat(part2Converted.toFixed(2)),
      rmsMarks: parseFloat(rmsMarks.toFixed(2)),
      grade: grade.grade,
      gradePoints: grade.points,
    };
  } catch (error) {
    console.error('Error calculating RMS:', error);
    throw error;
  }
};

// ============================================
// SEE (SEMESTER END EXAMINATION) CALCULATIONS
// ============================================

/**
 * Convert SEE marks from 100 to 40
 * @param {number} seeMarksOutOf100 - SEE marks out of 100
 * @returns {number} SEE marks out of 40
 */
export const convertSEEto40 = (seeMarksOutOf100) => {
  if (seeMarksOutOf100 < 0 || seeMarksOutOf100 > 100) {
    throw new Error('SEE marks must be between 0 and 100');
  }
  return parseFloat(((seeMarksOutOf100 / 100) * 40).toFixed(2));
};

/**
 * Convert SEE marks from 40 to 100
 * @param {number} seeMarksOutOf40 - SEE marks out of 40
 * @returns {number} SEE marks out of 100
 */
export const convertSEEto100 = (seeMarksOutOf40) => {
  if (seeMarksOutOf40 < 0 || seeMarksOutOf40 > 40) {
    throw new Error('SEE marks must be between 0 and 40');
  }
  return parseFloat(((seeMarksOutOf40 / 40) * 100).toFixed(2));
};

/**
 * Calculate required SEE marks to achieve a target grade
 * @param {number} ceMarks - CE marks (out of 30)
 * @param {number} lpwMarks - LPW marks (out of 30)
 * @param {number} targetTotal - Target total marks (e.g., 81 for A+)
 * @returns {Object} Required SEE marks
 */
export const calculateRequiredSEE = (ceMarks, lpwMarks, targetTotal) => {
  try {
    const currentTotal = ceMarks + lpwMarks;
    const requiredSEEOutOf40 = targetTotal - currentTotal;

    // Check if achievable
    if (requiredSEEOutOf40 > 40) {
      return {
        achievable: false,
        requiredOutOf40: parseFloat(requiredSEEOutOf40.toFixed(2)),
        requiredOutOf100: parseFloat(convertSEEto100(40).toFixed(2)),
        message: 'Not achievable - requires more than 100%',
      };
    }

    if (requiredSEEOutOf40 < 0) {
      return {
        achievable: true,
        requiredOutOf40: 0,
        requiredOutOf100: 0,
        message: 'Already achieved!',
      };
    }

    return {
      achievable: true,
      requiredOutOf40: parseFloat(requiredSEEOutOf40.toFixed(2)),
      requiredOutOf100: parseFloat(convertSEEto100(requiredSEEOutOf40).toFixed(2)),
      message: 'Achievable',
    };
  } catch (error) {
    console.error('Error calculating required SEE:', error);
    throw error;
  }
};

/**
 * Calculate all possible grade targets for a subject
 * @param {number} ceMarks - CE marks (out of 30)
 * @param {number} lpwMarks - LPW marks (out of 30)
 * @returns {Array} Array of grade possibilities
 */
export const calculateGradePossibilities = (ceMarks, lpwMarks) => {
  try {
    const currentTotal = ceMarks + lpwMarks;
    const possibilities = [];

    // Check each grade (excluding F)
    GRADE_SYSTEM.slice(0, -1).forEach((gradeInfo) => {
      const required = calculateRequiredSEE(ceMarks, lpwMarks, gradeInfo.min);
      
      possibilities.push({
        grade: gradeInfo.grade,
        label: gradeInfo.label,
        points: gradeInfo.points,
        minTotal: gradeInfo.min,
        maxTotal: gradeInfo.max,
        color: gradeInfo.color,
        currentTotal: parseFloat(currentTotal.toFixed(2)),
        ...required,
      });
    });

    // Sort by achievability and grade points (highest first)
    return possibilities.sort((a, b) => {
      if (a.achievable && !b.achievable) return -1;
      if (!a.achievable && b.achievable) return 1;
      return b.points - a.points;
    });
  } catch (error) {
    console.error('Error calculating grade possibilities:', error);
    throw error;
  }
};

/**
 * Get top N achievable grades
 * @param {number} ceMarks - CE marks (out of 30)
 * @param {number} lpwMarks - LPW marks (out of 30)
 * @param {number} topN - Number of top grades to return (default: 3)
 * @returns {Array} Top achievable grades
 */
export const getTopAchievableGrades = (ceMarks, lpwMarks, topN = 3) => {
  const possibilities = calculateGradePossibilities(ceMarks, lpwMarks);
  return possibilities.filter((p) => p.achievable).slice(0, topN);
};

// ============================================
// GRADE CALCULATIONS
// ============================================

/**
 * Get grade information from total marks
 * @param {number} totalMarks - Total marks (out of 100)
 * @returns {Object} Grade information
 */
export const getGradeFromMarks = (totalMarks) => {
  const grade = GRADE_SYSTEM.find(
    (g) => totalMarks >= g.min && totalMarks <= g.max
  );

  return grade || GRADE_SYSTEM[GRADE_SYSTEM.length - 1]; // Return F if not found
};

/**
 * Calculate final marks for a subject
 * @param {number} ceMarks - CE marks (out of 30)
 * @param {number} lpwMarks - LPW marks (out of 30)
 * @param {number} seeMarks - SEE marks (out of 40)
 * @returns {Object} Final marks and grade
 */
export const calculateFinalMarks = (ceMarks, lpwMarks, seeMarks) => {
  try {
    const totalMarks = ceMarks + lpwMarks + seeMarks;
    const grade = getGradeFromMarks(totalMarks);

    return {
      ceMarks: parseFloat(ceMarks.toFixed(2)),
      lpwMarks: parseFloat(lpwMarks.toFixed(2)),
      seeMarks: parseFloat(seeMarks.toFixed(2)),
      totalMarks: parseFloat(totalMarks.toFixed(2)),
      grade: grade.grade,
      gradeLabel: grade.label,
      gradePoints: grade.points,
      gradeColor: grade.color,
    };
  } catch (error) {
    console.error('Error calculating final marks:', error);
    throw error;
  }
};

// ============================================
// SGPA CALCULATIONS
// ============================================

/**
 * Calculate SGPA from multiple subjects
 * @param {Array} subjects - Array of subject objects with gradePoints
 * @returns {Object} SGPA calculation result
 */
export const calculateSGPA = (subjects) => {
  try {
    if (!subjects || subjects.length === 0) {
      return {
        sgpa: 0,
        totalSubjects: 0,
        totalPoints: 0,
        grade: 'N/A',
      };
    }

    // Filter subjects with valid grade points
    const validSubjects = subjects.filter(
      (s) => s.gradePoints !== undefined && s.gradePoints !== null && s.gradePoints >= 0
    );

    if (validSubjects.length === 0) {
      return {
        sgpa: 0,
        totalSubjects: 0,
        totalPoints: 0,
        grade: 'N/A',
      };
    }

    // Calculate total points
    const totalPoints = validSubjects.reduce((sum, subject) => sum + subject.gradePoints, 0);

    // Calculate SGPA
    const sgpa = totalPoints / validSubjects.length;

    // Determine overall grade based on SGPA
    const sgpaGrade = getGradeFromMarks(sgpa * 10); // Convert SGPA to percentage equivalent

    return {
      sgpa: parseFloat(sgpa.toFixed(2)),
      totalSubjects: validSubjects.length,
      totalPoints,
      grade: sgpaGrade.grade,
      gradeLabel: sgpaGrade.label,
    };
  } catch (error) {
    console.error('Error calculating SGPA:', error);
    throw error;
  }
};

/**
 * Calculate predicted SGPA based on target grades
 * @param {Array} subjects - Array with CE, LPW, and target SEE marks
 * @returns {Object} Predicted SGPA
 */
export const calculatePredictedSGPA = (subjects) => {
  try {
    const subjectsWithGrades = subjects.map((subject) => {
      if (subject.type === 'rms') {
        // RMS already has final marks
        return {
          ...subject,
          gradePoints: subject.gradePoints,
        };
      } else {
        // Regular subject - calculate from CE, LPW, and target SEE
        const final = calculateFinalMarks(
          subject.ceMarks,
          subject.lpwMarks,
          subject.targetSEEMarks || 0
        );
        return {
          ...subject,
          gradePoints: final.gradePoints,
        };
      }
    });

    return calculateSGPA(subjectsWithGrades);
  } catch (error) {
    console.error('Error calculating predicted SGPA:', error);
    throw error;
  }
};

// ============================================
// VALIDATION HELPERS
// ============================================

/**
 * Validate CE inputs
 * @param {Object} ceData - CE component data
 * @returns {Object} Validation result
 */
export const validateCEInputs = (ceData) => {
  const errors = [];

  if (ceData.classTest < 0 || ceData.classTest > 20) {
    errors.push('Class test marks must be between 0 and 20');
  }
  if (ceData.sessional < 0 || ceData.sessional > 50) {
    errors.push('Sessional marks must be between 0 and 50');
  }
  if (ceData.assignment < 0 || ceData.assignment > 20) {
    errors.push('Assignment marks must be between 0 and 20');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate LPW inputs
 * @param {Object} lpwData - LPW component data
 * @returns {Object} Validation result
 */
export const validateLPWInputs = (lpwData) => {
  const errors = [];

  if (lpwData.indexMarks < 0 || lpwData.indexMarks > 100) {
    errors.push('LPW index marks must be between 0 and 100');
  }
  if (lpwData.examMarks < 0 || lpwData.examMarks > 40) {
    errors.push('LPW exam marks must be between 0 and 40');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate RMS inputs
 * @param {Object} rmsData - RMS component data
 * @returns {Object} Validation result
 */
export const validateRMSInputs = (rmsData) => {
  const errors = [];

  if (rmsData.quiz < 0 || rmsData.quiz > 20) {
    errors.push('Quiz marks must be between 0 and 20');
  }
  if (rmsData.seminar < 0 || rmsData.seminar > 40) {
    errors.push('Seminar marks must be between 0 and 40');
  }
  if (rmsData.literature < 0 || rmsData.literature > 40) {
    errors.push('Literature marks must be between 0 and 40');
  }
  if (rmsData.finalReview < 0 || rmsData.finalReview > 60) {
    errors.push('Final review marks must be between 0 and 60');
  }
  if (rmsData.interimReview < 0 || rmsData.interimReview > 40) {
    errors.push('Interim review marks must be between 0 and 40');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};