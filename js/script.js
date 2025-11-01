console.log("script.js connected!");
// Store user selections
let quizAnswers = {};

// Answer selection and highlight
document.querySelectorAll('.question-block').forEach(block => {
  let qNum = block.getAttribute('data-q');
  let btns = block.querySelectorAll('.answer-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', function() {
      btns.forEach(b => b.classList.remove('selected', 'btn-primary'));
      btns.forEach(b => b.classList.add('btn-outline-primary'));
      btn.classList.remove('btn-outline-primary');
      btn.classList.add('btn-primary', 'selected');
      quizAnswers[qNum] = btn.getAttribute('data-score');
    });
  });
});

// Result logic
document.getElementById('get-result').addEventListener('click', function() {
  // Ensure all answered
  if (Object.keys(quizAnswers).length < 5) {
    showResult("Please answer all questions!", "alert-warning");
    return;
  }
  // Count genre choices
  let counts = { rock: 0, pop: 0, hiphop: 0, country: 0 };
  Object.values(quizAnswers).forEach(genre => counts[genre]++);

  // Find highest score
  let maxGenre = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

  // Show result by genre
  let genreDesc = {
    rock: "You are <b>ROCK</b>! Adventurous, energetic, and a little rebellious.",
    pop: "You are <b>POP</b>! Social, upbeat, and always in tune with trends.",
    hiphop: "You are <b>HIP HOP</b>! Creative, expressive, and endlessly cool.",
    country: "You are <b>COUNTRY</b>! Laid-back, heartfelt, and classic."
  };
  showResult(genreDesc[maxGenre], "alert-success");
});

function showResult(msg, cls) {
  let rc = document.getElementById('result-container');
  rc.className = "alert mt-3 " + cls;
  rc.innerHTML = msg;
  rc.classList.remove('d-none');
}
