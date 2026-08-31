export default class BreakoutAIAgent {
  private state: any = {}
  private difficulty: string

  constructor(difficulty = "medium") {
    this.difficulty = difficulty
  }

  perceive(environment: any) {
    this.state = environment
  }

  predictBallPosition() {
    const [ballX, ballY] = this.state.ball
    const [ballDx, ballDy] = this.state.ball_velocity
    const paddleY = this.state.paddle[1]

    // Predict where the ball will be when it reaches the paddle's y-position
    const timeToPaddle = ballDy !== 0 ? (paddleY - ballY) / ballDy : 0
    const predictedX = ballX + ballDx * timeToPaddle

    return predictedX
  }

  think() {
    const [paddleX] = this.state.paddle
    const paddleWidth = this.state.paddle_width
    let predictedX = this.predictBallPosition()

    // Add some randomness based on difficulty
    if (this.difficulty === "easy") {
      predictedX += Math.random() * 40 - 20
    } else if (this.difficulty === "medium") {
      predictedX += Math.random() * 20 - 10
    } else if (this.difficulty === "hard") {
      predictedX += Math.random() * 10 - 5
    }

    const paddleCenter = paddleX + paddleWidth / 2

    if (predictedX < paddleCenter - 5) {
      return "move_left"
    } else if (predictedX > paddleCenter + 5) {
      return "move_right"
    } else {
      return "stay"
    }
  }

  act() {
    const action = this.think()
    return action
  }
}
