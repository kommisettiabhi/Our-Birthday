
// ========================================
// ABHINAV & SUSMITHA
// OUR SPECIAL DAY WEBSITE
// ========================================

const totalScreens = 5;

let currentScreen = 1;
let candlesBlown = false;


// ========================================
// 1. SCREEN NAVIGATION
// ========================================

function goToScreen(screenNumber) {

  if (screenNumber < 1 || screenNumber > totalScreens) {
    return;
  }

  // Close photo preview if open
  closePhoto();

  // Remove active class from all screens
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  // Find requested screen
  const nextScreen = document.getElementById(
    `screen${screenNumber}`
  );

  // Restart animation
  void nextScreen.offsetWidth;

  // Activate requested screen
  nextScreen.classList.add("active");

  // Update current screen
  currentScreen = screenNumber;

  // Update progress bar
  document.getElementById("progressBar").style.width =
    `${(screenNumber / totalScreens) * 100}%`;

  // Celebration when reaching final screen
  if (screenNumber === 5) {
    createConfetti(60);
  }

}


// ========================================
// 2. PHOTO VIEWER
// ========================================

function openPhoto(imagePath, caption) {

  const modal = document.getElementById("photoModal");

  const modalImage = document.getElementById("modalImage");

  const modalCaption = document.getElementById("modalCaption");

  modalImage.src = imagePath;

  modalCaption.textContent = caption;

  modal.classList.add("show");

}


function closePhoto() {

  const modal = document.getElementById("photoModal");

  if (modal) {
    modal.classList.remove("show");
  }

}


// Close image preview using Escape key

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closePhoto();
  }

});


// ========================================
// 3. BIRTHDAY CANDLE CELEBRATION
// ========================================

function blowCandles() {

  // Prevent multiple clicks
  if (candlesBlown) {
    return;
  }

  candlesBlown = true;


  // Turn off all candle flames
  document.querySelectorAll(".flame").forEach(flame => {

    flame.classList.add("off");

  });


  // Update birthday message
  document.getElementById("cakeMessage").textContent =
    "Your wish is on its way! ♡";


  document.getElementById("cakeHint").textContent =
    "May all your wishes come true.";


  // Update button
  const button = document.getElementById("blowButton");

  button.textContent = "Celebrate! 🎉";

  button.disabled = true;

  button.style.opacity = "0.7";


  // Launch celebration
  createConfetti(120);

}


// ========================================
// 4. CONFETTI ANIMATION
// ========================================

function createConfetti(amount) {

  const container = document.getElementById(
    "confettiContainer"
  );

  const colors = [

    "#e9b9b6",
    "#fff0d9",
    "#b86c70",
    "#f4c6a8",
    "#ffffff",
    "#d8a6a1"

  ];


  for (let i = 0; i < amount; i++) {

    const piece = document.createElement("span");

    piece.className = "confetti-piece";


    // Random horizontal position
    piece.style.left =
      Math.random() * 100 + "%";


    // Random color
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];


    // Random animation delay
    piece.style.animationDelay =
      Math.random() * 1.5 + "s";


    // Random falling speed
    piece.style.animationDuration =
      (2.5 + Math.random() * 2) + "s";


    // Random initial rotation
    piece.style.transform =
      `rotate(${Math.random() * 360}deg)`;


    container.appendChild(piece);


    // Remove confetti after animation
    setTimeout(() => {

      piece.remove();

    }, 5500);

  }

}


// ========================================
// 5. REPLAY COMPLETE WEBSITE
// ========================================

function replayJourney() {

  // Reset candle state
  candlesBlown = false;


  // Restore candle flames
  document.querySelectorAll(".flame").forEach(flame => {

    flame.classList.remove("off");

  });


  // Restore cake message
  document.getElementById("cakeMessage").textContent =
    "Make a wish! ✨";


  document.getElementById("cakeHint").textContent =
    "Click the button to blow out the candles";


  // Restore candle button
  const button = document.getElementById("blowButton");

  button.textContent =
    "Blow out the candles ✨";

  button.disabled = false;

  button.style.opacity = "1";


  // Clear confetti
  document.getElementById("confettiContainer").innerHTML = "";


  // Return to first screen
  goToScreen(1);

}


// ========================================
// 6. CHECK PHOTO FILES
// ========================================

document.addEventListener("DOMContentLoaded", function() {

  // Start from first screen
  goToScreen(1);


  // Check all gallery images
  document.querySelectorAll(".polaroid img").forEach(img => {

    img.addEventListener("error", function() {

      console.error(
        "Image not found:",
        img.getAttribute("src")
      );

      img.alt = "Photo not found - check the image filename";

      img.style.background = "#e8d9d0";

    });

  });

});


// ========================================
// END OF WEBSITE JAVASCRIPT
// ========================================
