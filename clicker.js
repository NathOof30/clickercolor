let score = parseInt(localStorage.getItem("score")) || 0;
const scoreText = document.getElementById("score");
const buttonForm = document.getElementById("buttonForm");
const reset = document.getElementById("reset");

scoreText.textContent = score;
updateTheme(score);

reset.onclick = () =>{
    score = 0;
    scoreText.textContent = score;
    updateTheme(score);
    localStorage.setItem("score", score);
    return false;
}

buttonForm.onsubmit = () => {
    score++;
    scoreText.textContent = score;
    updateTheme(score);
    localStorage.setItem("score", score);
    return false;
}

function updateTheme(score) {
    const body = document.body;
    body.className = ""; // reset
    
    if (score < 25) {
        body.classList.add("stage-1");
    } else if (score < 100) {
        body.classList.add("stage-2");
    } else if (score < 300) {
        body.classList.add("stage-3");
    } else {
        body.classList.add("stage-4");
    }
}
