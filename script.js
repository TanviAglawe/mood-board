function setMood(mood) {
  document.body.className = mood;

  const messages = {
    happy: "Keep smiling ☀️",
    sad: "It's okay to slow down 🌸",
    motivated: "You’ve got this 🔥"
  };

  document.getElementById("message").innerText = messages[mood];
  triggerEffect(mood);
}

function triggerEffect(mood) {
  const effects = document.getElementById("effects");
  effects.innerHTML = "";

  let emoji = "";
  if (mood === "happy") emoji = "🎉";
  if (mood === "sad") emoji = "🌸";
  if (mood === "motivated") emoji = "🔥";

  for (let i = 0; i < 25; i++) {
    const span = document.createElement("span");
    span.className = "effect";
    span.innerText = emoji;

    span.style.left = Math.random() * 100 + "vw";
    span.style.top = "80vh";
    span.style.animationDuration = 2 + Math.random() * 2 + "s";

    effects.appendChild(span);

    setTimeout(() => span.remove(), 3000);
  }
}
