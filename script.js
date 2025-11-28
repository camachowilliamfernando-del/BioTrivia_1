// --- 1. Base de Datos de Preguntas (20) ---
const questions = [
    {
        question: "¿Cuál es la unidad básica de la vida?",
        options: ["Tejido", "Órgano", "Célula", "Molécula"],
        answer: "Célula"
    },
    {
        question: "¿Qué orgánulo es responsable de la fotosíntesis en las plantas?",
        options: ["Mitocondria", "Núcleo", "Ribosoma", "Cloroplasto"],
        answer: "Cloroplasto"
    },
    {
        question: "¿Qué biomolécula almacena la información genética?",
        options: ["Proteína", "Lípido", "ADN", "Carbohidrato"],
        answer: "ADN"
    },
    {
        question: "¿Cuál es el proceso por el que una célula se divide en dos células hijas idénticas?",
        options: ["Meiosis", "Mitosis", "Fecundación", "Diferenciación"],
        answer: "Mitosis"
    },
    {
        question: "¿Qué gas es liberado por las plantas durante la fotosíntesis?",
        options: ["Dióxido de carbono", "Nitrógeno", "Oxígeno", "Metano"],
        answer: "Oxígeno"
    },
    {
        question: "Los animales son organismos: ",
        options: ["Autótrofos", "Quimiótrofos", "Heterótrofos", "Fotótrofos"],
        answer: "Heterótrofos"
    },
    {
        question: "¿Qué estructuras proteicas aceleran las reacciones químicas en los seres vivos?",
        options: ["Hormonas", "Lípidos", "Ácidos nucleicos", "Enzimas"],
        answer: "Enzimas"
    },
    {
        question: "¿Dónde se encuentra el pigmento hemoglobina?",
        options: ["Glóbulos Blancos", "Plaquetas", "Plasma", "Glóbulos Rojos"],
        answer: "Glóbulos Rojos"
    },
    {
        question: "El estudio de los hongos se denomina:",
        options: ["Ficología", "Briología", "Micología", "Virología"],
        answer: "Micología"
    },
    {
        question: "¿Qué tipo de célula NO tiene un núcleo definido?",
        options: ["Eucariota", "Procariota", "Neurona", "Fúngica"],
        answer: "Procariota"
    },
    {
        question: "¿Qué parte de la célula produce energía (ATP) a través de la respiración celular?",
        options: ["Vacuola", "Aparato de Golgi", "Mitocondria", "Núcleo"],
        answer: "Mitocondria"
    },
    {
        question: "¿Qué tipo de reproducción implica la unión de dos gametos?",
        options: ["Asexual", "Partenogénesis", "Gemación", "Sexual"],
        answer: "Sexual"
    },
    {
        question: "¿Qué ácido nucleico transporta información desde el ADN a los ribosomas?",
        options: ["ADN", "ARN", "Proteína", "Lípido"],
        answer: "ARN"
    },
    {
        question: "¿Cuál es el nombre del proceso por el cual las células absorben material del exterior englobándolo?",
        options: ["Exocitosis", "Endocitosis", "Ósmosis", "Difusión"],
        answer: "Endocitosis"
    },
    {
        question: "¿El sistema circulatorio transporta la sangre a través de arterias y...?",
        options: ["Bronquios", "Esófago", "Venas", "Tendones"],
        answer: "Venas"
    },
    {
        question: "¿Qué estructuras son responsables de la síntesis de proteínas?",
        options: ["Lisosomas", "Ribosomas", "Peroxisomas", "Citoesqueleto"],
        answer: "Ribosomas"
    },
    {
        question: "¿Cuál es el nombre del azúcar simple que es la principal fuente de energía para las células?",
        options: ["Fructosa", "Sacarosa", "Glucosa", "Maltosa"],
        answer: "Glucosa"
    },
    {
        question: "¿Qué científico es conocido como el 'Padre de la Genética' por sus estudios sobre guisantes?",
        options: ["Charles Darwin", "Louis Pasteur", "Gregor Mendel", "James Watson"],
        answer: "Gregor Mendel"
    },
    {
        question: "¿Cuál es el reino biológico que incluye a las bacterias?",
        options: ["Fungi", "Protista", "Monera", "Animalia"],
        answer: "Monera"
    },
    {
        question: "¿Qué capa de la Tierra contiene a todos los seres vivos?",
        options: ["Litosfera", "Atmósfera", "Hidrosfera", "Biosfera"],
        answer: "Biosfera"
    }
];

// --- 2. Variables de Estado del Juego ---
let currentQuestionIndex = 0;
let score = 0;

// --- 3. Referencias del DOM ---
const startScreen = document.getElementById('start-screen');
const startButton = document.getElementById('start-button');
const gameContainer = document.getElementById('game-container');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const scoreDisplay = document.getElementById('score');
const questionCountDisplay = document.getElementById('question-count');
const resultsModal = document.getElementById('results-modal');
const finalScoreDisplay = resultsModal.querySelector('.final-score');
const incorrectQuestionsList = document.getElementById('incorrect-questions');
const restartButton = document.getElementById('restart-button');

// --- 4. Función de Barajado (Shuffle) ---
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// --- 5. Funciones del Juego ---

/** Inicia el juego. Oculta la pantalla de inicio y muestra el contenedor del juego. */
function startGame() {
    startScreen.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    updateScoreDisplay();
    loadQuestion();
}

/** Carga y muestra la pregunta actual y sus opciones barajadas. */
function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    const currentQ = questions[currentQuestionIndex];
    questionText.textContent = currentQ.question;
    optionsContainer.innerHTML = '';
    nextButton.classList.add('hidden');

    questionCountDisplay.textContent = `Pregunta: ${currentQuestionIndex + 1}/${questions.length}`;

    const shuffledOptions = shuffleArray([...currentQ.options]);

    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => checkAnswer(button, option, currentQ.answer));
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedButton, selectedAnswer, correctAnswer) {
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.add('disabled');
    });

    selectedButton.classList.add('selected');

    if (selectedAnswer === correctAnswer) {
        score++;
        selectedButton.classList.add('correct');
    } else {
        selectedButton.classList.add('incorrect');
        
        // Resaltar la respuesta correcta
        Array.from(optionsContainer.children).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    updateScoreDisplay();
    nextButton.classList.remove('hidden');
}

function updateScoreDisplay() {
    scoreDisplay.textContent = `Puntaje: ${score}`;
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

/** Muestra la ventana modal de resultados. */
function showResults() {
    gameContainer.classList.add('hidden');
    
    const percentage = Math.round((score / questions.length) * 100);
    
    finalScoreDisplay.textContent = `Puntaje Final: ${percentage}/100`;

    // Mensaje de revisión (Solo muestra un mensaje, no las preguntas)
    incorrectQuestionsList.innerHTML = '';
    if (score === questions.length) {
        const li = document.createElement('li');
        li.textContent = "¡✅ SIMULACIÓN PERFECTA! Has obtenido el 100%.";
        li.style.color = 'var(--success-color)';
        incorrectQuestionsList.appendChild(li);
        resultsModal.querySelector('h3').textContent = "RESULTADOS:";
    } else {
        const li = document.createElement('li');
        li.textContent = `Se requiere revisión. Preguntas correctas: ${score} de ${questions.length}.`;
        li.style.color = 'var(--error-color)';
        incorrectQuestionsList.appendChild(li);
        resultsModal.querySelector('h3').textContent = "ESTADO DE LA SIMULACIÓN:";
    }

    resultsModal.classList.remove('hidden');
}

/** Reinicia el juego. Oculta el modal y MUESTRA la pantalla de inicio. */
function restartGame() {
    resultsModal.classList.add('hidden'); // Oculta el modal
    startScreen.classList.remove('hidden'); // Muestra la pantalla inicial
}

// --- 6. Event Listeners (Controladores de Eventos) ---

startButton.addEventListener('click', startGame);
nextButton.addEventListener('click', nextQuestion);
// CORRECCIÓN: El botón de reiniciar ahora llama a restartGame() para volver a la pantalla de inicio.
restartButton.addEventListener('click', restartGame);