const htmlEl = document.documentElement;
const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newGameBtn = document.querySelector("#new-btn");
const replayLogoBtn = document.querySelector("#replay-logo-btn");
const changeNamesBtn = document.querySelector("#change-names-btn");
const modalNamesBtn = document.querySelector("#modal-names-btn");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const themeLabel = document.querySelector("#theme-label");
const soundToggle = document.querySelector("#sound-toggle");
const soundIcon = document.querySelector("#sound-icon");
const soundLabel = document.querySelector("#sound-label");

const splashScreen = document.querySelector("#splash-screen");
const splashProgress = document.querySelector("#splash-progress");
const enterBtn = document.querySelector("#enter-btn");

const setupScreen = document.querySelector("#setup-screen");
const playerForm = document.querySelector("#player-form");
const player1Input = document.querySelector("#player1-input");
const player2Input = document.querySelector("#player2-input");

const p1Card = document.querySelector("#p1-card");
const p2Card = document.querySelector("#p2-card");
const p1NameDisplay = document.querySelector("#p1-name-display");
const p2NameDisplay = document.querySelector("#p2-name-display");
const p1ScoreEl = document.querySelector("#p1-score");
const p2ScoreEl = document.querySelector("#p2-score");
const drawScoreEl = document.querySelector("#draw-score");

const turnIndicator = document.querySelector("#turn-indicator");
const turnNameEl = document.querySelector("#turn-name");
const turnSymbolEl = document.querySelector("#turn-symbol");

const boardWrap = document.querySelector(".board-wrap");
const winLineSvg = document.querySelector("#win-line-svg");
const winLine = document.querySelector("#win-line");

const msgContainer = document.querySelector(".msg-container");
const resultCard = document.querySelector("#result-card");
const resultKanji = document.querySelector("#result-kanji");
const resultEyebrow = document.querySelector("#result-eyebrow");
const msg = document.querySelector("#msg");
const msgSub = document.querySelector("#msg-sub");

const canvas = document.querySelector("#bg-canvas");
const ctx = canvas.getContext("2d");

let player1Name = "Naruto Uzumaki";
let player2Name = "Sasuke Uchiha";
let scores = { O: 0, X: 0, draw: 0 };

let turnO = true;
let gameActive = false;
let moveCount = 0;
let soundEnabled = true;
let splashTimer = null;
let audioCtx = null;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Custom Coded SVG Game Marks (O = Rasengan Chakra Spiral, X = Sharingan Crossed Kunai)
const MARK_SVG_O = `
<svg viewBox="0 0 100 100" aria-hidden="true">
    <g class="rasengan-spin">
        <circle cx="50" cy="50" r="34" fill="none" stroke="url(#grad-rasengan)" stroke-width="10" stroke-linecap="round" stroke-dasharray="155 32"/>
        <circle cx="50" cy="50" r="21" fill="none" stroke="url(#grad-uzumaki)" stroke-width="4.5" stroke-dasharray="48 18" opacity="0.9"/>
        <circle cx="50" cy="16" r="4.5" fill="#ffbe0b"/>
        <circle cx="80" cy="66" r="4" fill="#a8f5ff"/>
        <circle cx="20" cy="66" r="4" fill="#ffbe0b"/>
    </g>
    <circle cx="50" cy="50" r="8" fill="#a8f5ff" opacity="0.88"/>
</svg>`;

const MARK_SVG_X = `
<svg viewBox="0 0 100 100" aria-hidden="true">
    <line x1="20" y1="20" x2="80" y2="80" stroke="url(#grad-sharingan)" stroke-width="12" stroke-linecap="round"/>
    <line x1="80" y1="20" x2="20" y2="80" stroke="url(#grad-sharingan)" stroke-width="12" stroke-linecap="round"/>
    <line x1="20" y1="20" x2="80" y2="80" stroke="#ffb3b3" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
    <line x1="80" y1="20" x2="20" y2="80" stroke="#ffb3b3" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
    <circle cx="50" cy="50" r="13" fill="#18080e" stroke="#ff4d5a" stroke-width="3.5"/>
    <circle cx="50" cy="50" r="4.5" fill="#ff4d5a"/>
    <circle cx="50" cy="39" r="2.2" fill="#ff6b6b"/>
    <circle cx="59.5" cy="55.5" r="2.2" fill="#ff6b6b"/>
    <circle cx="40.5" cy="55.5" r="2.2" fill="#ff6b6b"/>
</svg>`;

// Synthesized Web Audio SFX (No External Files Needed)
const getAudioContext = () => {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
};

const playSfx = (type) => {
    if (!soundEnabled) return;
    try {
        const ac = getAudioContext();
        if (!ac) return;
        const now = ac.currentTime;

        if (type === "O") {
            const osc = ac.createOscillator();
            const gain = ac.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(760, now + 0.14);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
            osc.connect(gain).connect(ac.destination);
            osc.start(now);
            osc.stop(now + 0.19);
        } else if (type === "X") {
            const osc = ac.createOscillator();
            const gain = ac.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(980, now);
            osc.frequency.exponentialRampToValueAtTime(220, now + 0.14);
            gain.gain.setValueAtTime(0.13, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
            osc.connect(gain).connect(ac.destination);
            osc.start(now);
            osc.stop(now + 0.18);
        } else if (type === "win") {
            [392, 523.25, 659.25, 783.99].forEach((freq, i) => {
                const osc = ac.createOscillator();
                const gain = ac.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(freq, now + i * 0.08);
                gain.gain.setValueAtTime(0.11, now + i * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.45);
                osc.connect(gain).connect(ac.destination);
                osc.start(now + i * 0.08);
                osc.stop(now + i * 0.08 + 0.48);
            });
        } else if (type === "draw") {
            [293.66, 261.63].forEach((freq, i) => {
                const osc = ac.createOscillator();
                const gain = ac.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(freq, now + i * 0.14);
                gain.gain.setValueAtTime(0.1, now + i * 0.14);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.25);
                osc.connect(gain).connect(ac.destination);
                osc.start(now + i * 0.14);
                osc.stop(now + i * 0.14 + 0.28);
            });
        } else if (type === "start") {
            const osc = ac.createOscillator();
            const gain = ac.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.22);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
            osc.connect(gain).connect(ac.destination);
            osc.start(now);
            osc.stop(now + 0.3);
        }
    } catch (_) {
        // Ignore audio errors on restricted devices
    }
};

// Splash Logo & Setup Flow
const openSetupScreen = () => {
    clearTimeout(splashTimer);
    splashScreen.classList.add("fade-out");
    setTimeout(() => {
        splashScreen.classList.add("hide");
        setupScreen.classList.remove("hide", "fade-out");
        player1Input.focus();
    }, 320);
};

const showSplashScreen = () => {
    clearTimeout(splashTimer);
    msgContainer.classList.add("hide");
    setupScreen.classList.add("hide");
    splashScreen.classList.remove("hide", "fade-out");

    splashProgress.classList.remove("running");
    void splashProgress.offsetWidth;
    splashProgress.classList.add("running");

    splashTimer = setTimeout(openSetupScreen, 3100);
};

const openNameEditor = () => {
    msgContainer.classList.add("hide");
    player1Input.value = player1Name;
    player2Input.value = player2Name;
    setupScreen.classList.remove("hide", "fade-out");
    player1Input.focus();
};

const updateScoreboard = () => {
    p1NameDisplay.textContent = player1Name;
    p2NameDisplay.textContent = player2Name;
    p1ScoreEl.textContent = scores.O;
    p2ScoreEl.textContent = scores.X;
    drawScoreEl.textContent = scores.draw;
};

const updateTurnDisplay = () => {
    const currentName = turnO ? player1Name : player2Name;
    const symbol = turnO ? "O" : "X";

    turnNameEl.textContent = currentName;
    turnSymbolEl.textContent = symbol;

    turnIndicator.classList.toggle("turn-o", turnO);
    turnIndicator.classList.toggle("turn-x", !turnO);
    p1Card.classList.toggle("active", turnO);
    p2Card.classList.toggle("active", !turnO);
};

const clearWinLine = () => {
    winLine.classList.remove("slash-active", "win-o", "win-x");
    winLine.removeAttribute("style");
    winLine.setAttribute("x1", "0");
    winLine.setAttribute("y1", "0");
    winLine.setAttribute("x2", "0");
    winLine.setAttribute("y2", "0");
};

const drawWinLine = (pattern, winnerSymbol) => {
    const wrapRect = boardWrap.getBoundingClientRect();
    const firstRect = boxes[pattern[0]].getBoundingClientRect();
    const lastRect = boxes[pattern[2]].getBoundingClientRect();

    let x1 = firstRect.left - wrapRect.left + firstRect.width / 2;
    let y1 = firstRect.top - wrapRect.top + firstRect.height / 2;
    let x2 = lastRect.left - wrapRect.left + lastRect.width / 2;
    let y2 = lastRect.top - wrapRect.top + lastRect.height / 2;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const extend = 18;

    x1 -= (dx / len) * extend;
    y1 -= (dy / len) * extend;
    x2 += (dx / len) * extend;
    y2 += (dy / len) * extend;

    const totalLength = Math.hypot(x2 - x1, y2 - y1);

    winLineSvg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);
    winLine.setAttribute("x1", x1.toFixed(1));
    winLine.setAttribute("y1", y1.toFixed(1));
    winLine.setAttribute("x2", x2.toFixed(1));
    winLine.setAttribute("y2", y2.toFixed(1));
    winLine.style.strokeDasharray = `${totalLength}`;
    winLine.style.strokeDashoffset = `${totalLength}`;

    winLine.classList.remove("win-o", "win-x", "slash-active");
    void winLine.offsetWidth;
    winLine.classList.add(winnerSymbol === "O" ? "win-o" : "win-x", "slash-active");
};

const disableBoxes = () => {
    for (const box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (const box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
        delete box.dataset.mark;
        box.classList.remove("mark-o", "mark-x", "winner-box");
    }
};

const resetGame = () => {
    turnO = true;
    moveCount = 0;
    gameActive = true;
    clearWinLine();
    enableBoxes();
    msgContainer.classList.add("hide");
    updateTurnDisplay();
};

const showWinner = (winnerSymbol, pattern) => {
    gameActive = false;
    disableBoxes();
    scores[winnerSymbol] += 1;
    updateScoreboard();

    pattern.forEach((idx) => boxes[idx].classList.add("winner-box"));
    drawWinLine(pattern, winnerSymbol);
    playSfx("win");

    const winnerName = winnerSymbol === "O" ? player1Name : player2Name;
    const jutsuLabel = winnerSymbol === "O" ? "Rasengan Mastery • O" : "Sharingan Precision • X";

    setTimeout(() => {
        resultCard.classList.remove("draw-state");
        resultKanji.textContent = "勝";
        resultEyebrow.textContent = "VICTORY • 勝利";
        msg.textContent = `${winnerName} Wins!`;
        msgSub.textContent = `Congratulations! Victory by ${jutsuLabel}`;
        msgContainer.classList.remove("hide");
    }, 520);
};

const showDraw = () => {
    gameActive = false;
    scores.draw += 1;
    updateScoreboard();
    playSfx("draw");

    setTimeout(() => {
        resultCard.classList.add("draw-state");
        resultKanji.textContent = "引";
        resultEyebrow.textContent = "STALEMATE • 引き分け";
        msg.textContent = "It's a Draw!";
        msgSub.textContent = `${player1Name} and ${player2Name} matched chakra equally.`;
        msgContainer.classList.remove("hide");
    }, 300);
};

const checkWinner = () => {
    for (const pattern of winPatterns) {
        const pos1 = boxes[pattern[0]].dataset.mark || "";
        const pos2 = boxes[pattern[1]].dataset.mark || "";
        const pos3 = boxes[pattern[2]].dataset.mark || "";

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1, pattern);
            return true;
        }
    }

    if (moveCount === 9) {
        showDraw();
        return true;
    }

    return false;
};

// Box Click Handler
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (!gameActive || box.disabled || box.dataset.mark) return;

        const mark = turnO ? "O" : "X";
        box.dataset.mark = mark;
        box.innerHTML = mark === "O" ? MARK_SVG_O : MARK_SVG_X;
        box.classList.add(mark === "O" ? "mark-o" : "mark-x");
        box.disabled = true;
        moveCount += 1;

        playSfx(mark);
        const gameEnded = checkWinner();

        if (!gameEnded) {
            turnO = !turnO;
            updateTurnDisplay();
        }
    });
});

// Form & Buttons Events
playerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newP1 = player1Input.value.trim() || "Naruto Uzumaki";
    const newP2 = player2Input.value.trim() || "Sasuke Uchiha";

    if (newP1 !== player1Name || newP2 !== player2Name) {
        scores = { O: 0, X: 0, draw: 0 };
    }

    player1Name = newP1;
    player2Name = newP2;
    updateScoreboard();

    setupScreen.classList.add("fade-out");
    setTimeout(() => {
        setupScreen.classList.add("hide");
        playSfx("start");
        resetGame();
    }, 260);
});

enterBtn.addEventListener("click", () => {
    playSfx("start");
    openSetupScreen();
});

newGameBtn.addEventListener("click", () => {
    playSfx("start");
    resetGame();
});

resetBtn.addEventListener("click", () => {
    playSfx("start");
    resetGame();
});

changeNamesBtn.addEventListener("click", openNameEditor);
modalNamesBtn.addEventListener("click", openNameEditor);
replayLogoBtn.addEventListener("click", showSplashScreen);

themeToggle.addEventListener("click", () => {
    const isDark = htmlEl.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    themeIcon.textContent = isDark ? "☾" : "☀";
    themeLabel.textContent = isDark ? "Tsukuyomi" : "Sakura Day";
});

soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.classList.toggle("muted", !soundEnabled);
    soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    soundLabel.textContent = soundEnabled ? "SFX On" : "Muted";
});

window.addEventListener("resize", () => {
    resizeCanvas();
    if (!gameActive && winLine.classList.contains("slash-active")) {
        const winningPattern = winPatterns.find((p) => {
            const m = boxes[p[0]].dataset.mark;
            return m && m === boxes[p[1]].dataset.mark && m === boxes[p[2]].dataset.mark;
        });
        if (winningPattern) {
            drawWinLine(winningPattern, boxes[winningPattern[0]].dataset.mark);
        }
    }
});

// Animated Japanese Background Canvas (Sakura Petals + Chakra Embers)
let particles = [];
const PARTICLE_COUNT = 38;

const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};

const createParticle = (initial = false) => {
    const isSakura = Math.random() > 0.42;
    return {
        x: Math.random() * window.innerWidth,
        y: initial ? Math.random() * window.innerHeight : -20,
        size: isSakura ? 5 + Math.random() * 7 : 2 + Math.random() * 3.5,
        vx: (Math.random() - 0.5) * 0.9,
        vy: isSakura ? 0.55 + Math.random() * 1.15 : -(0.4 + Math.random() * 0.9),
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.04,
        swayOffset: Math.random() * Math.PI * 2,
        type: isSakura ? "sakura" : "ember",
        alpha: 0.32 + Math.random() * 0.5
    };
};

const initParticles = () => {
    resizeCanvas();
    particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle(true));
};

const drawPetal = (p, isDark) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = isDark ? p.alpha * 0.72 : p.alpha * 0.9;
    ctx.fillStyle = isDark ? "#ff8fab" : "#ff5d8f";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(p.size, -p.size, p.size * 1.4, p.size * 0.5, 0, p.size * 1.2);
    ctx.bezierCurveTo(-p.size * 1.4, p.size * 0.5, -p.size, -p.size, 0, 0);
    ctx.fill();
    ctx.restore();
};

const drawEmber = (p, isDark) => {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    const color = isDark
        ? (Math.random() > 0.35 ? "#ff6b00" : "#ffbe0b")
        : "#e63946";
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = isDark ? 12 : 6;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
};

const animateCanvas = (time) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = htmlEl.getAttribute("data-theme") === "dark";

    for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (p.type === "sakura") {
            p.x += p.vx + Math.sin(time * 0.001 + p.swayOffset) * 0.55;
            p.y += p.vy;
            p.angle += p.spin;
            drawPetal(p, isDark);

            if (p.y > canvas.height + 24 || p.x < -30 || p.x > canvas.width + 30) {
                particles[i] = createParticle(false);
            }
        } else {
            p.x += Math.sin(time * 0.0014 + p.swayOffset) * 0.35;
            p.y += p.vy;
            drawEmber(p, isDark);

            if (p.y < -15) {
                const next = createParticle(false);
                next.type = "ember";
                next.y = canvas.height + 16;
                particles[i] = next;
            }
        }
    }

    requestAnimationFrame(animateCanvas);
};

// Initialize Game
initParticles();
requestAnimationFrame(animateCanvas);
updateScoreboard();
updateTurnDisplay();
showSplashScreen();