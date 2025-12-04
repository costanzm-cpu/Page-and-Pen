function WelcomeScreen({ onStart }) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-6">
          Page & Pen
        </h1>
        <p className="text-2xl text-gray-700 mb-4">
          Master Your Writing Skills!
        </p>
        <p className="text-lg text-gray-600 mb-8">
          Fix sentence errors, earn points, and level up your grammar game.
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            How It Works
          </h2>
          <div className="space-y-4 text-left">
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-purple-600 font-bold">
                1
              </div>
              <div>
                <p className="text-gray-700">
                  Choose an error type to practice
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-purple-600 font-bold">
                2
              </div>
              <div>
                <p className="text-gray-700">
                  Read the sentence and pick the correct fix
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-purple-600 font-bold">
                3
              </div>
              <div>
                <p className="text-gray-700">
                  Build streaks for bonus points
                </p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-full text-xl font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Start Playing
        </button>
      </div>
    </div>
  )
}

export default WelcomeScreen
