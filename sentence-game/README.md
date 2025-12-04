# Page & Pen - Sentence Revision Game

A gamified sentence revision app that helps high school students master grammar through progressive difficulty levels.

## Features

- **5 Error Types**: Capitalization, Comma Splices, Subject-Verb Agreement, Run-on Sentences, and Sentence Fragments
- **Progressive Difficulty**: Each error type has multiple levels (1-3) with increasing complexity
- **Gamification Elements**:
  - Point system with streak bonuses
  - Star ratings based on performance
  - Visual feedback and animations
  - Progress tracking
- **Playful Design**: Colorful, engaging interface designed for high school students

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Data**: JSON-based sentence database (curated, not AI-generated)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd sentence-game
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## Project Structure

```
sentence-game/
├── src/
│   ├── components/
│   │   ├── WelcomeScreen.jsx    # Landing page
│   │   ├── ErrorTypeSelector.jsx # Choose practice type
│   │   ├── GameScreen.jsx        # Main gameplay
│   │   └── ResultScreen.jsx      # Results and review
│   ├── data/
│   │   └── sentences.json        # Curated sentence database
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── public/
└── package.json
```

## How It Works

1. **Choose a Challenge**: Students select from 5 error types to practice
2. **Answer Questions**: Read sentences with errors and select the correct fix
3. **Get Instant Feedback**: Learn from explanations after each answer
4. **Track Progress**: Earn points, build streaks, and see detailed results

## Future Enhancements

- Backend API for data collection
- User authentication and profiles
- Integration with course management systems
- More error types and difficulty levels
- Timed challenges and daily missions
- Achievement system
- Teacher dashboard for progress tracking

## Building for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## License

MIT
