import { useState } from 'react'

function GameScreen({
  sentence,
  errorType,
  currentIndex,
  totalSentences,
  score,
  streak,
  onAnswer,
  onBack
}) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleSelectAnswer = (answer) => {
    if (showFeedback) return // Prevent multiple selections

    setSelectedAnswer(answer)
    setShowFeedback(true)

    const isCorrect = answer === sentence.correct

    onAnswer(isCorrect, sentence, answer)
  }

  const isCorrect = selectedAnswer === sentence.correct

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-purple-600 hover:text-purple-700 font-semibold flex items-center gap-2"
          >
            ← Exit
          </button>

          <div className="flex items-center gap-4">
            {streak > 0 && (
              <div className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                🔥 {streak} streak
              </div>
            )}
            <div className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full font-semibold">
              ⭐ {score} points
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Question {currentIndex + 1} of {totalSentences}
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: errorType.color }}
            >
              {errorType.name} {errorType.icon}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / totalSentences) * 100}%`,
                backgroundColor: errorType.color
              }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Find and fix the error:
          </h2>

          {/* Original Sentence */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8 border-2 border-gray-200">
            <p className="text-lg text-gray-800 leading-relaxed">
              {sentence.text}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {sentence.options.map((option, index) => {
              const isSelected = selectedAnswer === option
              const isCorrectAnswer = option === sentence.correct
              let buttonClass = 'bg-white border-2 border-gray-300 hover:border-purple-400'

              if (showFeedback) {
                if (isSelected && isCorrect) {
                  buttonClass = 'bg-green-100 border-2 border-green-500'
                } else if (isSelected && !isCorrect) {
                  buttonClass = 'bg-red-100 border-2 border-red-500'
                } else if (isCorrectAnswer) {
                  buttonClass = 'bg-green-100 border-2 border-green-500'
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(option)}
                  disabled={showFeedback}
                  className={`${buttonClass} w-full text-left p-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02]`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center font-semibold text-purple-600">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <p className="text-gray-800">{option}</p>
                    {showFeedback && isSelected && isCorrect && (
                      <span className="ml-auto text-2xl">✓</span>
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <span className="ml-auto text-2xl">✗</span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div
              className={`mt-6 p-6 rounded-xl ${
                isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
              }`}
            >
              <h3
                className={`text-xl font-bold mb-2 ${
                  isCorrect ? 'text-green-700' : 'text-red-700'
                }`}
              >
                {isCorrect ? '🎉 Correct!' : '❌ Not quite!'}
              </h3>
              <p className="text-gray-700">{sentence.explanation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default GameScreen
