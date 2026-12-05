
"use client";

import { useEffect, useState } from "react";

type Position = {
  x: number;
  y: number;
};

const GRID_SIZE = 15;

const initialSnake: Position[] = [
  { x: 7, y: 7 },
  { x: 6, y: 7 },
  { x: 5, y: 7 },
];

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(initialSnake);
  const [food, setFood] = useState<Position>({ x: 10, y: 7 });
  const [direction, setDirection] = useState("RIGHT");
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  // Generate food at a random position
  function generateFood() {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }

  // Handle keyboard controls
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") setDirection("UP");
          break;
        case "ArrowDown":
          if (direction !== "UP") setDirection("DOWN");
          break;
        case "ArrowLeft":
          if (direction !== "RIGHT") setDirection("LEFT");
          break;
        case "ArrowRight":
          if (direction !== "LEFT") setDirection("RIGHT");
          break;
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [direction]);

  // Move the snake
  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      setSnake((currentSnake) => {
        const head = { ...currentSnake[0] };

        if (direction === "UP") head.y--;
        if (direction === "DOWN") head.y++;
        if (direction === "LEFT") head.x--;
        if (direction === "RIGHT") head.x++;

        // Check wall collision
        if (
          head.x < 0 ||
          head.x >= GRID_SIZE ||
          head.y < 0 ||
          head.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return currentSnake;
        }

        const eatingFood =
          head.x === food.x && head.y === food.y;

        const body = eatingFood
          ? currentSnake
          : currentSnake.slice(0, -1);

        // Check self collision
        if (
          body.some(
            (part) => part.x === head.x && part.y === head.y
          )
        ) {
          setGameOver(true);
          return currentSnake;
        }

        const newSnake = [head, ...body];

        if (eatingFood) {
          setScore((previous) => previous + 1);

          let newFood = generateFood();

          while (
            newSnake.some(
              (part) => part.x === newFood.x && part.y === newFood.y
            )
          ) {
            newFood = generateFood();
          }

          setFood(newFood);
        }

        return newSnake;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [direction, food, gameOver]);

  // Restart game
  function restartGame() {
    setSnake(initialSnake);
    setFood(generateFood());
    setDirection("RIGHT");
    setScore(0);
    setGameOver(false);
  }

  return (
    <div className="p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">
        Snake Game
      </h1>

      <p className="text-lg mb-3">
        Score: {score}
      </p>

      <div
        className="grid bg-gray-200 border-2 border-black"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 24px)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 24px)`,
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map(
          (_, index) => {
            const x = index % GRID_SIZE;
            const y = Math.floor(index / GRID_SIZE);

            const isSnake = snake.some(
              (part) => part.x === x && part.y === y
            );

            const isHead =
              snake[0].x === x && snake[0].y === y;

            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={index}
                className={`border border-gray-300 ${
                  isHead
                    ? "bg-green-800"
                    : isSnake
                    ? "bg-green-500"
                    : isFood
                    ? "bg-red-500 rounded-full"
                    : "bg-white"
                }`}
              />
            );
          }
        )}
      </div>

      {gameOver && (
        <div className="mt-4 text-red-600 text-xl font-bold">
          Game Over!
        </div>
      )}

      <button
        onClick={restartGame}
        className="mt-5 bg-blue-600 text-white px-5 py-2 rounded"
      >
        Restart Game
      </button>

      <p className="mt-4 text-gray-600 text-center">
        Use Arrow Keys ↑ ↓ ← → to move the snake
      </p>
    </div>
  );
}
//http://localhost:3000/lab-29/question-3