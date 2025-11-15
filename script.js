// Three.js Scene Setup
let scene, camera, renderer, stars = [], planets = [];
let currentSlide = 1;
const totalSlides = 16;

// Initialize Three.js
function initThreeJS() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    // Create starfield
    createStarfield();
    
    // Create planets
    createPlanets();

    // Animation loop
    animate();
}

function createStarfield() {
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.7,
        transparent: true
    });

    const starVertices = [];
    for (let i = 0; i < 10000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starVertices.push(x, y, z);
    }

    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);
    stars.push(starField);
}

function createPlanets() {
    // Create multiple planets with different colors
    const planetData = [
        { radius: 0.5, color: 0x3b82f6, x: -8, y: 3, z: -10 },
        { radius: 0.8, color: 0x8b5cf6, x: 10, y: -4, z: -15 },
        { radius: 0.6, color: 0x10b981, x: -12, y: -5, z: -20 },
        { radius: 0.4, color: 0xf59e0b, x: 15, y: 6, z: -12 }
    ];

    planetData.forEach(data => {
        const geometry = new THREE.SphereGeometry(data.radius, 32, 32);
        const material = new THREE.MeshBasicMaterial({ 
            color: data.color,
            transparent: true,
            opacity: 0.7
        });
        const planet = new THREE.Mesh(geometry, material);
        planet.position.set(data.x, data.y, data.z);
        scene.add(planet);
        planets.push(planet);
    });
}

function animate() {
    requestAnimationFrame(animate);

    // Rotate stars
    stars.forEach(star => {
        star.rotation.y += 0.0002;
        star.rotation.x += 0.0001;
    });

    // Rotate planets
    planets.forEach((planet, index) => {
        planet.rotation.y += 0.005 * (index + 1);
        planet.position.y += Math.sin(Date.now() * 0.001 + index) * 0.002;
    });

    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Slide Navigation
function showSlide(slideNumber) {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => slide.classList.remove('active'));
    
    const targetSlide = document.getElementById(`slide${slideNumber}`);
    if (targetSlide) {
        targetSlide.classList.add('active');
    }
    
    currentSlide = slideNumber;
    updateSlideCounter();
    updateNavigationButtons();
    
    // Trigger slide-specific animations
    handleSlideSpecificLogic(slideNumber);
}

function updateSlideCounter() {
    document.getElementById('slideCounter').textContent = `${currentSlide} / ${totalSlides}`;
}

function updateNavigationButtons() {
    document.getElementById('prevBtn').disabled = currentSlide === 1;
    document.getElementById('nextBtn').disabled = currentSlide === totalSlides;
}

function handleSlideSpecificLogic(slideNumber) {
    if (slideNumber === 2) {
        animateRiddleText();
    } else if (slideNumber === 13) {
        initQuiz();
    } else if (slideNumber === 14) {
        // Spy game is initialized on reset button click
    }
}

// Navigation button handlers
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentSlide > 1) {
        showSlide(currentSlide - 1);
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    if (currentSlide < totalSlides) {
        showSlide(currentSlide + 1);
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && currentSlide > 1) {
        showSlide(currentSlide - 1);
    } else if (e.key === 'ArrowRight' && currentSlide < totalSlides) {
        showSlide(currentSlide + 1);
    }
});

// Riddle Animation
function animateRiddleText() {
    const riddleText = "I can make things change without lifting a finger, speed up reactions or spark a war. I'm not alive, but I cause action—what am I?";
    const riddleElement = document.getElementById('riddleText');
    riddleElement.textContent = '';
    
    let index = 0;
    const interval = setInterval(() => {
        if (index < riddleText.length) {
            riddleElement.textContent += riddleText[index];
            index++;
        } else {
            clearInterval(interval);
        }
    }, 50);
}

// Reveal riddle answer
document.getElementById('revealBtn').addEventListener('click', () => {
    document.getElementById('riddleAnswer').style.display = 'block';
    document.getElementById('revealBtn').style.display = 'none';
});

// Quiz Logic
const quizQuestions = [
    {
        question: "What is a synonym for 'arbitrary'?",
        options: ["Rational", "Capricious", "Equitable", "Objective"],
        correct: 1
    },
    {
        question: "In the sentence 'Enzymes are catalysts that aid in digestion,' what does 'catalyst' mean?",
        options: ["A blocker", "An agent of change", "A synonym for food", "A type of enzyme"],
        correct: 1
    },
    {
        question: "What is an antonym of 'facilitate'?",
        options: ["Ease", "Hamper", "Simplify", "Assist"],
        correct: 1
    },
    {
        question: "What does 'incorrigible' describe?",
        options: ["Easily corrected", "Beyond control", "Peaceful", "Helpful"],
        correct: 1
    },
    {
        question: "Which is an example of 'militant'?",
        options: ["A passive protester", "An aggressive activist", "A quiet leader", "A peaceful negotiator"],
        correct: 1
    },
    {
        question: "'Paramount' means:",
        options: ["Secondary", "Chief in importance", "Subordinate", "Unimportant"],
        correct: 1
    },
    {
        question: "To 'rebut' is to:",
        options: ["Confirm", "Contradict", "Ignore", "Accept"],
        correct: 1
    },
    {
        question: "A 'reprimand' is:",
        options: ["A reward", "A scolding", "A compliment", "A promotion"],
        correct: 1
    },
    {
        question: "'Servitude' is similar to:",
        options: ["Liberty", "Bondage", "Freedom", "Independence"],
        correct: 1
    },
    {
        question: "What is the opposite of 'slapdash'?",
        options: ["Hasty", "Painstaking", "Careless", "Quick"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOption = null;
    document.getElementById('quizResults').style.display = 'none';
    document.getElementById('questionBox').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        showQuizResults();
        return;
    }

    const question = quizQuestions[currentQuestion];
    document.getElementById('questionText').textContent = `Question ${currentQuestion + 1}: ${question.question}`;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });
    
    selectedOption = null;
    document.getElementById('submitAnswer').disabled = true;
}

function selectOption(index, button) {
    // Remove previous selection
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    button.classList.add('selected');
    selectedOption = index;
    document.getElementById('submitAnswer').disabled = false;
}

document.getElementById('submitAnswer').addEventListener('click', () => {
    if (selectedOption === null) return;
    
    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');
    
    if (selectedOption === question.correct) {
        buttons[selectedOption].classList.add('correct');
        score++;
    } else {
        buttons[selectedOption].classList.add('incorrect');
        buttons[question.correct].classList.add('correct');
    }
    
    document.getElementById('submitAnswer').disabled = true;
    
    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 2000);
});

function showQuizResults() {
    document.getElementById('questionBox').style.display = 'none';
    document.getElementById('quizResults').style.display = 'block';
    document.getElementById('finalScore').textContent = `${score} / ${quizQuestions.length}`;
}

document.getElementById('restartQuiz').addEventListener('click', () => {
    initQuiz();
});

// Spy Game Logic
const vocabWords = ['Arbitrary', 'Catalyst', 'Facilitate', 'Incorrigible', 'Militant', 'Paramount', 'Rebut', 'Reprimand', 'Servitude', 'Slapdash'];
let spyIndex = -1;
let gameTimer = null;
let timeRemaining = 240; // 4 minutes in seconds

function initSpyGame() {
    // Reset timer
    timeRemaining = 240;
    updateTimerDisplay();
    
    // Clear previous timer
    if (gameTimer) {
        clearInterval(gameTimer);
    }
    
    // Randomly select spy
    spyIndex = Math.floor(Math.random() * 14);
    
    // Randomly select a word for innocents
    const innocentWord = vocabWords[Math.floor(Math.random() * vocabWords.length)];
    
    // Create grid
    const grid = document.getElementById('spyGrid');
    grid.innerHTML = '';
    
    for (let i = 0; i < 14; i++) {
        const box = document.createElement('div');
        box.className = 'spy-box';
        box.innerHTML = `<div class="player-number">Player ${i + 1}</div><div class="player-role">Click to reveal</div>`;
        box.dataset.index = i;
        box.dataset.revealed = 'false';
        
        box.addEventListener('click', () => {
            if (box.dataset.revealed === 'false') {
                const roleDiv = box.querySelector('.player-role');
                if (i === spyIndex) {
                    roleDiv.textContent = 'You are the Spy!';
                    box.classList.add('spy-revealed');
                } else {
                    roleDiv.textContent = `Your word is: ${innocentWord}`;
                    box.classList.add('innocent-revealed');
                }
                box.dataset.revealed = 'true';
                box.classList.add('revealed');
            }
        });
        
        grid.appendChild(box);
    }
    
    // Hide voting section
    document.getElementById('votingSection').style.display = 'none';
    
    // Start timer
    gameTimer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(gameTimer);
            alert('Time is up! Start voting now.');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timerDisplay').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

document.getElementById('resetSpyGame').addEventListener('click', () => {
    initSpyGame();
});

document.getElementById('startVoting').addEventListener('click', () => {
    if (gameTimer) {
        clearInterval(gameTimer);
    }
    
    const votingSection = document.getElementById('votingSection');
    votingSection.style.display = 'block';
    
    const votingOptions = document.getElementById('votingOptions');
    votingOptions.innerHTML = '';
    
    for (let i = 0; i < 14; i++) {
        const voteOption = document.createElement('div');
        voteOption.className = 'vote-option';
        voteOption.innerHTML = `
            <label>Player ${i + 1}</label>
            <input type="range" min="0" max="100" value="0" id="vote${i}" class="vote-slider">
            <div class="vote-percentage" id="percent${i}">0%</div>
        `;
        votingOptions.appendChild(voteOption);
        
        document.getElementById(`vote${i}`).addEventListener('input', (e) => {
            document.getElementById(`percent${i}`).textContent = `${e.target.value}%`;
        });
    }
});

document.getElementById('revealSpy').addEventListener('click', () => {
    // Find player with highest vote
    let maxVote = 0;
    let suspectedPlayer = 0;
    
    for (let i = 0; i < 14; i++) {
        const vote = parseInt(document.getElementById(`vote${i}`).value);
        if (vote > maxVote) {
            maxVote = vote;
            suspectedPlayer = i;
        }
    }
    
    // Navigate to reveal slide
    showSlide(15);
    
    // Update reveal text
    const revealText = document.getElementById('revealText');
    if (suspectedPlayer === spyIndex) {
        revealText.innerHTML = `
            <h2 style="color: #10b981;">Congratulations!</h2>
            <p>The Spy was <strong>Player ${spyIndex + 1}</strong>!</p>
            <p>The Innocents win! You successfully identified the spy.</p>
        `;
    } else {
        revealText.innerHTML = `
            <h2 style="color: #ef4444;">The Spy Escapes!</h2>
            <p>You suspected <strong>Player ${suspectedPlayer + 1}</strong>, but the Spy was actually <strong>Player ${spyIndex + 1}</strong>!</p>
            <p>The Spy escapes into the void!</p>
        `;
    }
});

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    showSlide(1);
});
