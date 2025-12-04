function ResultScreen({ score, answers, errorType, onPlayAgain, onBackToMenu }) {
  const correctCount = answers.filter((a) => a.isCorrect).length
  const totalCount = answers.length
  const percentage = Math.round((correctCount / totalCount) * 100)

  // Determine star rating
  let stars = 0
  if (percentage >= 90) stars = 3
  else if (percentage >= 70) stars = 2
  else if (percentage >= 50) stars = 1

  // Get message based on performance
  let message = ''
  let messageColor = ''
  if (percentage >= 90) {
    message = 'Outstanding! You\'re a grammar master!'
    messageColor = 'text-green-600'
  } else if (percentage >= 70) {
    message = 'Great job! Keep practicing!'
    messageColor = 'text-blue-600'
  } else if (percentage >= 50) {
    message = 'Good effort! Try again to improve!'
    messageColor = 'text-yellow-600'
  } else {
    message = 'Keep learning! You\'ll get better with practice!'
    messageColor = 'text-orange-600'
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-3xl w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          {/* Stars */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((star) => (
              <div
                key={star}
                className={`text-6xl ${
                  star <= stars ? 'opacity-100' : 'opacity-20'
                }`}
              >
                ⭐
              </div>
            ))}
          </div>

          {/* Score */}
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
            {score}
          </h1>
          <p className="text-2xl text-gray-700 mb-2">Total Points</p>
          <p className={`text-xl font-semibold ${messageColor} mb-8`}>
            {message}
          </p>

          {/* Stats */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-3xl font-bold" style={{ color: errorType.color }}>
                  {correctCount}/{totalCount}
                </p>
                <p className="text-sm text-gray-600">Correct</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-purple-600">{percentage}%</p>
                <p className="text-sm text-gray-600">Accuracy</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-600">
                  {Math.max(...answers.map((a, i) => {
                    let currentStreak = 0
                    for (let j = 0; j <= i; j++) {
                      if (answers[j].isCorrect) currentStreak++
                      else currentStreak = 0
                    }
                    return currentStreak
                  }))}
                </p>
                <p className="text-sm text-gray-600">Best Streak</p>
              </div>
            </div>
          </div>

          {/* Review Answers */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 text-left">
              Review Your Answers
            </h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {answers.map((answer, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg text-left ${
                    answer.isCorrect ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">
                      {answer.isCorrect ? '✓' : '✗'}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 mb-1">
                        {answer.sentence.text}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Your answer:</span>{' '}
                        {answer.selectedAnswer}
                      </p>
                      {!answer.isCorrect && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Correct answer:</span>{' '}
                          {answer.sentence.correct}
                        </p>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-purple-600">
                      +{answer.points}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={onPlayAgain}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg"
            >
              Try Another Challenge
            </button>
            <button
              onClick={onBackToMenu}
              className="bg-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-300 transform transition-all duration-200"
            >
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultScreen
