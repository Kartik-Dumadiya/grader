import { useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import SubjectAutocomplete from './SubjectAutocomplete';
import { validateCEInputs, validateLPWInputs } from '../utils/calculations';

const SubjectTable = () => {
  const { subjects, addSubject, updateSubject, deleteSubject, currentUser } = useAppState();
  const [newRows, setNewRows] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const regularSubjects = subjects.filter((s) => s.type === 'regular');

  const handleAddRow = () => {
    const newRow = {
      tempId: `temp-${Date.now()}`,
      name: '',
      ce: { classTest: '', sessional: '', assignment: '' },
      lpw: { indexMarks: '', examMarks: '' },
      isNew: true,
    };
    setNewRows([...newRows, newRow]);
  };

  const handleCancelNew = (tempId) => {
    setNewRows(newRows.filter((row) => row.tempId !== tempId));
  };

  const handleSaveNew = (tempId) => {
    const row = newRows.find((r) => r.tempId === tempId);
    if (!row) return;

    // Validate
    if (!row.name.trim()) {
      alert('Subject name is required');
      return;
    }

    const ceValidation = validateCEInputs({
      classTest: parseFloat(row.ce.classTest) || 0,
      sessional: parseFloat(row.ce.sessional) || 0,
      assignment: parseFloat(row.ce.assignment) || 0,
    });

    const lpwValidation = validateLPWInputs({
      indexMarks: parseFloat(row.lpw.indexMarks) || 0,
      examMarks: parseFloat(row.lpw.examMarks) || 0,
    });

    if (!ceValidation.valid || !lpwValidation.valid) {
      alert('Please check your marks - some values are out of range');
      return;
    }

    try {
      addSubject({
        name: row.name.trim(),
        type: 'regular',
        ce: {
          classTest: parseFloat(row.ce.classTest),
          sessional: parseFloat(row.ce.sessional),
          assignment: parseFloat(row.ce.assignment),
        },
        lpw: {
          indexMarks: parseFloat(row.lpw.indexMarks),
          examMarks: parseFloat(row.lpw.examMarks),
        },
      });

      // Remove from new rows
      setNewRows(newRows.filter((r) => r.tempId !== tempId));
    } catch (error) {
      alert(error.message);
    }
  };

  const handleUpdateNewRow = (tempId, field, value) => {
    setNewRows(
      newRows.map((row) => {
        if (row.tempId === tempId) {
          if (field === 'name') {
            return { ...row, name: value };
          } else {
            const [section, subfield] = field.split('.');
            return {
              ...row,
              [section]: { ...row[section], [subfield]: value },
            };
          }
        }
        return row;
      })
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 flex items-center space-x-2">
          <span>📚</span>
          <span>Regular Subjects ({regularSubjects.length})</span>
        </h2>
        <button
          onClick={handleAddRow}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 shadow-md"
        >
          <span className="text-xl">+</span>
          <span>Add Subject</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b-2 border-gray-300">
              <th className="text-left p-3 font-semibold text-gray-700 min-w-[150px]">Subject Name</th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-blue-50 min-w-[100px]">
                Class Test<br />
                <span className="text-xs font-normal">(0-20)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-blue-50 min-w-[100px]">
                Sessional<br />
                <span className="text-xs font-normal">(0-50)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-blue-50 min-w-[100px]">
                Assignment<br />
                <span className="text-xs font-normal">(0-20)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-blue-100 min-w-[90px]">
                CE Total<br />
                <span className="text-xs font-normal">(out of 30)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-purple-50 min-w-[100px]">
                LPW Index<br />
                <span className="text-xs font-normal">(0-100)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-purple-50 min-w-[100px]">
                LPW Exam<br />
                <span className="text-xs font-normal">(0-40)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-purple-100 min-w-[90px]">
                LPW Total<br />
                <span className="text-xs font-normal">(out of 30)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 bg-green-100 min-w-[90px]">
                Grand Total<br />
                <span className="text-xs font-normal">(out of 60)</span>
              </th>
              <th className="text-center p-3 font-semibold text-gray-700 min-w-[150px]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Existing Subjects */}
            {regularSubjects.map((subject) => (
              <SubjectRow
                key={subject.id}
                subject={subject}
                isEditing={editingId === subject.id}
                onEdit={() => setEditingId(subject.id)}
                onCancelEdit={() => setEditingId(null)}
                onSave={(updates) => {
                  updateSubject(subject.id, updates);
                  setEditingId(null);
                }}
                onDelete={() => {
                  if (window.confirm(`Delete "${subject.name}"?`)) {
                    deleteSubject(subject.id);
                  }
                }}
              />
            ))}

            {/* New Rows */}
            {newRows.map((row) => (
              <NewSubjectRow
                key={row.tempId}
                row={row}
                onUpdate={handleUpdateNewRow}
                onSave={() => handleSaveNew(row.tempId)}
                onCancel={() => handleCancelNew(row.tempId)}
              />
            ))}

            {/* Empty State */}
            {regularSubjects.length === 0 && newRows.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center py-12 text-gray-500">
                  <div className="text-4xl mb-2">📖</div>
                  <p>No subjects added yet. Click "Add Subject" to get started!</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Existing Subject Row Component
const SubjectRow = ({ subject, isEditing, onEdit, onCancelEdit, onSave, onDelete }) => {
  const [editData, setEditData] = useState({
    name: subject.name,
    ce: { ...subject.ce },
    lpw: { ...subject.lpw },
  });

  const handleUpdate = (field, value) => {
    if (field === 'name') {
      setEditData({ ...editData, name: value });
    } else {
      const [section, subfield] = field.split('.');
      setEditData({
        ...editData,
        [section]: { ...editData[section], [subfield]: value },
      });
    }
  };

  if (isEditing) {
    return (
      <tr className="border-b border-gray-200 bg-yellow-50">
        <td className="p-2">
          <SubjectAutocomplete
            value={editData.name}
            onChange={(val) => handleUpdate('name', val)}
            placeholder="Subject name"
          />
        </td>
        <td className="p-2 bg-blue-50">
          <input
            type="number"
            min="0"
            max="20"
            step="0.01"
            value={editData.ce.classTest}
            onChange={(e) => handleUpdate('ce.classTest', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          />
        </td>
        <td className="p-2 bg-blue-50">
          <input
            type="number"
            min="0"
            max="50"
            step="0.01"
            value={editData.ce.sessional}
            onChange={(e) => handleUpdate('ce.sessional', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          />
        </td>
        <td className="p-2 bg-blue-50">
          <input
            type="number"
            min="0"
            max="20"
            step="0.01"
            value={editData.ce.assignment}
            onChange={(e) => handleUpdate('ce.assignment', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          />
        </td>
        <td className="p-2 bg-blue-100 text-center font-semibold text-blue-900">
          {subject.ceMarks}
        </td>
        <td className="p-2 bg-purple-50">
          <input
            type="number"
            min="0"
            max="100"
            step="0.01"
            value={editData.lpw.indexMarks}
            onChange={(e) => handleUpdate('lpw.indexMarks', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          />
        </td>
        <td className="p-2 bg-purple-50">
          <input
            type="number"
            min="0"
            max="40"
            step="0.01"
            value={editData.lpw.examMarks}
            onChange={(e) => handleUpdate('lpw.examMarks', e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          />
        </td>
        <td className="p-2 bg-purple-100 text-center font-semibold text-purple-900">
          {subject.lpwMarks}
        </td>
        <td className="p-2 bg-green-100 text-center font-bold text-green-900">
          {(subject.ceMarks + subject.lpwMarks).toFixed(2)}
        </td>
        <td className="p-2">
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => onSave(editData)}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium"
            >
              ✓ Save
            </button>
            <button
              onClick={onCancelEdit}
              className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded text-sm font-medium"
            >
              ✕ Cancel
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      <td className="p-3 font-semibold text-gray-800">{subject.name}</td>
      <td className="p-3 text-center bg-blue-50">{subject.ce.classTest}</td>
      <td className="p-3 text-center bg-blue-50">{subject.ce.sessional}</td>
      <td className="p-3 text-center bg-blue-50">{subject.ce.assignment}</td>
      <td className="p-3 text-center bg-blue-100 font-semibold text-blue-900">
        {subject.ceMarks}
      </td>
      <td className="p-3 text-center bg-purple-50">{subject.lpw.indexMarks}</td>
      <td className="p-3 text-center bg-purple-50">{subject.lpw.examMarks}</td>
      <td className="p-3 text-center bg-purple-100 font-semibold text-purple-900">
        {subject.lpwMarks}
      </td>
      <td className="p-3 text-center bg-green-100 font-bold text-green-900">
        {(subject.ceMarks + subject.lpwMarks).toFixed(2)}
      </td>
      <td className="p-3">
        <div className="flex gap-2 justify-center">
          <button
            onClick={onEdit}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium text-sm"
          >
            ✏️ Edit
          </button>
          <button
            onClick={onDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-medium text-sm"
          >
            🗑️ Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

// New Subject Row Component
const NewSubjectRow = ({ row, onUpdate, onSave, onCancel }) => {
  return (
    <tr className="border-b-2 border-green-300 bg-green-50">
      <td className="p-2">
        <SubjectAutocomplete
          value={row.name}
          onChange={(val) => onUpdate(row.tempId, 'name', val)}
          placeholder="Enter subject name"
        />
      </td>
      <td className="p-2 bg-blue-50">
        <input
          type="number"
          min="0"
          max="20"
          step="0.01"
          value={row.ce.classTest}
          onChange={(e) => onUpdate(row.tempId, 'ce.classTest', e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          placeholder="0-20"
        />
      </td>
      <td className="p-2 bg-blue-50">
        <input
          type="number"
          min="0"
          max="50"
          step="0.01"
          value={row.ce.sessional}
          onChange={(e) => onUpdate(row.tempId, 'ce.sessional', e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          placeholder="0-50"
        />
      </td>
      <td className="p-2 bg-blue-50">
        <input
          type="number"
          min="0"
          max="20"
          step="0.01"
          value={row.ce.assignment}
          onChange={(e) => onUpdate(row.tempId, 'ce.assignment', e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          placeholder="0-20"
        />
      </td>
      <td className="p-2 bg-blue-100 text-center text-gray-400">-</td>
      <td className="p-2 bg-purple-50">
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={row.lpw.indexMarks}
          onChange={(e) => onUpdate(row.tempId, 'lpw.indexMarks', e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          placeholder="0-100"
        />
      </td>
      <td className="p-2 bg-purple-50">
        <input
          type="number"
          min="0"
          max="40"
          step="0.01"
          value={row.lpw.examMarks}
          onChange={(e) => onUpdate(row.tempId, 'lpw.examMarks', e.target.value)}
          className="w-full px-2 py-1 border border-gray-300 rounded text-center"
          placeholder="0-40"
        />
      </td>
      <td className="p-2 bg-purple-100 text-center text-gray-400">-</td>
      <td className="p-2 bg-green-100 text-center text-gray-400">-</td>
      <td className="p-2">
        <div className="flex gap-2 justify-center">
          <button
            onClick={onSave}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded font-medium text-sm"
          >
            ✓ Save
          </button>
          <button
            onClick={onCancel}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded font-medium text-sm"
          >
            ✕ Cancel
          </button>
        </div>
      </td>
    </tr>
  );
};

export default SubjectTable;