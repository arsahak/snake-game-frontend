import React, { useState, useEffect, useRef, useCallback } from 'react';
import audioManager from '../utils/audioManager';
import './Snake.css';

const GRID_SIZE = 20;
const CELL_SIZE = 25;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const GAME_SPEED = 150;

// API URL from environment variable
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Snake = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 15, y: 15 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(audioManager.isEnabled());
  const [playerName, setPlayerName] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const directionRef = useRef(direction);
  const gameLoopRef = useRef(null);

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('snakeHighScore');
    if (saved) setHighScore(parseInt(saved));

    // Fetch leaderboard
    fetchLeaderboard();
  }, []);

  // Fetch leaderboard from backend
  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`${API_URL}/api/leaderboard`);
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data);
      }
    } catch (err) {
      console.log('Leaderboard not available');
    }
  };

  // Submit score to leaderboard
  const submitScore = async () => {
    if (!playerName.trim() || score === 0) return;

    try {
      const response = await fetch(`${API_URL}/api/leaderboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: playerName.trim(), score })
      });

      if (response.ok) {
        await fetchLeaderboard();
        setPlayerName('');
      }
    } catch (err) {
      console.log('Could not submit score');
    }
  };

  // Generate random food position
  const generateFood = useCallback((currentSnake) => {
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  // Check collision
  const checkCollision = useCallback((head) => {
    // Wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true;
    }
    // Self collision
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
      return true;
    }
    return false;
  }, [snake]);

  // Game loop
  const gameLoop = useCallback(() => {
    setSnake(prevSnake => {
      const head = { ...prevSnake[0] };
      const currentDirection = directionRef.current;

      head.x += currentDirection.x;
      head.y += currentDirection.y;

      // Check collision
      if (checkCollision(head)) {
        setGameOver(true);
        setIsPaused(true);
        audioManager.playGameOverSound();
        audioManager.stopBackgroundMusic();
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check if food is eaten
      if (head.x === food.x && head.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        audioManager.playFoodSound();

        // Update high score
        if (newScore > highScore) {
          setHighScore(newScore);
          localStorage.setItem('snakeHighScore', newScore);
        }

        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, score, highScore, checkCollision, generateFood]);

  // Start game loop
  useEffect(() => {
    if (!isPaused && !gameOver) {
      gameLoopRef.current = setInterval(gameLoop, GAME_SPEED);
      return () => clearInterval(gameLoopRef.current);
    }
  }, [isPaused, gameOver, gameLoop]);

  // Handle keyboard input
  const handleKeyDown = useCallback((e) => {
    const key = e.key.toLowerCase();
    const currentDir = directionRef.current;

    let newDirection = null;

    // Arrow keys
    if (key === 'arrowup' || key === 'w') {
      if (currentDir.y === 0) newDirection = { x: 0, y: -1 };
    } else if (key === 'arrowdown' || key === 's') {
      if (currentDir.y === 0) newDirection = { x: 0, y: 1 };
    } else if (key === 'arrowleft' || key === 'a') {
      if (currentDir.x === 0) newDirection = { x: -1, y: 0 };
    } else if (key === 'arrowright' || key === 'd') {
      if (currentDir.x === 0) newDirection = { x: 1, y: 0 };
    } else if (key === ' ') {
      e.preventDefault();
      togglePause();
    }

    if (newDirection) {
      e.preventDefault();
      setDirection(newDirection);
      directionRef.current = newDirection;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Start game
  const startGame = () => {
    // Initialize audio on first user interaction
    audioManager.init();

    setSnake(INITIAL_SNAKE);
    setFood(generateFood(INITIAL_SNAKE));
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    audioManager.playBackgroundMusic();
  };

  // Toggle pause
  const togglePause = () => {
    if (!gameOver) {
      if (!isPaused) {
        audioManager.stopBackgroundMusic();
      } else {
        audioManager.init();
        audioManager.playBackgroundMusic();
      }
      setIsPaused(!isPaused);
    }
  };

  // Toggle sound
  const toggleSound = () => {
    audioManager.init();
    const newState = audioManager.toggleSound();
    setSoundEnabled(newState);
  };

  // Mobile controls
  const handleSwipe = (dir) => {
    const currentDir = directionRef.current;
    let newDirection = null;

    if (dir === 'up' && currentDir.y === 0) newDirection = { x: 0, y: -1 };
    else if (dir === 'down' && currentDir.y === 0) newDirection = { x: 0, y: 1 };
    else if (dir === 'left' && currentDir.x === 0) newDirection = { x: -1, y: 0 };
    else if (dir === 'right' && currentDir.x === 0) newDirection = { x: 1, y: 0 };

    if (newDirection) {
      setDirection(newDirection);
      directionRef.current = newDirection;
    }
  };

  return (
    <div className="snake-game">
      <div className="game-header">
        <h1>🐍 Snake Game</h1>
        <div className="scores">
          <div className="score">Score: {score}</div>
          <div className="high-score">High Score: {highScore}</div>
        </div>
      </div>

      <div className="game-container">
        <div
          className="game-board"
          style={{
            width: GRID_SIZE * CELL_SIZE,
            height: GRID_SIZE * CELL_SIZE,
            gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const x = idx % GRID_SIZE;
            const y = Math.floor(idx / GRID_SIZE);
            const isSnake = snake.some(segment => segment.x === x && segment.y === y);
            const isHead = snake[0]?.x === x && snake[0]?.y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={idx}
                className={`cell ${isSnake ? 'snake' : ''} ${isHead ? 'head' : ''} ${isFood ? 'food' : ''}`}
              />
            );
          })}
        </div>

        {gameOver && (
          <div className="game-over-overlay">
            <div className="game-over-content">
              <h2>Game Over!</h2>
              <p className="final-score">Final Score: {score}</p>

              {score > 0 && (
                <div className="leaderboard-submit">
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    maxLength={20}
                  />
                  <button onClick={submitScore} className="submit-btn">
                    Submit Score
                  </button>
                </div>
              )}

              <button onClick={startGame} className="restart-btn">
                Play Again
              </button>
            </div>
          </div>
        )}

        {isPaused && !gameOver && snake.length === 1 && (
          <div className="start-overlay">
            <div className="start-content">
              <h2>Ready to Play?</h2>
              <p>Use Arrow Keys or WASD to move</p>
              <p>Press Space to Pause</p>
              <button onClick={startGame} className="start-btn">
                Start Game
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="controls">
        <button onClick={togglePause} disabled={gameOver} className="control-btn">
          {isPaused ? '▶️ Resume' : '⏸️ Pause'}
        </button>
        <button onClick={startGame} className="control-btn">
          🔄 New Game
        </button>
        <button onClick={toggleSound} className="control-btn">
          {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
        </button>
        <button onClick={() => setShowLeaderboard(!showLeaderboard)} className="control-btn">
          🏆 Leaderboard
        </button>
      </div>

      {/* Mobile Controls */}
      <div className="mobile-controls">
        <div className="mobile-dpad">
          <button onClick={() => handleSwipe('up')} className="dpad-btn up">▲</button>
          <div className="dpad-middle">
            <button onClick={() => handleSwipe('left')} className="dpad-btn left">◀</button>
            <div className="dpad-center"></div>
            <button onClick={() => handleSwipe('right')} className="dpad-btn right">▶</button>
          </div>
          <button onClick={() => handleSwipe('down')} className="dpad-btn down">▼</button>
        </div>
      </div>

      {/* Leaderboard */}
      {showLeaderboard && (
        <div className="leaderboard-modal">
          <div className="leaderboard-content">
            <h2>🏆 Top Players</h2>
            {leaderboard.length > 0 ? (
              <ol className="leaderboard-list">
                {leaderboard.map((entry, idx) => (
                  <li key={idx}>
                    <span className="rank">#{idx + 1}</span>
                    <span className="name">{entry.name}</span>
                    <span className="points">{entry.score} pts</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p>No scores yet. Be the first!</p>
            )}
            <button onClick={() => setShowLeaderboard(false)} className="close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Snake;

