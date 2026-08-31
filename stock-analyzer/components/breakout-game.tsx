"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pause, Play, RefreshCw } from "lucide-react"
import BreakoutAIAgent from "@/lib/breakout-ai-agent"

type GameState = {
  ball: { x: number; y: number; dx: number; dy: number; radius: number }
  paddle: { x: number; y: number; width: number; height: number }
  aiPaddle: { x: number; y: number; width: number; height: number }
  bricks: { x: number; y: number; width: number; height: number; status: number }[]
  score: number
  lives: number
  gameOver: boolean
  gameWon: boolean
}

export default function BreakoutGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<GameState>({
    ball: { x: 0, y: 0, dx: 0, dy: 0, radius: 10 },
    paddle: { x: 0, y: 0, width: 100, height: 15 },
    aiPaddle: { x: 0, y: 0, width: 100, height: 15 },
    bricks: [],
    score: 0,
    lives: 3,
    gameOver: false,
    gameWon: false,
  })
  const [isPaused, setIsPaused] = useState(true)
  const [difficulty, setDifficulty] = useState("medium")
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 })
  const aiAgent = useRef(new BreakoutAIAgent(difficulty))
  const animationFrameId = useRef<number>(0)

  // Initialize game
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Adjust canvas size based on viewport
    const updateCanvasSize = () => {
      const maxWidth = Math.min(window.innerWidth - 40, 800)
      const maxHeight = Math.min(window.innerHeight - 200, 600)
      setCanvasSize({ width: maxWidth, height: maxHeight })
    }

    updateCanvasSize()
    window.addEventListener("resize", updateCanvasSize)

    return () => {
      window.removeEventListener("resize", updateCanvasSize)
      cancelAnimationFrame(animationFrameId.current)
    }
  }, [])

  // Initialize or reset game state
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const brickRowCount = 5
    const brickColumnCount = 9
    const brickWidth = (canvasSize.width - 40) / brickColumnCount
    const brickHeight = 25
    const brickPadding = 4
    const brickOffsetTop = 60
    const brickOffsetLeft = 20

    const bricks = []
    for (let c = 0; c < brickColumnCount; c++) {
      for (let r = 0; r < brickRowCount; r++) {
        const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft
        const brickY = r * (brickHeight + brickPadding) + brickOffsetTop
        bricks.push({
          x: brickX,
          y: brickY,
          width: brickWidth,
          height: brickHeight,
          status: 1,
        })
      }
    }

    const paddleHeight = 15
    const paddleWidth = 100
    const ballRadius = 10

    setGameState({
      ball: {
        x: canvasSize.width / 2,
        y: canvasSize.height - 30,
        dx: 4,
        dy: -4,
        radius: ballRadius,
      },
      paddle: {
        x: (canvasSize.width - paddleWidth) / 2,
        y: canvasSize.height - paddleHeight - 10,
        width: paddleWidth,
        height: paddleHeight,
      },
      aiPaddle: {
        x: (canvasSize.width - paddleWidth) / 2,
        y: 20,
        width: paddleWidth,
        height: paddleHeight,
      },
      bricks,
      score: 0,
      lives: 3,
      gameOver: false,
      gameWon: false,
    })

    aiAgent.current = new BreakoutAIAgent(difficulty)
  }, [canvasSize, difficulty])

  // Game loop
  useEffect(() => {
    if (isPaused) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const draw = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvasSize.width, canvasSize.height)

      // Draw bricks
      gameState.bricks.forEach((brick) => {
        if (brick.status === 1) {
          ctx.beginPath()
          ctx.rect(brick.x, brick.y, brick.width, brick.height)
          ctx.fillStyle = "#FF6B6B"
          ctx.fill()
          ctx.closePath()
        }
      })

      // Draw ball
      ctx.beginPath()
      ctx.arc(gameState.ball.x, gameState.ball.y, gameState.ball.radius, 0, Math.PI * 2)
      ctx.fillStyle = "#4ECDC4"
      ctx.fill()
      ctx.closePath()

      // Draw player paddle
      ctx.beginPath()
      ctx.rect(gameState.paddle.x, gameState.paddle.y, gameState.paddle.width, gameState.paddle.height)
      ctx.fillStyle = "#FFE66D"
      ctx.fill()
      ctx.closePath()

      // Draw AI paddle
      ctx.beginPath()
      ctx.rect(gameState.aiPaddle.x, gameState.aiPaddle.y, gameState.aiPaddle.width, gameState.aiPaddle.height)
      ctx.fillStyle = "#FF6B6B"
      ctx.fill()
      ctx.closePath()

      // Draw score
      ctx.font = "16px Arial"
      ctx.fillStyle = "#FFFFFF"
      ctx.fillText(`Score: ${gameState.score}`, 8, 20)

      // Draw lives
      ctx.fillText(`Lives: ${gameState.lives}`, canvasSize.width - 80, 20)

      // Game over or win message
      if (gameState.gameOver) {
        ctx.font = "32px Arial"
        ctx.fillStyle = "#FF6B6B"
        ctx.textAlign = "center"
        ctx.fillText("GAME OVER", canvasSize.width / 2, canvasSize.height / 2)
        ctx.font = "18px Arial"
        ctx.fillText("Press Reset to play again", canvasSize.width / 2, canvasSize.height / 2 + 40)
      } else if (gameState.gameWon) {
        ctx.font = "32px Arial"
        ctx.fillStyle = "#4ECDC4"
        ctx.textAlign = "center"
        ctx.fillText("YOU WIN!", canvasSize.width / 2, canvasSize.height / 2)
        ctx.font = "18px Arial"
        ctx.fillText("Press Reset to play again", canvasSize.width / 2, canvasSize.height / 2 + 40)
      }
    }

    const update = () => {
      if (gameState.gameOver || gameState.gameWon) {
        draw()
        return
      }

      // Move ball
      let newBallX = gameState.ball.x + gameState.ball.dx
      let newBallY = gameState.ball.y + gameState.ball.dy
      let newBallDx = gameState.ball.dx
      let newBallDy = gameState.ball.dy

      // Bounce off walls
      if (newBallX + gameState.ball.radius > canvasSize.width || newBallX - gameState.ball.radius < 0) {
        newBallDx = -newBallDx
      }

      // Bounce off top
      if (newBallY - gameState.ball.radius < 0) {
        newBallDy = -newBallDy
      }

      // Bounce off player paddle
      if (
        newBallY + gameState.ball.radius > gameState.paddle.y &&
        newBallX > gameState.paddle.x &&
        newBallX < gameState.paddle.x + gameState.paddle.width
      ) {
        newBallDy = -Math.abs(newBallDy) // Always bounce up

        // Add some angle based on where the ball hits the paddle
        const hitPosition =
          (newBallX - (gameState.paddle.x + gameState.paddle.width / 2)) / (gameState.paddle.width / 2)
        newBallDx = hitPosition * 5 // Max speed adjustment
      }

      // Bounce off AI paddle
      if (
        newBallY - gameState.ball.radius < gameState.aiPaddle.y + gameState.aiPaddle.height &&
        newBallX > gameState.aiPaddle.x &&
        newBallX < gameState.aiPaddle.x + gameState.aiPaddle.width &&
        newBallDy < 0 // Only bounce if moving up
      ) {
        newBallDy = Math.abs(newBallDy) // Always bounce down

        // Add some angle based on where the ball hits the paddle
        const hitPosition =
          (newBallX - (gameState.aiPaddle.x + gameState.aiPaddle.width / 2)) / (gameState.aiPaddle.width / 2)
        newBallDx = hitPosition * 5 // Max speed adjustment
      }

      // Ball falls below bottom edge
      if (newBallY + gameState.ball.radius > canvasSize.height) {
        // Lose a life
        const newLives = gameState.lives - 1
        if (newLives <= 0) {
          setGameState((prev) => ({ ...prev, gameOver: true }))
          return
        }

        // Reset ball position
        newBallX = canvasSize.width / 2
        newBallY = canvasSize.height - 30
        newBallDx = 4
        newBallDy = -4

        setGameState((prev) => ({
          ...prev,
          lives: newLives,
          ball: {
            ...prev.ball,
            x: newBallX,
            y: newBallY,
            dx: newBallDx,
            dy: newBallDy,
          },
        }))
        return
      }

      // Brick collision detection
      let brickHit = false
      const newBricks = [...gameState.bricks]
      let newScore = gameState.score

      for (let i = 0; i < newBricks.length; i++) {
        const brick = newBricks[i]
        if (brick.status === 1) {
          if (
            newBallX > brick.x &&
            newBallX < brick.x + brick.width &&
            newBallY > brick.y &&
            newBallY < brick.y + brick.height
          ) {
            newBallDy = -newBallDy
            brick.status = 0
            newScore += 10
            brickHit = true
            break
          }
        }
      }

      // Check if all bricks are destroyed
      const remainingBricks = newBricks.filter((brick) => brick.status === 1).length
      if (remainingBricks === 0) {
        setGameState((prev) => ({ ...prev, gameWon: true }))
        return
      }

      // Update AI paddle position
      const aiEnvironment = {
        ball: [gameState.ball.x, gameState.ball.y],
        ball_velocity: [gameState.ball.dx, gameState.ball.dy],
        paddle: [gameState.aiPaddle.x, gameState.aiPaddle.y],
        paddle_width: gameState.aiPaddle.width,
      }

      aiAgent.current.perceive(aiEnvironment)
      const aiAction = aiAgent.current.act()

      let newAiPaddleX = gameState.aiPaddle.x
      if (aiAction === "move_left") {
        newAiPaddleX = Math.max(0, gameState.aiPaddle.x - 5)
      } else if (aiAction === "move_right") {
        newAiPaddleX = Math.min(canvasSize.width - gameState.aiPaddle.width, gameState.aiPaddle.x + 5)
      }

      // Update game state
      setGameState((prev) => ({
        ...prev,
        ball: {
          ...prev.ball,
          x: newBallX,
          y: newBallY,
          dx: newBallDx,
          dy: newBallDy,
        },
        bricks: newBricks,
        score: newScore,
        aiPaddle: {
          ...prev.aiPaddle,
          x: newAiPaddleX,
        },
      }))
    }

    const gameLoop = () => {
      update()
      draw()
      animationFrameId.current = requestAnimationFrame(gameLoop)
    }

    animationFrameId.current = requestAnimationFrame(gameLoop)

    return () => {
      cancelAnimationFrame(animationFrameId.current)
    }
  }, [gameState, isPaused, canvasSize])

  // Handle mouse movement for paddle control
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleMouseMove = (e: MouseEvent) => {
      if (gameState.gameOver || gameState.gameWon) return

      const relativeX = e.clientX - canvas.getBoundingClientRect().left
      if (relativeX > 0 && relativeX < canvasSize.width) {
        const newPaddleX = relativeX - gameState.paddle.width / 2
        setGameState((prev) => ({
          ...prev,
          paddle: {
            ...prev.paddle,
            x: Math.max(0, Math.min(canvasSize.width - prev.paddle.width, newPaddleX)),
          },
        }))
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (gameState.gameOver || gameState.gameWon) return
      e.preventDefault()

      const touch = e.touches[0]
      const relativeX = touch.clientX - canvas.getBoundingClientRect().left
      if (relativeX > 0 && relativeX < canvasSize.width) {
        const newPaddleX = relativeX - gameState.paddle.width / 2
        setGameState((prev) => ({
          ...prev,
          paddle: {
            ...prev.paddle,
            x: Math.max(0, Math.min(canvasSize.width - prev.paddle.width, newPaddleX)),
          },
        }))
      }
    }

    canvas.addEventListener("mousemove", handleMouseMove)
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false })

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("touchmove", handleTouchMove)
    }
  }, [gameState.gameOver, gameState.gameWon, gameState.paddle.width, canvasSize.width])

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-3xl">
      <div className="relative rounded-lg overflow-hidden border-2 border-gray-700 shadow-lg shadow-cyan-500/20">
        <canvas ref={canvasRef} width={canvasSize.width} height={canvasSize.height} className="bg-gray-900" />
      </div>

      <div className="flex flex-wrap gap-4 justify-center items-center">
        <Button
          variant="outline"
          onClick={() => setIsPaused(!isPaused)}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white border-gray-700"
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {isPaused ? "Play" : "Pause"}
        </Button>

        <Button
          variant="outline"
          onClick={() => {
            setIsPaused(true)
            const canvas = canvasRef.current
            if (!canvas) return

            // Reset game state
            const brickRowCount = 5
            const brickColumnCount = 9
            const brickWidth = (canvasSize.width - 40) / brickColumnCount
            const brickHeight = 25
            const brickPadding = 4
            const brickOffsetTop = 60
            const brickOffsetLeft = 20

            const bricks = []
            for (let c = 0; c < brickColumnCount; c++) {
              for (let r = 0; r < brickRowCount; r++) {
                const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft
                const brickY = r * (brickHeight + brickPadding) + brickOffsetTop
                bricks.push({
                  x: brickX,
                  y: brickY,
                  width: brickWidth,
                  height: brickHeight,
                  status: 1,
                })
              }
            }

            setGameState((prev) => ({
              ...prev,
              ball: {
                x: canvasSize.width / 2,
                y: canvasSize.height - 30,
                dx: 4,
                dy: -4,
                radius: 10,
              },
              paddle: {
                ...prev.paddle,
                x: (canvasSize.width - prev.paddle.width) / 2,
              },
              aiPaddle: {
                ...prev.aiPaddle,
                x: (canvasSize.width - prev.aiPaddle.width) / 2,
              },
              bricks,
              score: 0,
              lives: 3,
              gameOver: false,
              gameWon: false,
            }))
          }}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white border-gray-700"
        >
          <RefreshCw className="h-4 w-4" />
          Reset
        </Button>

        <div className="flex items-center gap-2">
          <span className="text-white">Difficulty:</span>
          <Select
            value={difficulty}
            onValueChange={(value) => {
              setDifficulty(value)
              aiAgent.current = new BreakoutAIAgent(value)
            }}
          >
            <SelectTrigger className="w-32 bg-gray-800 text-white border-gray-700">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 text-gray-300 text-sm max-w-lg text-center">
        <p>
          Move your mouse or touch the screen to control the yellow paddle. Try to bounce the ball and break all the
          bricks while competing against the AI paddle at the top.
        </p>
      </div>
    </div>
  )
}
