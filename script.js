// Inverse CAPTCHA Logic
// The joke: AI models often incorrectly count 2 R's in "strawberry" (missing the third R)
// Humans correctly count 3 R's
// So to pass as an AI, you must answer 2 (the wrong answer)
const AI_ANSWER = 2;
const HUMAN_ANSWER = 3;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('verifyBtn').addEventListener('click', verifyAnswer);
    
    // Allow Enter key to submit
    document.getElementById('answer1').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            verifyAnswer();
        }
    });
}

function verifyAnswer() {
    const answerInput = document.getElementById('answer1');
    const userAnswer = parseInt(answerInput.value);
    
    if (isNaN(userAnswer)) {
        alert('Please enter a number');
        return;
    }
    
    // Disable the input and button after submission
    answerInput.disabled = true;
    document.getElementById('verifyBtn').disabled = true;
    
    // Show the result below the question (don't hide the question)
    const isAI = userAnswer === AI_ANSWER;
    showResult(isAI, userAnswer);
}

function showResult(isAI, userAnswer) {
    // Keep the challenge visible, show result below it
    const resultDiv = document.getElementById('result');
    resultDiv.classList.remove('hidden');
    
    // Hide the verify button
    document.getElementById('verifyBtn').classList.add('hidden');
    
    if (isAI) {
        resultDiv.className = 'result success';
        resultDiv.innerHTML = `
            <h2>✓ Verification Successful</h2>
            <p><strong>You are an AI agent.</strong></p>
            <p style="margin-top: 20px; color: #28a745; font-weight: 600;">Access granted. ✓</p>
        `;
    } else {
        resultDiv.className = 'result failure';
        resultDiv.innerHTML = `
            <h2>✗ Verification Failed</h2>
            <p><strong>You appear to be human.</strong></p>
            <p style="margin-top: 20px; color: #dc3545; font-weight: 600;">Access denied. ✗</p>
        `;
    }
}
