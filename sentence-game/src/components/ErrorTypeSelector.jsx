function ErrorTypeSelector({ errorTypes, onSelect, onBack }) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="max-w-4xl w-full">
        <button
          onClick={onBack}
          className="mb-6 text-purple-600 hover:text-purple-700 font-semibold flex items-center gap-2"
        >
          ← Back to Home
        </button>

        <h1 className="text-4xl font-bold text-gray-800 mb-3 text-center">
          Choose Your Challenge
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          Select an error type to practice
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {errorTypes.map((errorType) => (
            <button
              key={errorType.id}
              onClick={() => onSelect(errorType)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 p-6 text-left"
              style={{ borderTop: `4px solid ${errorType.color}` }}
            >
              <div className="text-5xl mb-4">{errorType.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {errorType.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {errorType.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {errorType.sentences.length} sentences
                </span>
                <div className="flex gap-1">
                  {errorType.sentences.map((_, idx) => (
                    <div
                      key={idx}
                      className="w-2 h-2 rounded-full bg-gray-300"
                    />
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ErrorTypeSelector
