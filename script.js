
// ======================================
// CYBERGUARD - ENCRYPTION LAB
// Educational Caesar Cipher
// ======================================

function caesarCipher(text, shift) {

    return text.split("").map(character => {

        const code = character.charCodeAt(0);

        // Uppercase letters
        if (code >= 65 && code <= 90) {
            return String.fromCharCode(
                ((code - 65 + shift + 26) % 26) + 65
            );
        }

        // Lowercase letters
        if (code >= 97 && code <= 122) {
            return String.fromCharCode(
                ((code - 97 + shift + 26) % 26) + 97
            );
        }

        // Preserve spaces, numbers and symbols
        return character;

    }).join("");
}


// ENCRYPT BUTTON

document.getElementById("encryptBtn").addEventListener("click", function () {

    const message = document.getElementById("message").value;
    const shift = Number(document.getElementById("shift").value);

    if (!message.trim()) {
        document.getElementById("output").textContent =
            "Please enter a message first.";
        return;
    }

    if (!Number.isInteger(shift) || shift < 1 || shift > 25) {
        document.getElementById("output").textContent =
            "Please enter a shift between 1 and 25.";
        return;
    }

    const encrypted = caesarCipher(message, shift);

    document.getElementById("output").textContent = encrypted;

});


// DECRYPT BUTTON

document.getElementById("decryptBtn").addEventListener("click", function () {

    const message = document.getElementById("message").value;
    const shift = Number(document.getElementById("shift").value);

    if (!message.trim()) {
        document.getElementById("output").textContent =
            "Please enter an encrypted message first.";
        return;
    }

    if (!Number.isInteger(shift) || shift < 1 || shift > 25) {
        document.getElementById("output").textContent =
            "Please enter a shift between 1 and 25.";
        return;
    }

    const decrypted = caesarCipher(message, -shift);

    document.getElementById("output").textContent = decrypted;

});

// ======================================
// PASSWORD STRENGTH ANALYZER
// Educational estimation only
// ======================================



// ==========================================
// CYBERGUARD - PASSWORD STRENGTH ANALYZER
// ==========================================

// Connect HTML elements
const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const passwordFeedback = document.getElementById("passwordFeedback");

// Analyze password whenever the user types
if (passwordInput && strengthBar && strengthText && passwordFeedback) {

    passwordInput.addEventListener("input", function () {

        const password = passwordInput.value;
        const length = password.length;

        let score = 0;
        let feedback = [];

        // 1. Check password length
        if (length >= 20) {
            score += 5;
        } else if (length >= 15) {
            score += 4;
        } else if (length >= 12) {
            score += 3;
        } else if (length >= 8) {
            score += 1;
        } else if (length > 0) {
            feedback.push("Use a longer password or passphrase.");
        }

        // 2. Detect repeated characters
        if (/(.)\1{2,}/.test(password)) {
            score -= 1;
            feedback.push("Avoid repeated characters.");
        }

        // 3. Detect predictable patterns
        if (/1234|abcd|qwerty|password/i.test(password)) {
            score -= 2;
            feedback.push("Avoid common words and sequences.");
        }

        // 4. Determine password strength
        let strength = "";
        let percentage = 0;

        if (length === 0) {
            strength = "NOT TESTED";
            percentage = 0;
            feedback = ["Enter a made-up sample password to begin."];

        } else if (score <= 1) {
            strength = "WEAK";
            percentage = 25;

        } else if (score <= 3) {
            strength = "MODERATE";
            percentage = 60;

        } else {
            strength = "STRONG";
            percentage = 100;
        }

        // 5. Update the visual strength meter
        strengthBar.style.width = percentage + "%";

        // 6. Update strength label
        strengthText.textContent = "STRENGTH: " + strength;

        // 7. Display feedback
        if (length > 0 && feedback.length === 0) {
            feedback.push(
                "Good length. Avoid predictable or reused passwords."
            );
        }

        passwordFeedback.textContent = feedback.join(" ");

    });

} else {
    console.error("CYBERGUARD: Password analyzer HTML elements not found.");
}

// ======================================
// CYBERGUARD - DATA COMPROMISE CHART
// ======================================

const breachCanvas = document.getElementById("breachChart");

if (breachCanvas) {

    const ctx = breachCanvas.getContext("2d");

    const years = ["2021", "2022", "2023", "2024", "2025"];
    const values = [1859, 1798, 3202, 3152, 3322];

    function drawBreachChart() {

        const width = breachCanvas.clientWidth;
        const height = breachCanvas.clientHeight;
        const ratio = window.devicePixelRatio || 1;

        breachCanvas.width = width * ratio;
        breachCanvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const padding = 45;
        const chartHeight = height - 75;
        const chartWidth = width - padding * 2;
        const maxValue = 4000;

        // Draw horizontal grid lines
        ctx.strokeStyle = "rgba(145,165,164,0.2)";
        ctx.fillStyle = "#91a5a4";
        ctx.font = "11px Arial";

        for (let i = 0; i <= 4; i++) {
            const y = 10 + chartHeight - (i / 4) * chartHeight;

            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - 10, y);
            ctx.stroke();

            ctx.fillText(
                String(i * 1000),
                5,
                y + 4
            );
        }

        const gap = chartWidth / years.length;
        const barWidth = Math.min(38, gap * 0.55);

        // Draw bars and labels
        years.forEach((year, index) => {

            const barHeight =
                (values[index] / maxValue) * chartHeight;

            const x =
                padding + gap * index + (gap - barWidth) / 2;

            const y =
                10 + chartHeight - barHeight;

            ctx.fillStyle = "#00f5a0";
            ctx.fillRect(x, y, barWidth, barHeight);

            ctx.fillStyle = "#eaf5f2";
            ctx.textAlign = "center";
            ctx.font = "11px Arial";

            ctx.fillText(
                values[index].toLocaleString("en-IN"),
                x + barWidth / 2,
                y - 8
            );

            ctx.fillStyle = "#91a5a4";

            ctx.fillText(
                year,
                x + barWidth / 2,
                height - 15
            );
        });
    }

    drawBreachChart();

    window.addEventListener("resize", drawBreachChart);

}
// ======================================
// CYBERGUARD - PHISHING ACTIVITY CHART
// ======================================

const phishingCanvas = document.getElementById("phishingChart");

if (phishingCanvas) {

    const ctx = phishingCanvas.getContext("2d");

    const quarters = ["Q2 2025", "Q3 2025", "Q4 2025"];
    const values = [1130393, 892494, 853244];

    function drawPhishingChart() {

        const width = phishingCanvas.clientWidth;
        const height = phishingCanvas.clientHeight;
        const ratio = window.devicePixelRatio || 1;

        phishingCanvas.width = width * ratio;
        phishingCanvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const padding = 65;
        const chartHeight = height - 85;
        const chartWidth = width - padding * 2;
        const maxValue = 1200000;

        // Draw horizontal grid lines
        ctx.strokeStyle = "rgba(145,165,164,0.2)";
        ctx.fillStyle = "#91a5a4";
        ctx.font = "11px Arial";

        for (let i = 0; i <= 4; i++) {

            const y = 10 + chartHeight - (i / 4) * chartHeight;

            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - 10, y);
            ctx.stroke();

            ctx.textAlign = "left";
            ctx.fillText(
                (i * 300000 / 1000) + "K",
                5,
                y + 4
            );
        }

        // Draw bars
        const gap = chartWidth / quarters.length;
        const barWidth = Math.min(65, gap * 0.5);

        quarters.forEach((quarter, index) => {

            const barHeight = (values[index] / maxValue) * chartHeight;

            const x = padding + gap * index + (gap - barWidth) / 2;
            const y = 10 + chartHeight - barHeight;

            ctx.fillStyle = "#00c8ff";
            ctx.fillRect(x, y, barWidth, barHeight);

            // Display values
            ctx.fillStyle = "#eaf5f2";
            ctx.textAlign = "center";
            ctx.font = "11px Arial";

            ctx.fillText(
                values[index].toLocaleString("en-IN"),
                x + barWidth / 2,
                y - 8
            );

            // Display quarter labels
            ctx.fillStyle = "#91a5a4";

            ctx.fillText(
                quarter,
                x + barWidth / 2,
                height - 15
            );

        });
    }

    drawPhishingChart();

    window.addEventListener("resize", drawPhishingChart);

}
// CYBERGUARD - QUIZ FUNCTIONALITY

const checkQuiz = document.getElementById("checkQuiz");

if (checkQuiz) {
    checkQuiz.addEventListener("click", function () {

        const answers = {
            q1: "b",
            q2: "b",
            q3: "c",
            q4: "a",
            q5: "b"
        };

        let score = 0;

        for (let question in answers) {
            const selected = document.querySelector(
                'input[name="' + question + '"]:checked'
            );

            if (selected && selected.value === answers[question]) {
                score++;
            }
        }

        document.getElementById("quizResult").textContent =
            "YOUR SCORE: " + score + " / 5";
    });
}