import { useState } from 'react'
import { useAppState } from './hooks/useAppState'
import UserSelector from './components/UserSelector'
import SubjectTable from './components/SubjectTable'
import RMSInput from './components/RMSInput'
import CompactGradePredictionCard from './components/CompactGradePredictionCard'
import CompactSGPAPrediction from './components/CompactSGPAPrediction'
import BottomNavigation from './components/BottomNavigation'
import PageNavigation from './components/PageNavigation'

function App() {
  const { loading, currentUser, subjects } = useAppState();
  const [currentPage, setCurrentPage] = useState(1);

  const regularSubjects = subjects.filter((s) => s.type === 'regular');
  const subjectsWithGoals = regularSubjects.filter((s) => s.targetSEEMarks !== undefined);

  // Check if user can proceed to next page
  const canProceed = (pageNum) => {
    if (pageNum === 1) return true;
    if (pageNum === 2) return subjects.length > 0;
    if (pageNum === 3) return subjectsWithGoals.length > 0;
    return false;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-0">
      {/* Header with Navigation */}
      <header className="bg-white shadow-md sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between gap-2 md:gap-4">
            {/* Logo & Title */}
            <div className="flex-shrink-0">
              <h1 className="text-lg md:text-2xl font-bold text-gray-900">
                🎓 <span className="hidden sm:inline">Grader</span>
                <span className="sm:hidden">SGPA Calc</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            {currentUser && (
              <PageNavigation
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                canProceed={canProceed}
              />
            )}

            {/* User Selector */}
            <div className="shrink-0">
              <UserSelector />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-4 md:py-4">
        
        {/* Show message if no user selected */}
        {!currentUser ? (
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 text-center">
            <div className="text-5xl md:text-6xl mb-4">👆</div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
              Select or Add a User
            </h2>
            <p className="text-sm md:text-base text-gray-600">
              Click on the user selector in the header to get started
            </p>
          </div>
        ) : (
          <>

            {/* Page 1: Subject Entry */}
            {currentPage === 1 && (
              <div className="space-y-4 md:space-y-1">
                <RMSInput onSuccess={() => console.log('RMS updated!')} />
                <SubjectTable />
              </div>
            )}

            {/* Page 2: Grade Goals - Compact */}
            {currentPage === 2 && (
              <div className="bg-[#ffffff] rounded-xl shadow-lg p-4 md:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg md:text-xl font-semibold text-gray-800 flex items-center space-x-2">
                    <span>🎯</span>
                    <span>Set Your Grade Goals</span>
                  </h2>
                  <p className="text-xs md:text-sm text-gray-600">
                    {subjectsWithGoals.length}/{regularSubjects.length} set
                  </p>
                </div>

                {regularSubjects.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-5xl md:text-6xl mb-4">📚</div>
                    <p className="text-sm md:text-base text-gray-600">
                      No subjects added yet. Go to Subjects page.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-1 md:pr-2">
                    {regularSubjects.map((subject) => (
                      <CompactGradePredictionCard key={subject.id} subject={subject} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Page 3: SGPA Prediction - Compact */}
            {currentPage === 3 && (
              <CompactSGPAPrediction />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      {currentUser && (
        <BottomNavigation
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          canProceed={canProceed}
        />
      )}

      {/* Footer - Hidden on mobile
      <footer className="hidden md:block py-4 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-xs">
            Made with ❤️ for students by Kartik Dumadiya
          </p>
        </div>
      </footer> */}
    </div>
  )
}

export default App