const PageNavigation = ({ currentPage, onPageChange, canProceed }) => {
  const pages = [
    { id: 1, name: 'Subjects', icon: '📚', shortName: 'Subjects' },
    { id: 2, name: 'Goals', icon: '🎯', shortName: 'Goals' },
    { id: 3, name: 'SGPA', icon: '📊', shortName: 'Result' },
  ];

  return (
    <>
      {/* Desktop Navigation - In Header */}
      <div className="hidden md:flex items-center gap-2">
        {pages.map((page) => (
          <button
            key={page.id}
            onClick={() => onPageChange(page.id)}
            disabled={page.id > 1 && !canProceed(page.id)}
            className={`px-4 py-2 rounded-sm font-medium text-sm  ${
              currentPage === page.id
                ? 'bg-blue-600 text-white shadow-md'
                : !canProceed(page.id)
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-blue-600'
            }`}
          >
            {page.icon} {page.name}
          </button>
        ))}
      </div>

      {/* Mobile Navigation - Bottom Fixed */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl z-50">
        <div className="flex items-stretch">
          {pages.map((page, index) => {
            const isActive = currentPage === page.id;
            const isDisabled = page.id > 1 && !canProceed(page.id);

            return (
              <button
                key={page.id}
                onClick={() => !isDisabled && onPageChange(page.id)}
                disabled={isDisabled}
                className={`flex-1 py-3 px-2 flex flex-col items-center justify-center transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : isDisabled
                    ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                    : 'bg-white text-gray-700 active:bg-gray-100'
                } ${index !== pages.length - 1 ? 'border-r border-gray-200' : ''}`}
              >
                <span className="text-2xl mb-1">{page.icon}</span>
                <span className="text-xs font-semibold">{page.shortName}</span>
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-blue-600"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default PageNavigation;