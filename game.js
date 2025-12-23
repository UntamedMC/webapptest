let clicks = 0

const btn = document.getElementById("secretBtn")
const counter = document.getElementById("clickCounter")
const overlay = document.getElementById("dinoOverlay")
const canvas = document.getElementById("dinoGame")
const ctx = canvas.getContext("2d")

btn.addEventListener("click", () => {
  clicks++
  counter.textContent = clicks
  if (clicks === 67) startGame()
})

let dinoY = 140
let velocity = 0
let gravity = 0.8
let jumping = false
let obstacles = []
let running = false
let score = 0

function startGame() {
  overlay.style.display = "flex"
  running = true
  obstacles = []
  score = 0
  velocity = 0
  dinoY = 140
  jumping = false
  requestAnimationFrame(loop)
}

document.addEventListener("keydown", e => {
  if (e.code === "Space") jump()
})

canvas.addEventListener("click", jump)

function jump() {
  if (!jumping) {
    velocity = -12
    jumping = true
  }
}

function loop() {
  if (!running) return

  ctx.clearRect(0,0,800,200)

  velocity += gravity
  dinoY += velocity
  if (dinoY >= 140) {
    dinoY = 140
    jumping = false
  }

  ctx.fillStyle = "#3b3b3b"
  ctx.fillRect(50,dinoY,24,24)

  if (Math.random() < 0.01) obstacles.push({x:800})

  ctx.fillStyle = "#2a2a2a"
  obstacles.forEach(o => {
    o.x -= 6
    ctx.fillRect(o.x,150,20,20)

    if (o.x < 74 && o.x > 26 && dinoY > 126) {
      running = false
      alert("Game Over Score " + score)
      overlay.style.display = "none"
      clicks = 0
      counter.textContent = 0
    }
  })

  obstacles = obstacles.filter(o => o.x > -20)

  score++
  ctx.fillStyle = "white"
  ctx.fillText("Score " + score, 10, 20)

  requestAnimationFrame(loop)
}

const jumpscareBtn = document.getElementById("jumpscareBtn")
const jumpscareOverlay = document.getElementById("jumpscareOverlay")
const jumpscareSound = document.getElementById("jumpscareSound")

if (jumpscareBtn && jumpscareOverlay) {
  jumpscareBtn.addEventListener("click", () => {
    jumpscareOverlay.style.display = "flex"
    jumpscareSound.currentTime = 0
    jumpscareSound.play()
  })

  jumpscareOverlay.addEventListener("click", closeJumpscare)
  document.addEventListener("keydown", e => {
    if (e.code === "Escape") closeJumpscare()
  })
}

function closeJumpscare() {
  jumpscareOverlay.style.display = "none"
  jumpscareSound.pause()
}
