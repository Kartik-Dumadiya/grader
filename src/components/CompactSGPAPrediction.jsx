import { useAppState } from '../hooks/useAppState';

const CompactSGPAPrediction = () => {
    const { subjects, calculateCurrentSGPA, hasSubjectGoals } = useAppState();

    const sgpa = calculateCurrentSGPA();

    if (!hasSubjectGoals()) {
        return (
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 text-center">
                <div className="text-5xl md:text-6xl mb-4">🎯</div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">Set Your Goals First</h3>
                <p className="text-sm md:text-base text-gray-600">Go to Goals page to select target grades</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 max-h-[calc(100vh-100px)] overflow-y-auto">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <span>📊</span>
                <span>SGPA Prediction</span>
            </h2>
            <div className='flex flex-col w-full md:flex-row md:justify-around'>
                {/* Main SGPA Display */}
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 md:p-6 mb-4 md:mb-6 border-2 border-purple-200">
                    <div className="text-center">
                        <p className="text-xs md:text-sm font-medium text-gray-600 uppercase mb-2">Predicted SGPA</p>
                        <p className="text-5xl md:text-6xl font-bold text-purple-600 mb-3">{sgpa.sgpa}</p>
                        <div className={`inline-block ${sgpa.grade === 'O' ? 'grade-O' : sgpa.grade === 'A+' ? 'grade-A-plus' : 'grade-A'} px-4 md:px-5 py-2 rounded-full text-base md:text-lg font-bold`}>
                            {sgpa.grade} {sgpa.gradeLabel}
                        </div>
                        <p className="text-xs md:text-sm text-gray-600 mt-3">Based on {sgpa.totalSubjects} subject(s)</p>
                    </div>
                </div>

                {/* Subject Breakdown - Compact Table */}
                <div className="bg-gray-50 rounded-lg p-3 md:p-4 w-full">
                    <h3 className="font-semibold text-gray-800 mb-3 text-sm md:text-base">Goal Breakdown:</h3>
                    <div className="overflow-x-auto -mx-3 md:mx-0 px-3 md:px-0">
                        <table className="w-full text-xs md:text-sm min-w-[600px]">
                            <thead>
                                <tr className="border-b border-gray-300">
                                    <th className="text-left py-2 font-semibold text-gray-700">Subject</th>
                                    <th className="text-center py-2 font-semibold text-gray-700">Current</th>
                                    <th className="text-center py-2 font-semibold text-gray-700">SEE Target</th>
                                    <th className="text-center py-2 font-semibold text-gray-700">Total</th>
                                    <th className="text-center py-2 font-semibold text-gray-700">Grade</th>
                                    <th className="text-center py-2 font-semibold text-gray-700">Points</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subjects.map((subject) => (
                                    <tr key={subject.id} className="border-b border-gray-200 hover:bg-white">
                                        <td className="py-2 font-medium text-gray-800">{subject.name}</td>
                                        {subject.type === 'regular' ? (
                                            <>
                                                <td className="text-center py-2 text-gray-700">
                                                    {(subject.ceMarks + subject.lpwMarks).toFixed(1)}/60
                                                </td>
                                                <td className="text-center py-2">
                                                    {subject.targetSEEMarks ? (
                                                        <span className="text-blue-600 font-medium">
                                                            {subject.targetSEEMarks.toFixed(1)}/40
                                                        </span>
                                                    ) : (
                                                        <span className="text-orange-600 text-xs">Not set</span>
                                                    )}
                                                </td>
                                                <td className="text-center py-2 text-gray-700">
                                                    {subject.predictedTotal ? `${subject.predictedTotal.toFixed(1)}/100` : '-'}
                                                </td>
                                                <td className="text-center py-2">
                                                    {subject.predictedGrade && (
                                                        <span className={`${subject.predictedGrade === 'O' ? 'grade-O' :
                                                                subject.predictedGrade === 'A+' ? 'grade-A-plus' : 'grade-A'
                                                            } px-2 py-1 rounded text-xs font-bold`}>
                                                            {subject.predictedGrade}
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="text-center py-2 font-bold text-gray-800">
                                                    {subject.predictedGradePoints || '-'}
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td className="text-center py-2 text-gray-700">{subject.rmsMarks}/100</td>
                                                <td className="text-center py-2 text-gray-500">-</td>
                                                <td className="text-center py-2 text-gray-700">{subject.rmsMarks}/100</td>
                                                <td className="text-center py-2">
                                                    <span className={`${subject.grade === 'O' ? 'grade-O' : subject.grade === 'A+' ? 'grade-A-plus' : 'grade-A'} px-2 py-1 rounded text-xs font-bold`}>
                                                        {subject.grade}
                                                    </span>
                                                </td>
                                                <td className="text-center py-2 font-bold text-gray-800">{subject.gradePoints}</td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr className="bg-gray-200 font-bold">
                                    <td colSpan="5" className="text-right py-2 pr-4">Total SGPA:</td>
                                    <td className="text-center py-2 text-base md:text-lg text-purple-600">{sgpa.sgpa}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>

            {/* Motivational Message */}
            <div className="mt-4 p-3 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg text-center">
                <p className="font-semibold text-gray-800 text-xs md:text-sm">
                    {sgpa.sgpa >= 9
                        ? '🌟 Outstanding! Keep up the excellent work!'
                        : sgpa.sgpa >= 8
                            ? '🎯 Great target! You can achieve this!'
                            : sgpa.sgpa >= 7
                                ? '💪 Good goal! Stay focused and study hard!'
                                : '📚 Keep working hard - you got this!'}
                </p>
            </div>
        </div>
    );
};

export default CompactSGPAPrediction;