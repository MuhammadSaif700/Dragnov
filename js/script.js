score = 0;
cross = true;

const backgroundMusic = new Audio("../assets/music.mp3");
const audioGameOver = new Audio("../assets/gameover.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.5;

let musicStarted = false; // Add this flag

document.onkeydown = function (e) {
  console.log("Key code is: ", e.keyCode);

  // Start music only on first keypress
  if (!musicStarted) {
    backgroundMusic.play().catch((err) => {
      // Silently catch any autoplay errors
    });
    musicStarted = true;
  }

  if (e.keyCode == 38) {
    dino = document.querySelector(".dino");
    dino.classList.add("animateDino");
    setTimeout(() => {
      dino.classList.remove("animateDino");
    }, 700);
  }
  if (e.keyCode == 39) {
    dino = document.querySelector(".dino");
    dinoX = parseInt(
      window.getComputedStyle(dino, null).getPropertyValue("left")
    );
    dino.style.left = dinoX + 112 + "px";
  }
  if (e.keyCode == 37) {
    dino = document.querySelector(".dino");
    dinoX = parseInt(
      window.getComputedStyle(dino, null).getPropertyValue("left")
    );
    dino.style.left = dinoX - 112 + "px";
  }
};

setInterval(() => {
  dino = document.querySelector(".dino");
  gameOver = document.querySelector(".gameOver");
  obstacle = document.querySelector(".obstacle");

  dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue("left"));
  dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue("top"));

  ox = parseInt(
    window.getComputedStyle(obstacle, null).getPropertyValue("left")
  );
  oy = parseInt(
    window.getComputedStyle(obstacle, null).getPropertyValue("top")
  );

  offsetX = Math.abs(dx - ox);
  offsetY = Math.abs(dy - oy);
  // console.log(offsetX, offsetY)
  if (offsetX < 73 && offsetY < 52) {
    gameOver.innerHTML = "Game Over - Reload to Play Again";
    obstacle.classList.remove("obstacleAni");
    audioGameOver.play();
    setTimeout(() => {
      audioGameOver.pause();
      backgroundMusic.pause();
    }, 1000);
  } else if (offsetX < 145 && cross) {
    score += 1;
    updateScore(score);
    cross = false;
    setTimeout(() => {
      cross = true;
    }, 1000);

    // Change dragon class based on score
    if (score == 10) {
      obstacle.classList.remove("obstacleAni");
      obstacle.classList.remove("obstacle1");
      obstacle.classList.add("obstacle2");
      void obstacle.offsetWidth; // Force reflow
      obstacle.classList.add("obstacleAni");
    } else if (score == 20) {
      obstacle.classList.remove("obstacleAni");
      obstacle.classList.remove("obstacle2");
      obstacle.classList.add("obstacle3");
      void obstacle.offsetWidth; // Force reflow
      obstacle.classList.add("obstacleAni");
    }

    // Change speed only after dragon completes current cycle
    aniDur = parseFloat(
      window
        .getComputedStyle(obstacle, null)
        .getPropertyValue("animation-duration")
    );
    newDur = aniDur - 0.1;

    // Wait for current animation to finish before applying new speed
    setTimeout(() => {
      obstacle.style.animationDuration = newDur + "s";
      console.log("New animation duration: ", newDur);
    }, aniDur * 1000);
  }
}, 10);

function updateScore(score) {
  scoreCont.innerHTML = "Your Score: " + score;
}
