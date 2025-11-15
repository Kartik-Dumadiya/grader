import { useState, useEffect } from 'react';
import { useAppState } from '../hooks/useAppState';
import { validateRMSInputs } from '../utils/calculations';

const RMSInput = ({ onSuccess }) => {
  const { addSubject, updateSubject, deleteSubject, subjects, currentUser } = useAppState();
  const [includeRMS, setIncludeRMS] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState({});

  const existingRMS = subjects.find((s) => s.type === 'rms');

  const [formData, setFormData] = useState({
    quiz: '',
    seminar: '',
    literature: '',
    finalReview: '',
    interimReview: '',
  });

  useEffect(() => {
    if (existingRMS) {
      setIncludeRMS(true);
      setFormData({
        quiz: existingRMS.rms.quiz,
        seminar: existingRMS.rms.seminar,
        literature: existingRMS.rms.literature,
        finalReview: existingRMS.rms.finalReview,
        interimReview: existingRMS.rms.interimReview,
      });
    }
  }, [existingRMS]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => ({ ...prev, [field]: null }));
  };

  const validateForm = () => {
    const newErrors = {};
    const rmsValidation = validateRMSInputs({
      quiz: parseFloat(formData.quiz) || 0,
      seminar: parseFloat(formData.seminar) || 0,
      literature: parseFloat(formData.literature) || 0,
      finalReview: parseFloat(formData.finalReview) || 0,
      interimReview: parseFloat(formData.interimReview) || 0,
    });

    if (!rmsValidation.valid) {
      rmsValidation.errors.forEach((error) => {
        if (error.includes('Quiz')) newErrors.quiz = error;
        if (error.includes('Seminar')) newErrors.seminar = error;
        if (error.includes('Literature')) newErrors.literature = error;
        if (error.includes('Final')) newErrors.finalReview = error;
        if (error.includes('Interim')) newErrors.interimReview = error;
      });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleToggle = () => {
    if (includeRMS && existingRMS) {
      if (window.confirm('Remove RMS subject from calculations?')) {
        deleteSubject(existingRMS.id);
        setIncludeRMS(false);
        setFormData({
          quiz: '',
          seminar: '',
          literature: '',
          finalReview: '',
          interimReview: '',
        });
      }
    } else {
      setIncludeRMS(!includeRMS);
      if (!includeRMS) {
        setIsEditing(true);
      }
    }
  };

  const handleSave = () => {
    if (!currentUser) {
      alert('Please select a user first');
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      const rmsData = {
        quiz: parseFloat(formData.quiz),
        seminar: parseFloat(formData.seminar),
        literature: parseFloat(formData.literature),
        finalReview: parseFloat(formData.finalReview),
        interimReview: parseFloat(formData.interimReview),
      };

      if (existingRMS) {
        updateSubject(existingRMS.id, {
          type: 'rms',
          rms: rmsData,
        });
      } else {
        addSubject({
          name: 'RMS',
          type: 'rms',
          rms: rmsData,
        });
      }

      setIsEditing(false);
      setErrors({});
      if (onSuccess) onSuccess();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
          <span>🔬</span>
          <span>RMS</span>
        </h2>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={includeRMS}
            onChange={handleToggle}
            className="sr-only peer"
          />
          <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-600"></div>
          <span className="ml-3 text-sm font-medium text-gray-700">
            {includeRMS ? '✓ Included' : 'Not Included'}
          </span>
        </label>
      </div>

      {/* Table */}
      {includeRMS && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-green-100 to-blue-100 border-b-2 border-gray-300">
                <th className="text-center p-3 font-semibold text-gray-700 min-w-[100px]">
                  Quiz
                  <span className="text-xs font-normal"> /20</span>
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 min-w-[100px]">
                  Seminar
                  <span className="text-xs font-normal"> /40</span>
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 min-w-[100px]">
                  Literature
                  <span className="text-xs font-normal"> /40</span>
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 min-w-[100px]">
                  Final Review
                  <span className="text-xs font-normal"> /60</span>
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 min-w-[100px]">
                  Interim Review
                  <span className="text-xs font-normal"> /40</span>
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 bg-green-100 min-w-[100px]">
                  Total
                  <span className="text-xs font-normal"> /100</span>
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 bg-yellow-100 min-w-[80px]">
                  Grade
                </th>
                <th className="text-center p-3 font-semibold text-gray-700 min-w-[120px]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {existingRMS && !isEditing ? (
                // Display Mode
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-2 text-center">{existingRMS.rms.quiz}</td>
                  <td className="p-2 text-center">{existingRMS.rms.seminar}</td>
                  <td className="p-2 text-center">{existingRMS.rms.literature}</td>
                  <td className="p-2 text-center">{existingRMS.rms.finalReview}</td>
                  <td className="p-2 text-center">{existingRMS.rms.interimReview}</td>
                  <td className="p-2 text-center bg-green-100 font-bold text-green-900">
                    {existingRMS.rmsMarks}
                  </td>
                  <td className="p-3 text-center bg-yellow-100">
                    <span className={`${existingRMS.grade === 'O' ? 'grade-O' : existingRMS.grade === 'A+' ? 'grade-A-plus' : 'grade-A'} px-3 py-1 rounded-full text-sm font-bold`}>
                      {existingRMS.grade}
                    </span>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium text-sm w-full"
                    >
                      ✏️ Edit
                    </button>
                  </td>
                </tr>
              ) : (
                // Edit Mode
                <tr className="border-b-2 border-green-300 bg-green-50">
                  <td className="p-2">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.01"
                      value={formData.quiz}
                      onChange={(e) => handleInputChange('quiz', e.target.value)}
                      className={`w-full px-2 py-2 border ${errors.quiz ? 'border-red-500' : 'border-gray-300'} rounded text-center`}
                      placeholder="0-20"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      min="0"
                      max="40"
                      step="0.01"
                      value={formData.seminar}
                      onChange={(e) => handleInputChange('seminar', e.target.value)}
                      className={`w-full px-2 py-2 border ${errors.seminar ? 'border-red-500' : 'border-gray-300'} rounded text-center`}
                      placeholder="0-40"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      min="0"
                      max="40"
                      step="0.01"
                      value={formData.literature}
                      onChange={(e) => handleInputChange('literature', e.target.value)}
                      className={`w-full px-2 py-2 border ${errors.literature ? 'border-red-500' : 'border-gray-300'} rounded text-center`}
                      placeholder="0-40"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      min="0"
                      max="60"
                      step="0.01"
                      value={formData.finalReview}
                      onChange={(e) => handleInputChange('finalReview', e.target.value)}
                      className={`w-full px-2 py-2 border ${errors.finalReview ? 'border-red-500' : 'border-gray-300'} rounded text-center`}
                      placeholder="0-60"
                    />
                  </td>
                  <td className="p-2">
                    <input
                      type="number"
                      min="0"
                      max="40"
                      step="0.01"
                      value={formData.interimReview}
                      onChange={(e) => handleInputChange('interimReview', e.target.value)}
                      className={`w-full px-2 py-2 border ${errors.interimReview ? 'border-red-500' : 'border-gray-300'} rounded text-center`}
                      placeholder="0-40"
                    />
                  </td>
                  <td className="p-2 bg-green-100 text-center text-gray-400">-</td>
                  <td className="p-2 bg-yellow-100 text-center text-gray-400">-</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded font-medium text-sm"
                      >
                        ✓ Save
                      </button>
                      {existingRMS && (
                        <button
                          onClick={() => {
                            setIsEditing(false);
                            setFormData({
                              quiz: existingRMS.rms.quiz,
                              seminar: existingRMS.rms.seminar,
                              literature: existingRMS.rms.literature,
                              finalReview: existingRMS.rms.finalReview,
                              interimReview: existingRMS.rms.interimReview,
                            });
                          }}
                          className="flex-1 bg-gray-400 hover:bg-gray-500 text-white px-3 py-2 rounded font-medium text-sm"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RMSInput;