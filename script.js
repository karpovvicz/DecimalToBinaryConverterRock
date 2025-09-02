// 🎸 ROCKSTAR BINARY CONVERTER 🎸
// The most EPIC decimal to binary converter ever created!

const numberInput = document.getElementById("number-input");
const convertBtn = document.getElementById("convert-btn");
const result = document.getElementById("result");
const animationContainer = document.getElementById("animation-container");
const rockQuote = document.getElementById("rock-quote");
const moshPitBtn = document.getElementById("mosh-pit-btn");
const particlesContainer = document.getElementById("particles");

// Audio elements
const guitarRiff = document.getElementById("guitar-riff");
const powerChord = document.getElementById("power-chord");
const drumRoll = document.getElementById("drum-roll");
const victorySolo = document.getElementById("victory-solo");

// Rock quotes for that extra EPICNESS
const rockQuotes = [
    "🎸 ROCK ON! 🎸",
    "🔥 UNLEASH THE BINARY! 🔥",
    "⚡ CONVERT LIKE A ROCKSTAR! ⚡",
    "🤘 MOSH PIT OF NUMBERS! 🤘",
    "🎵 BINARY SOLO! 🎵",
    "💥 EXPLOSIVE CONVERSION! 💥",
    "🌟 STAGE LIGHTS ON! 🌟",
    "🎪 WELCOME TO THE SHOW! 🎪",
    "🔥 FEEL THE BURN! 🔥",
    "⚡ ELECTRIC BINARY! ⚡"
];

// Button text variations
const buttonTexts = [
    "🔥 UNLEASH THE BINARY! 🔥",
    "⚡ CONVERT LIKE A ROCKSTAR! ⚡",
    "🤘 MOSH PIT MODE! 🤘",
    "🎸 GUITAR SOLO TIME! 🎸",
    "💥 EXPLOSIVE CONVERSION! 💥",
    "🌟 STAGE LIGHTS ON! 🌟",
    "🎪 WELCOME TO THE SHOW! 🎪",
    "🔥 FEEL THE BURN! 🔥",
    "⚡ ELECTRIC BINARY! ⚡",
    "🎵 BINARY SOLO! 🎵"
];

let moshPitMode = false;
let isConverting = false;

// Initialize the EPICNESS
function initializeRockstar() {
    displayRandomQuote();
    createParticles();
    setInterval(displayRandomQuote, 8000);
    setInterval(createParticles, 2000);
}

// Display random rock quotes
function displayRandomQuote() {
    if (!isConverting) {
        const quote = rockQuotes[Math.floor(Math.random() * rockQuotes.length)];
        rockQuote.textContent = quote;
        rockQuote.style.animation = 'none';
        rockQuote.offsetHeight; // Trigger reflow
        rockQuote.style.animation = 'glow 3s ease-in-out infinite alternate';
    }
}

// Create floating particles
function createParticles() {
    for (let i = 0; i < 3; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.backgroundColor = [
            'var(--neon-blue)',
            'var(--hot-pink)',
            'var(--acid-green)',
            'var(--electric-purple)'
        ][Math.floor(Math.random() * 4)];
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 3000);
    }
}

// Create explosion effect
function createExplosion(x, y) {
    for (let i = 0; i < 10; i++) {
        const explosion = document.createElement('div');
        explosion.className = 'explosion';
        explosion.style.left = x + 'px';
        explosion.style.top = y + 'px';
        explosion.style.transform = `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px)`;
        explosion.style.animationDelay = Math.random() * 0.5 + 's';
        
        document.body.appendChild(explosion);
        
        setTimeout(() => {
            if (explosion.parentNode) {
                explosion.parentNode.removeChild(explosion);
            }
        }, 1000);
    }
}

// Screen shake effect
function screenShake() {
    document.body.classList.add('screen-shake');
    setTimeout(() => {
        document.body.classList.remove('screen-shake');
    }, 500);
}

// Play audio with fallback
function playAudio(audioElement) {
    try {
        audioElement.currentTime = 0;
        audioElement.play().catch(() => {
            // Fallback for browsers that block autoplay
            console.log('Audio blocked by browser');
        });
    } catch (error) {
        console.log('Audio playback error:', error);
    }
}

// Change button text randomly
function changeButtonText() {
    const btnText = convertBtn.querySelector('.btn-text');
    const newText = buttonTexts[Math.floor(Math.random() * buttonTexts.length)];
    btnText.textContent = newText;
}

// The EPIC decimal to binary conversion
const decimalToBinary = (input) => {
    if (input === 0 || input === 1) return String(input);
    return decimalToBinary(Math.floor(input / 2)) + (input % 2);
};

// Create animation data with ROCKSTAR timing
const createAnimationData = (input) => {
    let steps = [];
    let num = input;
    let delay = moshPitMode ? 1000 : 2000; // Faster in mosh pit mode

    while (num > 1) {
        steps.push({
            inputVal: num,
            addElDelay: delay,
            msg: `decimalToBinary(${num}) returns "${Math.floor(num / 2)}" + ${num % 2}.`,
            showMsgDelay: delay + (moshPitMode ? 1500 : 3000),
            removeElDelay: delay + (moshPitMode ? 3000 : 6000)
        });
        num = Math.floor(num / 2);
        delay += moshPitMode ? 1000 : 2000;
    }

    steps.push({
        inputVal: num,
        addElDelay: delay,
        msg: `decimalToBinary(${num}) returns '1' (base case).`,
        showMsgDelay: delay + (moshPitMode ? 1500 : 3000),
        removeElDelay: delay + (moshPitMode ? 3000 : 6000)
    });

    return steps.reverse();
};

// Show EPIC animation with rock and roll effects
const showAnimation = (input) => {
    isConverting = true;
    result.innerHTML = '<span class="binary-digit">🎵</span> CALL STACK ANIMATION <span class="binary-digit">🎵</span>';
    animationContainer.innerHTML = "";
    
    // Play drum roll
    playAudio(drumRoll);
    
    // Screen shake
    screenShake();

    const animationData = createAnimationData(input);
    let binaryResult = decimalToBinary(input);

    animationData.forEach((obj, index) => {
        setTimeout(() => {
            // Create animation frame with headbanging effect
            const frame = document.createElement('p');
            frame.id = obj.inputVal;
            frame.className = 'animation-frame';
            frame.innerHTML = `decimalToBinary(${obj.inputVal})`;
            
            // Add explosion effect
            const rect = frame.getBoundingClientRect();
            createExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2);
            
            // Play power chord
            playAudio(powerChord);
            
            animationContainer.appendChild(frame);
            
            // Add headbanging animation
            frame.style.animation = 'headbang 0.5s ease-in-out';
            
        }, obj.addElDelay);

        setTimeout(() => {
            const frame = document.getElementById(obj.inputVal);
            if (frame) {
                frame.textContent = obj.msg;
                frame.style.borderColor = 'var(--acid-green)';
                frame.style.boxShadow = '0 0 25px var(--acid-green)';
            }
        }, obj.showMsgDelay);

        setTimeout(() => {
            const frame = document.getElementById(obj.inputVal);
            if (frame) {
                frame.style.animation = 'headbang 0.3s ease-in-out';
                setTimeout(() => {
                    if (frame.parentNode) {
                        frame.parentNode.removeChild(frame);
                    }
                }, 300);
            }
        }, obj.removeElDelay);
    });

    // Show final result with EPIC effects
    setTimeout(() => {
        // Play victory solo
        playAudio(victorySolo);
        
        // Create explosion at result area
        const resultRect = result.getBoundingClientRect();
        createExplosion(resultRect.left + resultRect.width / 2, resultRect.top + resultRect.height / 2);
        
        // Display binary result with animated digits
        displayBinaryResult(binaryResult);
        
        // Screen shake
        screenShake();
        
        // Change button text
        changeButtonText();
        
        isConverting = false;
        
        // Display celebration message
        rockQuote.textContent = "🎸 ROCK ON! CONVERSION COMPLETE! 🎸";
        rockQuote.style.animation = 'none';
        rockQuote.offsetHeight;
        rockQuote.style.animation = 'glow 3s ease-in-out infinite alternate';
        
    }, animationData.length * (moshPitMode ? 1000 : 2000) + 3000);
};

// Display binary result with animated digits
function displayBinaryResult(binaryString) {
    result.innerHTML = '';
    
    binaryString.split('').forEach((digit, index) => {
        const digitSpan = document.createElement('span');
        digitSpan.className = 'binary-digit';
        digitSpan.textContent = digit;
        digitSpan.style.animationDelay = index * 0.1 + 's';
        result.appendChild(digitSpan);
    });
}

// Check user input with EPIC validation
const checkUserInput = () => {
    if (isConverting) return; // Prevent multiple conversions
    
    let inputInt = Math.floor(Number(numberInput.value));

    if (isNaN(inputInt) || inputInt < 0) {
        // EPIC error message
        rockQuote.textContent = "🤘 ENTER A VALID NUMBER, ROCKSTAR! 🤘";
        rockQuote.style.color = 'var(--hot-pink)';
        rockQuote.style.animation = 'shake 0.5s ease-in-out';
        
        setTimeout(() => {
            rockQuote.style.color = 'var(--amp-orange)';
            rockQuote.style.animation = 'glow 3s ease-in-out infinite alternate';
        }, 2000);
        
        return;
    }

    if (inputInt > 0) {
        showAnimation(inputInt);
    } else {
        result.innerHTML = '<span class="binary-digit">0</span>';
        rockQuote.textContent = "🎸 ZERO IS STILL ROCK! 🎸";
    }

    numberInput.value = "";
};

// Mosh pit mode toggle
function toggleMoshPitMode() {
    moshPitMode = !moshPitMode;
    
    if (moshPitMode) {
        document.body.classList.add('mosh-pit-mode');
        moshPitBtn.classList.add('active');
        moshPitBtn.querySelector('.mosh-text').textContent = "🤘 MOSH PIT MODE ACTIVE! 🤘";
        rockQuote.textContent = "💥 MOSH PIT MODE ENGAGED! 💥";
    } else {
        document.body.classList.remove('mosh-pit-mode');
        moshPitBtn.classList.remove('active');
        moshPitBtn.querySelector('.mosh-text').textContent = "🤘 MOSH PIT MODE 🤘";
        rockQuote.textContent = "🎸 BACK TO NORMAL ROCK! 🎸";
    }
    
    // Screen shake for effect
    screenShake();
}

// Event listeners with EPIC effects
convertBtn.addEventListener("click", () => {
    // Play guitar riff on button click
    playAudio(guitarRiff);
    
    // Add button click effect
    convertBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        convertBtn.style.transform = 'scale(1)';
    }, 100);
    
    checkUserInput();
});

moshPitBtn.addEventListener("click", toggleMoshPitMode);

numberInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        // Play guitar riff on Enter
        playAudio(guitarRiff);
        checkUserInput();
    }
});

// Add hover effects to input
numberInput.addEventListener("mouseenter", () => {
    playAudio(guitarRiff);
});

// Initialize the EPICNESS when page loads
document.addEventListener('DOMContentLoaded', initializeRockstar);

// Add some extra EPICNESS with keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        toggleMoshPitMode();
    }
});

// Add mouse movement particle effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.1) { // 10% chance
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.backgroundColor = 'var(--guitar-gold)';
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
});
