import { useState } from 'react'
import sentencesData from './data/sentences.json'
import WelcomeScreen from './components/WelcomeScreen'
import ErrorTypeSelector from './components/ErrorTypeSelector'
import GameScreen from './components/GameScreen'
import ResultScreen from './components/ResultScreen'

function App() {
  const [screen, setScreen] = useState('welcome') // welcome, select, game, result
  const [selectedErrorType, setSelectedErrorType] = useState(null)
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [answers, setAnswers] = useState([])

  const handleStart = () => {
    setScreen('select')
  }

  const handleSelectErrorType = (errorType) => {
    setSelectedErrorType(errorType)
    setCurrentSentenceIndex(0)
    setScore(0)
    setStreak(0)
    setAnswers([])
    setScreen('game')
  }

  const handleAnswer = (isCorrect, sentence, selectedAnswer) => {
    const newStreak = isCorrect ? streak + 1 : 0
    const points = isCorrect ? 100 + (newStreak * 10) : 0

    setStreak(newStreak)
    setScore(score + points)
    setAnswers([...answers, { sentence, selectedAnswer, isCorrect, points }])

    // Move to next sentence or show results
    if (currentSentenceIndex < selectedErrorType.sentences.length - 1) {
      setTimeout(() => {
        setCurrentSentenceIndex(currentSentenceIndex + 1)
      }, 1500)
    } else {
      setTimeout(() => {
        setScreen('result')
      }, 1500)
    }
  }

  const handlePlayAgain = () => {
    setScreen('select')
  }

  const handleBackToMenu = () => {
    setScreen('welcome')
    setSelectedErrorType(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}

      {screen === 'select' && (
        <ErrorTypeSelector
          errorTypes={sentencesData.errorTypes}
          onSelect={handleSelectErrorType}
          onBack={handleBackToMenu}
        />
      )}

      {screen === 'game' && selectedErrorType && (
        <GameScreen
          sentence={selectedErrorType.sentences[currentSentenceIndex]}
          errorType={selectedErrorType}
          currentIndex={currentSentenceIndex}
          totalSentences={selectedErrorType.sentences.length}
          score={score}
          streak={streak}
          onAnswer={handleAnswer}
          onBack={handleBackToMenu}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          score={score}
          answers={answers}
          errorType={selectedErrorType}
          onPlayAgain={handlePlayAgain}
          onBackToMenu={handleBackToMenu}
        />
      )}
    </div>
  )
}

export default App
