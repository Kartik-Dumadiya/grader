import { useState } from 'react';
import { useAppState } from '../hooks/useAppState';

const CompactGradePredictionCard = ({ subject }) => {
  const { setSubjectGoal } = useAppState();
  const [selectedGrade, setSelectedGrade] = useState(
    subject.targetSEEMarks !== undefined ? subject.predictedGrade : null
  );

  const topGrades = subject.gradePossibilities?.slice(0, 3).filter((g) => g.achievable) || [];

  const handleSelectGrade = (grade) => {
    setSelectedGrade(grade.grade);
    setSubjectGoal(subject.id, grade.requiredOutOf40);
  };

  if (topGrades.length === 0) return null;

  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-4 shadow hover:shadow-md transition-shadow">
      <h3 className="font-bold text-gray-800 mb-1 truncate">{subject.name}</h3>
      <p className="text-xs text-gray-600 mb-3">
        Current: {(subject.ceMarks + subject.lpwMarks).toFixed(1)}/60
      </p>

      <div className="space-y-2">
        {topGrades.map((grade, index) => {
          const isSelected = selectedGrade === grade.grade;
          
          return (
            <button
              key={index}
              onClick={() => handleSelectGrade(grade)}
              className={`w-full border rounded-lg p-2 text-left transition-all text-sm ${
                isSelected
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className={`${grade.color} px-2 py-1 rounded text-xs font-bold`}>
                    {grade.grade}
                  </span>
                  <span className="text-xs text-gray-700">{grade.label}</span>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-600">
                    {grade.requiredOutOf100}
                  </p>
                  <p className="text-xs text-gray-500">need/100</p>
                </div>
              </div>
              {isSelected && (
                <div className="mt-1 text-xs text-green-700 font-medium">✓ Selected</div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CompactGradePredictionCard;