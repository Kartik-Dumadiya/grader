import { useState } from 'react';
import { useAppState } from '../hooks/useAppState';

const UserSelector = () => {
  const { users, currentUser, selectUser, addUser, deleteUser } = useAppState();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="relative">
      {/* Current User Display / Selector Button */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center space-x-2 md:space-x-3 bg-white border border-gray-300 rounded-lg px-2 py-2 md:px-4 md:py-3 hover:border-blue-400 transition-colors duration-200 min-w-[120px] md:min-w-[250px]"
      >
        {currentUser ? (
          <>
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center font-bold text-sm md:text-lg flex-shrink-0">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 text-left min-w-0">
              <p className="font-semibold text-gray-800 text-sm md:text-base truncate">
                {currentUser.name}
              </p>
              <p className="text-xs text-gray-500 hidden md:block">
                {currentUser.subjects?.length || 0} subject(s)
              </p>
            </div>
            <svg
              className={`w-4 h-4 md:w-5 md:h-5 text-gray-400 transition-transform flex-shrink-0 ${
                showDropdown ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </>
        ) : (
          <>
            <div className="bg-gray-300 text-gray-600 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center font-bold text-sm md:text-lg">
              ?
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-500 text-sm md:text-base">
                Select User
              </p>
            </div>
            <svg
              className={`w-4 h-4 md:w-5 md:h-5 text-gray-400 transition-transform ${
                showDropdown ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </>
        )}
      </button>

      {/* Dropdown Menu */}
      {showDropdown && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowDropdown(false)}
          />

          {/* Dropdown Content */}
          <div className="absolute top-full right-0 md:left-0 mt-2 w-64 md:w-full bg-white border border-gray-200 rounded-lg shadow-lg z-20 max-h-80 overflow-y-auto">
            {/* Add User Button */}
            <button
              onClick={() => {
                setShowAddModal(true);
                setShowDropdown(false);
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors border-b border-gray-200"
            >
              <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-xl">
                +
              </div>
              <span className="font-semibold text-green-600">Add New User</span>
            </button>

            {/* Users List */}
            {users.length === 0 ? (
              <div className="px-4 py-6 text-center text-gray-500">
                <p className="text-sm">No users yet</p>
                <p className="text-xs mt-1">Click above to add your first user</p>
              </div>
            ) : (
              users.map((user) => (
                <div
                  key={user.id}
                  className={`flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 ${
                    currentUser?.id === user.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <button
                    onClick={() => {
                      selectUser(user.id);
                      setShowDropdown(false);
                    }}
                    className="flex items-center space-x-3 flex-1"
                  >
                    <div
                      className={`rounded-full w-10 h-10 flex items-center justify-center font-bold text-white ${
                        currentUser?.id === user.id
                          ? 'bg-blue-500'
                          : 'bg-gray-400'
                      }`}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">
                        {user.name}
                        {currentUser?.id === user.id && (
                          <span className="ml-2 text-xs text-blue-600">✓ Active</span>
                        )}
                      </p>
                      <p className="text-xs text-gray-500">
                        {user.subjects?.length || 0} subject(s)
                      </p>
                    </div>
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        window.confirm(
                          `Are you sure you want to delete "${user.name}"? This will delete all their subjects.`
                        )
                      ) {
                        deleteUser(user.id);
                      }
                    }}
                    className="ml-2 text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors"
                    title="Delete user"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <AddUserModal
          onClose={() => setShowAddModal(false)}
          onAdd={addUser}
        />
      )}
    </div>
  );
};

// AddUserModal Component (Internal)
const AddUserModal = ({ onClose, onAdd }) => {
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!userName.trim()) {
      setError('Please enter a name');
      return;
    }

    try {
      onAdd(userName.trim());
      onClose();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl shadow-2xl max-w-md w-full p-4 md:p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg md:text-xl font-bold text-gray-800">Add New User</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User Name
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter user name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
              />
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Add User
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default UserSelector;