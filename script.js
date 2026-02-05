document.addEventListener("DOMContentLoaded", () => {

  const envelope = document.getElementById("envelope-container");
  const letter = document.getElementById("letter-container");
  const yesBtn = document.querySelector(".yes-btn");
  const noBtn = document.querySelector(".no-btn");
  const finalText = document.getElementById("final-text");
  const title = document.getElementById("letter-title");

  let yesScale = 1;
  let noScale = 1;

  // Open letter
  envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "block";
  });

  // YES click
  yesBtn.addEventListener("click", () => {
    title.style.display = "none";
    document.querySelector(".buttons").style.display = "none";
    finalText.style.display = "block";
  });

  // NO avoids + power transfer 😈
  noBtn.addEventListener("mouseenter", () => {

    // Move NO button
    const x = Math.random() * 70;
    const y = Math.random() * 60;

    noBtn.style.left = x + "%";
    noBtn.style.top = y + "%";

    // Scale logic
    if (noScale > 0.4) {
      noScale -= 0.1;
      yesScale += 0.15;
    }

    noBtn.style.transform = `scale(${noScale})`;
    yesBtn.style.transform = `scale(${yesScale})`;
  });

});
