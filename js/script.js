document.getElementById("plannerForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const time = document.getElementById("time").value;
  const energy = document.getElementById("energy").value;
  const result = document.getElementById("result");

  let suggestion = "";

  if (energy === "low") {
    suggestion = "Focus on revision and light reading.";
  } else if (energy === "medium") {
    suggestion = "Mix problem solving with theory review.";
  } else {
    suggestion = "Tackle difficult subjects and practice problems.";
  }

  result.innerHTML = `
    <h4>Your AI-Guided Study Plan</h4>
    <p><strong>Time:</strong> ${time} hour(s)</p>
    <p><strong>Focus Tip:</strong> ${suggestion}</p>
  `;
});
