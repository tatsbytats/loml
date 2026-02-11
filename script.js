const emojis = ["💖", "💖", "❤️", "❤️", "💕", "💕", "💘", "💘"];

const game = document.getElementById("game");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");
const responseBox = document.getElementById("responseBox");
const answerInput = document.getElementById("answerInput");
const responseMessage = document.getElementById("responseMessage");

let first = null;
let second = null;
let lock = false;
let matched = 0;
let rejectionCount = 0;

const rejectionMessages = [
  "🥺 Are you sure? Let me try again...",
  "💔 Really really sure? Think about it...",
  "😢 But I love you so much... 💕",
  "🤔 Maybe you didn't understand the question?",
  "😭 Oh no... Give me another chance? 🥺",
  "💘 You're breaking my heart... Please say yes!",
  "😩 I promise I'll make you happy! Yes?",
  "🥹 One more time... Will you say yes?",
  "🙏 I'm begging you... Yes? Pretty please? 💖",
  "😤 Okay, final answer time... Say YES! 💪",
  "🎭 Why are you doing this to me? 😭",
  "💪 Let's try this again... Will you be my Valentine? ❤️",
  "🌹 Give love a chance... YES? 🌹"
];

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function initGame() {
  game.innerHTML = "";
  messageEl.textContent = "";
  messageEl.classList.remove("show");
  responseBox.classList.add("hidden");
  responseMessage.textContent = "";
  responseMessage.className = "response-message";
  answerInput.value = "";
  answerInput.disabled = false;
  first = null;
  second = null;
  lock = false;
  matched = 0;
  rejectionCount = 0;
  
  // Reset background to dark
  document.body.classList.remove("light-1", "light-2", "light-3", "light-4", "light-complete");
  
  const shuffled = shuffleArray(emojis);
  
  shuffled.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.textContent = emoji;
    card.setAttribute("data-emoji", emoji);

    card.addEventListener("click", flipCard);
    game.appendChild(card);
  });
}

function flipCard(e) {
  const card = e.target;
  
  if (lock || card.classList.contains("flipped")) return;

  card.classList.add("flipped");

  if (!first) {
    first = card;
  } else {
    second = card;
    lock = true;

    checkMatch();
  }
}

function updateLightening() {
  const progress = matched / emojis.length;
  const body = document.body;
  
  // Remove all light classes
  body.classList.remove("light-1", "light-2", "light-3", "light-4", "light-complete");
  
  if (progress >= 1) {
    body.classList.add("light-complete");
  } else if (progress >= 0.75) {
    body.classList.add("light-4");
  } else if (progress >= 0.5) {
    body.classList.add("light-3");
  } else if (progress >= 0.25) {
    body.classList.add("light-2");
  } else if (progress > 0) {
    body.classList.add("light-1");
  }
}

function checkMatch() {
  if (first.getAttribute("data-emoji") === second.getAttribute("data-emoji")) {
    matched += 2;
    first.classList.add("matched");
    second.classList.add("matched");
    updateLightening();
    resetTurn();
    
    if (matched === emojis.length) {
      setTimeout(() => {
        messageEl.innerHTML = "💖 Will you be my Valentine? 💖";
        messageEl.classList.add("show");
        showResponseBox();
      }, 300);
    }
  } else {
    setTimeout(() => {
      first.classList.remove("flipped");
      second.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  first = null;
  second = null;
  lock = false;
}

function showResponseBox() {
  responseBox.classList.remove("hidden");
  setTimeout(() => {
    answerInput.focus();
  }, 300);
}

function handleAnswer(answer) {
  const normalizedAnswer = answer.trim().toLowerCase();
  
  if (normalizedAnswer === "yes") {
    responseMessage.textContent = "Thank you, I love you so much bib.";
    responseMessage.classList.remove("denied");
    responseMessage.classList.add("success");
    answerInput.disabled = true;
  } else if (normalizedAnswer === "no") {
    responseMessage.textContent = rejectionMessages[rejectionCount % rejectionMessages.length];
    responseMessage.classList.remove("success");
    responseMessage.classList.add("denied");
    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.focus();
    rejectionCount++;
  }
}

answerInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const answer = answerInput.value;
    if (answer.trim() !== "") {
      handleAnswer(answer);
    }
  }
});

resetBtn.addEventListener("click", initGame);

// Initialize game on load
initGame();
