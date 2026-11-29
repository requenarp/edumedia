// Banco de preguntas clasificado por dificultad (Optimizado para ingeniería y desarrollo)
const easyQuestions = [
    {
        question: "¿Qué lenguaje se utiliza principalmente para dar estilos y diseño a las páginas web?",
        options: ["HTML", "CSS", "Python", "Git"],
        correctAnswer: "CSS",
        video: "videos/pregunta_css_estilos.mp4",
        explanation: "CSS (Hojas de Estilo en Cascada) es el estándar web que define los colores, tipografías, maquetación y adaptabilidad visual en cualquier dispositivo."
    },
    {
        question: "¿Qué etiqueta de HTML se usa por estándar para incluir JS externo?",
        options: ["<script>", "<js>", "<javascript>", "<code>"],
        correctAnswer: "<script>",
        video: "videos/pregunta_etiqueta_script.mp4",
        explanation: "La etiqueta <script> permite insertar código JavaScript o enlazar archivos externos mediante el atributo 'src'."
    },
    {
        question: "¿Cuál es la extensión estándar para los archivos de hojas de estilo?",
        options: [".html", ".js", ".css", ".py"],
        correctAnswer: ".css",
        video: "videos/pregunta_extension_css.mp4",
        explanation: "Los archivos con extensión .css contienen todas las declaraciones y reglas de diseño que estilizan la estructura HTML."
    },
    {
        question: "¿Qué etiqueta HTML se utiliza para crear un enlace o hipervínculo?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correctAnswer: "<a>",
        video: "videos/pregunta_etiqueta_enlace_a.mp4",
        explanation: "La etiqueta <a> (ancla o anchor) crea hipervínculos que conectan páginas o recursos mediante el atributo 'href'."
    },
    {
        question: "¿En qué año se lanzó oficialmente el lenguaje JavaScript?",
        options: ["1991", "1995", "2000", "1985"],
        correctAnswer: "1995",
        video: "videos/pregunta_lanzamiento_javascript.mp4",
        explanation: "JavaScript fue creado por Brendan Eich en Netscape y publicado originalmente en el año 1995 para revolucionar la web."
    }
];

const mediumQuestions = [
    {
        question: "¿Cuál es el rol principal de JavaScript en una aplicación web?",
        options: ["Estructurar contenido", "Gestionar BD", "Añadir interactividad y lógica", "Configurar servidor"],
        correctAnswer: "Añadir interactividad y lógica",
        video: "videos/pregunta_rol_javascript.mp4",
        explanation: "JavaScript aporta dinamismo, validación de formularios, animaciones y lógica del lado del cliente en aplicaciones web modernas."
    },
    {
        question: "¿Qué herramienta se utilizó para levantar el servidor local de desarrollo en Python?",
        options: ["Node.js", "http.server", "Apache", "Docker"],
        correctAnswer: "http.server",
        video: "videos/pregunta_servidor_python.mp4",
        explanation: "El módulo integrado 'http.server' de Python permite desplegar de manera inmediata un servidor HTTP local para desarrollo."
    },
    {
        question: "¿Cuál es el sistema de control de versiones distribuido más popular?",
        options: ["Subversion", "Git", "Mercurial", "CVS"],
        correctAnswer: "Git",
        video: "videos/pregunta_sistema_git.mp4",
        explanation: "Git es el estándar mundial en control de versiones distribuido, permitiendo rastrear cambios y trabajar colaborativamente."
    },
    {
        question: "¿Qué comando de Git se utiliza para enviar los cambios locales al repositorio remoto?",
        options: ["git pull", "git commit", "git push", "git init"],
        correctAnswer: "git push",
        video: "videos/pregunta_git_push.mp4",
        explanation: "El comando 'git push' sube los commits registrados localmente hacia repositorios remotos como GitHub o GitLab."
    },
    {
        question: "¿Qué protocolo de enrutamiento dinámico opera bajo el estado de enlace (Link-State)?",
        options: ["RIP", "OSPF", "BGP", "PPP"],
        correctAnswer: "OSPF",
        video: "videos/pregunta_protocolo_ospf.mp4",
        explanation: "OSPF (Open Shortest Path First) utiliza el algoritmo de Dijkstra para calcular rutas óptimas basándose en el estado de los enlaces."
    }
];

const hardQuestions = [
    {
        question: "¿Qué significa la sigla CSS en el desarrollo web?",
        options: ["Hojas de Estilo de Computadora", "Hojas de Estilo en Cascada", "Sistema de Estilos Creativos", "Hojas de Estilo de Color"],
        correctAnswer: "Hojas de Estilo en Cascada",
        video: "videos/pregunta_significado_css.mp4",
        explanation: "CSS significa 'Cascading Style Sheets' (Hojas de Estilo en Cascada), llamado así por la forma jerárquica en que se aplican sus reglas."
    },
    {
        question: "¿Cuál de los siguientes gestores corresponde a una base de datos relacional?",
        options: ["MongoDB", "MySQL", "Redis", "Firebase"],
        correctAnswer: "MySQL",
        video: "videos/pregunta_bd_mysql.mp4",
        explanation: "MySQL organiza la información en tablas con filas y columnas interconectadas mediante claves primarias y foráneas (SQL)."
    },
    {
        question: "¿Qué protocolo de la capa de transporte garantiza una entrega orientada a conexión y confiable?",
        options: ["UDP", "TCP", "IP", "ICMP"],
        correctAnswer: "TCP",
        video: "videos/pregunta_protocolo_tcp.mp4",
        explanation: "TCP (Transmission Control Protocol) asegura que todos los paquetes de datos lleguen completos, en orden y sin errores."
    },
    {
        question: "¿Qué estructura de datos almacena elementos en formato clave-valor eficiente?",
        options: ["Array lineal", "Tabla Hash / Diccionario", "Cola FIFO", "Pila LIFO"],
        correctAnswer: "Tabla Hash / Diccionario",
        video: "videos/pregunta_tabla_hash.mp4",
        explanation: "Las tablas hash o diccionarios permiten búsquedas e inserciones casi instantáneas O(1) mediante funciones de dispersión."
    },
    {
        question: "¿Qué operador en JavaScript realiza una comparación estricta tanto de valor como de tipo?",
        options: ["==", "=", "===", "!=="],
        correctAnswer: "===",
        video: "videos/pregunta_operador_estricto.mp4",
        explanation: "El operador de triple igualdad '===' compara estrictamente el contenido y el tipo de dato, evitando conversiones implícitas."
    }
];

let questions = [];
let currentQuestion = 0;
let score = 0;
let currentPlayer = "";

// Estado de comodines
let used5050 = false;
let usedCall = false;
let usedAudience = false;
let callTimer = null;

// Variables del temporizador y radio del SVG (r = 38 -> Circunferencia 2 * PI * 38 = 238.76)
let questionTimer = null;
let timeLeftPerQuestion = 10;
const circumference = 2 * Math.PI * 38;

// ==========================================
// SISTEMA DE AUDIO (WEB AUDIO API NATIVA)
// ==========================================
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playTickSound() {
    initAudio();
    if (!audioCtx) return;
    try {
        let osc = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) { console.error(e); }
}

function playCorrectSound() {
    initAudio();
    if (!audioCtx) return;
    try {
        [440, 554.37, 659.25].forEach((freq, index) => {
            let osc = audioCtx.createOscillator();
            let gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.1);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime + index * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + index * 0.1 + 0.3);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(audioCtx.currentTime + index * 0.1);
            osc.stop(audioCtx.currentTime + index * 0.1 + 0.3);
        });
    } catch (e) { console.error(e); }
}

function playIncorrectSound() {
    initAudio();
    if (!audioCtx) return;
    try {
        let osc = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
    } catch (e) { console.error(e); }
}

// Elementos DOM
const registerScreen = document.getElementById("register-screen");
const gameScreen = document.getElementById("game-screen");
const recordsScreen = document.getElementById("records-screen");
const playerForm = document.getElementById("player-form");
const playerNameInput = document.getElementById("player-name");
const playerLastnameInput = document.getElementById("player-lastname");
const welcomeUser = document.getElementById("welcome-user");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackMsg = document.getElementById("feedback-msg");
const levelIndicator = document.getElementById("level-indicator");
const totalQuestionsEl = document.getElementById("total-questions");

const btn5050 = document.getElementById("btn-5050");
const btnCall = document.getElementById("btn-call");
const btnAudience = document.getElementById("btn-audience");

const callModal = document.getElementById("call-modal");
const timerText = document.getElementById("timer-text");
const friendAdvice = document.getElementById("friend-advice");

const audienceModal = document.getElementById("audience-modal");
const audienceResults = document.getElementById("audience-results");

const finalTitle = document.getElementById("final-title");
const finalScoreText = document.getElementById("final-score-text");
const recordsList = document.getElementById("records-list");

const videoModal = document.getElementById("video-modal");
const feedbackVideo = document.getElementById("feedback-video");
const btnNextQuestion = document.getElementById("btn-next-question");

// Manejo del formulario de inicio: Progresión de dificultad
playerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = playerNameInput.value.trim();
    const lastname = playerLastnameInput.value.trim();

    if (name && lastname) {
        currentPlayer = `${name} ${lastname}`;
        welcomeUser.textContent = `Jugador: ${currentPlayer}`;

        const shuffledEasy = [...easyQuestions].sort(() => Math.random() - 0.5);
        const shuffledMedium = [...mediumQuestions].sort(() => Math.random() - 0.5);
        const shuffledHard = [...hardQuestions].sort(() => Math.random() - 0.5);

        questions = [...shuffledEasy, ...shuffledMedium, ...shuffledHard];
        totalQuestionsEl.textContent = questions.length;

        registerScreen.style.display = "none";
        gameScreen.style.display = "flex";
        loadQuestion();
    }
});

function loadQuestion() {
    feedbackMsg.textContent = "";
    if (callModal) callModal.style.display = "none";
    if (audienceModal) audienceModal.style.display = "none";
    if (videoModal) videoModal.style.display = "none";
    if (feedbackVideo) {
        feedbackVideo.pause();
        feedbackVideo.currentTime = 0;
    }
    clearInterval(callTimer);
    clearInterval(questionTimer);

    if (levelIndicator) {
        levelIndicator.textContent = currentQuestion + 1;
    }

    const q = questions[currentQuestion];
    questionText.textContent = q.question;
    optionsContainer.innerHTML = "";

    // Sincronizar índice dinámico de la respuesta correcta según su texto
    const correctIndex = q.options.indexOf(q.correctAnswer);
    q.answer = correctIndex !== -1 ? correctIndex : 0;

    q.options.forEach((optionText, index) => {
        const btn = document.createElement("button");
        const letter = String.fromCharCode(65 + index); // A, B, C, D

        btn.classList.add("option-btn");
        btn.dataset.index = index;

        const prefixSpan = document.createElement("span");
        prefixSpan.className = "option-prefix";
        prefixSpan.textContent = `${letter}: `;

        btn.appendChild(prefixSpan);
        btn.appendChild(document.createTextNode(optionText));

        btn.style.visibility = "visible";
        btn.disabled = false;

        btn.addEventListener("click", () => selectOption(index, q.answer));
        optionsContainer.appendChild(btn);
    });

    updateLifelineButtons();

    // INICIAR RELOJ Y ANIMACIÓN CIRCULAR DE 30 A 0
    timeLeftPerQuestion = 30;
    const timerNumberEl = document.getElementById("timer-number");
    const ringCircle = document.getElementById("progress-ring-circle");

    if (ringCircle) {
        ringCircle.style.strokeDasharray = circumference;
        ringCircle.style.strokeDashoffset = 0;
        ringCircle.style.stroke = "#ffcc00";
    }
    if (timerNumberEl) {
        timerNumberEl.textContent = timeLeftPerQuestion;
        timerNumberEl.style.color = "#ffcc00";
    }

    questionTimer = setInterval(() => {
        timeLeftPerQuestion--;

        if (timerNumberEl) {
            timerNumberEl.textContent = timeLeftPerQuestion;
        }

        if (ringCircle) {
            const offset = circumference - (timeLeftPerQuestion / 10) * circumference;
            ringCircle.style.strokeDashoffset = offset;

            // Cambiar a rojo en los últimos 3 segundos (3, 2, 1, 0)
            if (timeLeftPerQuestion <= 3) {
                ringCircle.style.stroke = "#e74c3c";
                if (timerNumberEl) timerNumberEl.style.color = "#e74c3c";
            }
        }

        if (timeLeftPerQuestion > 0) {
            playTickSound();
        } else {
            clearInterval(questionTimer);
            playIncorrectSound();
            if (ringCircle) ringCircle.style.stroke = "#e74c3c";
            if (timerNumberEl) timerNumberEl.style.color = "#e74c3c";
            handleTimeout(q.answer);
        }
    }, 1000);
}

function updateLifelineButtons() {
    if (btn5050) btn5050.disabled = used5050;
    if (btnCall) btnCall.disabled = usedCall;
    if (btnAudience) btnAudience.disabled = usedAudience;
}

// COMODÍN 1: 50/50
if (btn5050) {
    btn5050.addEventListener("click", () => {
        if (used5050) return;
        used5050 = true;
        btn5050.disabled = true;

        const q = questions[currentQuestion];
        const buttons = Array.from(optionsContainer.querySelectorAll("button"));
        let hiddenCount = 0;

        buttons.sort(() => Math.random() - 0.5).forEach(btn => {
            const idx = parseInt(btn.dataset.index);
            if (idx !== q.answer && hiddenCount < 2) {
                btn.style.visibility = "hidden";
                hiddenCount++;
            }
        });
    });
}

// COMODÍN 2: LLAMAR A UN AMIGO
if (btnCall) {
    btnCall.addEventListener("click", () => {
        if (usedCall) return;
        usedCall = true;
        btnCall.disabled = true;

        callModal.style.display = "block";
        const q = questions[currentQuestion];
        const friendChoice = q.options[q.answer];
        const letter = String.fromCharCode(65 + q.answer);

        friendAdvice.textContent = `"¡Hola! Analizando esta pregunta, creo que la respuesta correcta es la ${letter}: ${friendChoice}."`;

        let timeLeft = 60;
        timerText.textContent = `Tiempo restante: ${timeLeft}s`;

        callTimer = setInterval(() => {
            timeLeft--;
            timerText.textContent = `Tiempo restante: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(callTimer);
                timerText.textContent = "¡Tiempo agotado!";
            }
        }, 1000);
    });
}

// COMODÍN 3: AUDIENCIA VIRTUAL
if (btnAudience) {
    btnAudience.addEventListener("click", () => {
        if (usedAudience) return;
        usedAudience = true;
        btnAudience.disabled = true;

        audienceModal.style.display = "block";
        const q = questions[currentQuestion];

        let percentages = [0, 0, 0, 0];
        let basePct = currentQuestion >= 10 ? 40 : 55;
        let correctPct = Math.floor(Math.random() * 20) + basePct;
        percentages[q.answer] = correctPct;

        let remaining = 100 - correctPct;
        for (let i = 0; i < 4; i++) {
            if (i !== q.answer) {
                if (i === 3 || (i === 2 && q.answer === 3)) {
                    percentages[i] = remaining;
                } else {
                    let val = Math.floor(Math.random() * remaining);
                    percentages[i] = val;
                    remaining -= val;
                }
            }
        }

        audienceResults.innerHTML = "";
        q.options.forEach((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const pct = percentages[idx];
            audienceResults.innerHTML += `
                <div style="margin-bottom: 6px; text-align: left;">
                    <span style="font-size: 0.9rem;">Opción ${letter}: <strong>${pct}%</strong></span>
                    <div class="audience-bar-bg">
                        <div class="audience-bar-fill" style="width: ${pct}%;"></div>
                    </div>
                </div>
            `;
        });
    });
}

// TIEMPO AGOTADO POR LA PREGUNTA
function handleTimeout(correctIndex) {
    const buttons = optionsContainer.querySelectorAll("button");
    buttons.forEach(btn => {
        btn.disabled = true;
        if (parseInt(btn.dataset.index) === correctIndex) {
            btn.classList.add("correct");
        }
    });

    feedbackMsg.textContent = "⏱️ ¡Tiempo agotado! Juego terminado. ❌";
    feedbackMsg.style.color = "#e74c3c";

    setTimeout(() => {
        showResults(false);
    }, 2500);
}

// AVANZAR AL SIGUIENTE NIVEL TRAS EL VIDEO O RESPUESTA
function advanceNextLevel(wonLastQuestion) {
    if (feedbackVideo) {
        feedbackVideo.pause();
        feedbackVideo.currentTime = 0;
        feedbackVideo.src = "";
    }
    if (videoModal) {
        videoModal.style.display = "none";
    }

    if (wonLastQuestion && currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults(wonLastQuestion);
    }
}

// Botón de continuar manualmente tras ver el video
if (btnNextQuestion) {
    btnNextQuestion.addEventListener("click", () => {
        advanceNextLevel(true);
    });
}

// VALIDACIÓN DE RESPUESTAS
function selectOption(selectedIndex, correctIndex) {
    clearInterval(callTimer);
    clearInterval(questionTimer);

    const buttons = optionsContainer.querySelectorAll("button");
    buttons.forEach(btn => btn.disabled = true);

    if (btn5050) btn5050.disabled = true;
    if (btnCall) btnCall.disabled = true;
    if (btnAudience) btnAudience.disabled = true;

    if (selectedIndex === correctIndex) {
        playCorrectSound();
        buttons.forEach(btn => {
            if (parseInt(btn.dataset.index) === correctIndex) {
                btn.classList.add("correct");
            }
        });
        feedbackMsg.textContent = "¡Respuesta Correcta! 🎉";
        feedbackMsg.style.color = "#2ecc71";
        score++;

        const q = questions[currentQuestion];
        if (q && q.video && videoModal && feedbackVideo) {
            const letter = String.fromCharCode(65 + correctIndex);
            const modalQText = document.getElementById("modal-question-text");
            const modalAnsText = document.getElementById("modal-answer-text");
            const modalExpText = document.getElementById("modal-explanation-text");

            if (modalQText) modalQText.textContent = q.question;
            if (modalAnsText) modalAnsText.textContent = `Opción ${letter}: ${q.correctAnswer}`;
            if (modalExpText) modalExpText.textContent = q.explanation || "";

            // Mostrar modal de video tras 700ms para apreciar el acierto
            setTimeout(() => {
                feedbackVideo.src = q.video;
                videoModal.style.display = "block";
                feedbackVideo.play().catch((err) => {
                    console.log("Reproducción automática no permitida o video aún no cargado:", err);
                });
            }, 700);
        } else {
            // Si no hay video asignado, avanza tras 2 segundos
            setTimeout(() => {
                advanceNextLevel(true);
            }, 2000);
        }
    } else {
        playIncorrectSound();
        buttons.forEach(btn => {
            const idx = parseInt(btn.dataset.index);
            if (idx === selectedIndex) btn.classList.add("incorrect");
            if (idx === correctIndex) btn.classList.add("correct");
        });
        feedbackMsg.textContent = "¡Respuesta Incorrecta! Juego terminado. ❌";
        feedbackMsg.style.color = "#e74c3c";

        setTimeout(() => {
            showResults(false);
        }, 2500);
    }
}

// GUARDAR Y MOSTRAR RÉCORDS
function showResults(won) {
    clearInterval(callTimer);
    clearInterval(questionTimer);
    gameScreen.style.display = "none";
    recordsScreen.style.display = "block";

    const isWinner = won && currentQuestion === questions.length - 1;
    finalTitle.textContent = isWinner ? "🏆 ¡Felicidades, ganaste el Millón! 🏆" : "¡Juego Finalizado!";
    finalScoreText.textContent = `${currentPlayer}, acertaste ${score} de ${questions.length} preguntas.`;

    let records = JSON.parse(localStorage.getItem("millonario_records")) || [];
    records.push({ name: currentPlayer, score: score, date: new Date().toLocaleDateString() });

    records.sort((a, b) => b.score - a.score);
    localStorage.setItem("millonario_records", JSON.stringify(records));

    recordsList.innerHTML = "";
    records.slice(0, 5).forEach((rec, index) => {
        recordsList.innerHTML += `
            <div class="record-item">
                <span>#${index + 1} <strong>${rec.name}</strong></span>
                <span>Aciertos: <strong>${rec.score}</strong></span>
            </div>
        `;
    });
}