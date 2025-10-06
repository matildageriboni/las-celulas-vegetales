/**
 * Objeto que contiene las preguntas y respuestas para el juego.
 */
const GAME_DATA = {
  "nivel": "medio",
  "preguntas": [
    {
      "pregunta": "¿Qué característica distingue a las células vegetales de otras células eucariotas?",
      "respuesta_correcta": "Tienen pared celular, cloroplastos y una gran vacuola central.",
      "respuesta_incorrecta_1": "Tienen centriolos y lisosomas en gran cantidad.",
      "respuesta_incorrecta_2": "No poseen núcleo ni material genético."
    },
    {
      "pregunta": "¿Cuál es la función principal del núcleo en la célula vegetal?",
      "respuesta_correcta": "Controlar las actividades celulares y almacenar el ADN.",
      "respuesta_incorrecta_1": "Producir energía en forma de ATP.",
      "respuesta_incorrecta_2": "Almacenar almidón para la fotosíntesis."
    },
    {
      "pregunta": "¿Qué orgánulo es responsable de ensamblar las subunidades de los ribosomas?",
      "respuesta_correcta": "El nucleolo.",
      "respuesta_incorrecta_1": "El aparato de Golgi.",
      "respuesta_incorrecta_2": "La mitocondria."
    },
    {
      "pregunta": "¿Qué función cumple la membrana celular en la célula vegetal?",
      "respuesta_correcta": "Regula el paso de sustancias hacia adentro y afuera de la célula.",
      "respuesta_incorrecta_1": "Proporciona rigidez y forma a la célula.",
      "respuesta_incorrecta_2": "Almacena desechos tóxicos."
    },
    {
      "pregunta": "¿Qué molécula produce la mitocondria como fuente de energía para la célula?",
      "respuesta_correcta": "ATP.",
      "respuesta_incorrecta_1": "ADN.",
      "respuesta_incorrecta_2": "ARN."
    },
    {
      "pregunta": "¿Por qué es importante la vacuola en las células vegetales?",
      "respuesta_correcta": "Mantiene la forma firme de la célula y almacena agua, nutrientes y desechos.",
      "respuesta_incorrecta_1": "Fabrica proteínas usando aminoácidos.",
      "respuesta_incorrecta_2": "Realiza la fotosíntesis durante el día."
    },
    {
      "pregunta": "¿Qué hace el aparato de Golgi en la célula vegetal?",
      "respuesta_correcta": "Modifica, empaqueta y envía proteínas a su destino.",
      "respuesta_incorrecta_1": "Descompone radicales libres en agua y oxígeno.",
      "respuesta_incorrecta_2": "Almacena almidón producido en la fotosíntesis."
    },
    {
      "pregunta": "¿Cuál es la función principal del peroxisoma?",
      "respuesta_correcta": "Descomponer moléculas tóxicas como los radicales libres.",
      "respuesta_incorrecta_1": "Producir lípidos para la membrana celular.",
      "respuesta_incorrecta_2": "Sintetizar ARN ribosómico."
    },
    {
      "pregunta": "¿Qué construyen los ribosomas en la célula?",
      "respuesta_correcta": "Proteínas.",
      "respuesta_incorrecta_1": "Lípidos.",
      "respuesta_incorrecta_2": "Carbohidratos."
    },
    {
      "pregunta": "¿Dónde se encuentran los ribosomas en la célula vegetal?",
      "respuesta_correcta": "Flotando en el citoplasma o adheridos al retículo endoplasmático rugoso.",
      "respuesta_incorrecta_1": "Dentro del núcleo y la vacuola.",
      "respuesta_incorrecta_2": "Solo en la membrana celular."
    },
    {
      "pregunta": "¿Qué almacenan los amiloplastos en las células vegetales?",
      "respuesta_correcta": "Almidón.",
      "respuesta_incorrecta_1": "Agua y sales minerales.",
      "respuesta_incorrecta_2": "Proteínas y enzimas."
    },
    {
      "pregunta": "¿En qué órganos vegetales es común encontrar amiloplastos?",
      "respuesta_correcta": "En papas, boniatos y semillas.",
      "respuesta_incorrecta_1": "En las hojas verdes y los pétalos.",
      "respuesta_incorrecta_2": "En las raíces absorbentes y los estomas."
    },
    {
      "pregunta": "¿Qué es el citoplasma?",
      "respuesta_correcta": "Un líquido gelatinoso donde flotan los orgánulos y ocurren reacciones químicas.",
      "respuesta_incorrecta_1": "Una capa rígida que protege la célula del exterior.",
      "respuesta_incorrecta_2": "El lugar donde se almacena el ADN."
    },
    {
      "pregunta": "¿Cuál es la función del retículo endoplasmático rugoso?",
      "respuesta_correcta": "Fabricar y plegar proteínas gracias a los ribosomas adheridos.",
      "respuesta_incorrecta_1": "Desintoxicar sustancias dañinas sin ribosomas.",
      "respuesta_incorrecta_2": "Producir ATP mediante respiración celular."
    },
    {
      "pregunta": "¿Qué hace el retículo endoplasmático liso?",
      "respuesta_correcta": "Produce lípidos y desintoxica la célula.",
      "respuesta_incorrecta_1": "Sintetiza proteínas para exportar.",
      "respuesta_incorrecta_2": "Almacena almidón como reserva energética."
    },
    {
      "pregunta": "¿Qué tipo de células son las células vegetales?",
      "respuesta_correcta": "Células eucariotas.",
      "respuesta_incorrecta_1": "Células procariotas.",
      "respuesta_incorrecta_2": "Células animales modificadas."
    },
    {
      "pregunta": "¿Qué orgánulo es exclusivo de las células vegetales?",
      "respuesta_correcta": "El amiloplasto.",
      "respuesta_incorrecta_1": "La mitocondria.",
      "respuesta_incorrecta_2": "El núcleo."
    },
    {
      "pregunta": "¿Qué proceso realiza la mitocondria para producir energía?",
      "respuesta_correcta": "Respiración celular.",
      "respuesta_incorrecta_1": "Fotosíntesis.",
      "respuesta_incorrecta_2": "División celular."
    },
    {
      "pregunta": "¿Qué estructura da rigidez y forma a la célula vegetal?",
      "respuesta_correcta": "La pared celular.",
      "respuesta_incorrecta_1": "La membrana nuclear.",
      "respuesta_incorrecta_2": "El citoplasma."
    },
    {
      "pregunta": "¿Qué contiene el núcleo de la célula vegetal?",
      "respuesta_correcta": "ADN en forma de cromosomas.",
      "respuesta_incorrecta_1": "Clorofila para la fotosíntesis.",
      "respuesta_incorrecta_2": "Almidón almacenado."
    },
    {
      "pregunta": "¿Qué tipo de ARN se sintetiza en el nucleolo?",
      "respuesta_correcta": "ARN ribosómico.",
      "respuesta_incorrecta_1": "ARN mensajero.",
      "respuesta_incorrecta_2": "ARN de transferencia."
    },
    {
      "pregunta": "¿Qué función cumple el citoplasma en el transporte de materiales?",
      "respuesta_correcta": "Permite el movimiento de nutrientes y moléculas dentro de la célula.",
      "respuesta_incorrecta_1": "Impide que entren sustancias del exterior.",
      "respuesta_incorrecta_2": "Transforma el almidón en azúcar."
    },
    {
      "pregunta": "¿Qué orgánulo actúa como 'planta de tratamiento de desechos' en la célula vegetal?",
      "respuesta_correcta": "El peroxisoma.",
      "respuesta_incorrecta_1": "La vacuola.",
      "respuesta_incorrecta_2": "El aparato de Golgi."
    },
    {
      "pregunta": "¿Qué estructura rodea el citoplasma en la célula vegetal?",
      "respuesta_correcta": "La membrana celular.",
      "respuesta_incorrecta_1": "La pared nuclear.",
      "respuesta_incorrecta_2": "El retículo endoplasmático."
    },
    {
      "pregunta": "¿Por qué es importante el aparato de Golgi en la célula?",
      "respuesta_correcta": "Porque asegura que las proteínas lleguen a su destino correcto.",
      "respuesta_incorrecta_1": "Porque produce la energía necesaria para la división celular.",
      "respuesta_incorrecta_2": "Porque almacena el material genético de la célula."
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
    // --- Configuración Inicial y Elementos DOM ---
    
    // Elementos principales del juego
    const gameContainer = document.getElementById('game-container');
    const boardPanel = document.getElementById('board-panel');
    const indicatorsPanel = document.getElementById('indicators-panel'); 
    const preguntaContainer = document.getElementById('pregunta-container');
    const preguntaTablero = document.getElementById('pregunta-tablero');
    const nombreContainer = document.getElementById('nombre-container'); 

    // Elementos de la pantalla de inicio
    const startScreen = document.getElementById('start-screen'); 
    const nombreUsuarioInput = document.getElementById('nombre-usuario'); 
    const numPreguntasSelect = document.getElementById('num-preguntas'); 
    const btnIniciarJuego = document.getElementById('btn-iniciar-juego'); 
    
    // Botones y Contenedor de Resultados
    const btnReiniciarIndicador = document.getElementById('btn-reiniciar-indicador');
    const resultsContainer = document.getElementById('results-container');
    const resultsPanel = document.getElementById('results-panel');

    // Contadores del juego
    let aciertosCount = 0;
    let erroresCount = 0;
    let nombreJugador = "Jugador 1"; 
    
    // Elementos DOM de los contadores
    const countAciertosDiv = document.getElementById('count-aciertos');
    const countErroresDiv = document.getElementById('count-errores');

    // Tiempos de animación
    const animationDuration = 550; 
    const casillaShowDelay = 100; 
    const feedbackDuration = 2300; 

    // Variables de juego
    let currentCasilla = null; 
    let totalCasillas = 0; 
    
    // Colores de feedback
    const COLOR_VERDE_MUSGO = '#4B5320'; // Borde Acierto
    const COLOR_ROJO_OSCURO = '#8B0000'; // Borde Error

    // 25 Posiciones posibles de casillas
    const CASILLA_COORDS = [
        [260, 203], [314, 203], [368, 203], [422, 203],
        [233, 250], [287, 250], [341, 250], [395, 250], [449, 250],
        [206, 297], [260, 297], [314, 297], [368, 297], [422, 297], [476, 297],
        [125, 344], [179, 344], [233, 344], [287, 344], [341, 344], [395, 344],
        [152, 392], [206, 392], [260, 392], [314, 392] 
    ];

    // Array de números de pieza (1 a 23) y assets de feedback
    const PIECE_COUNT = 23;
    const ACIERTO_COUNT = 17;
    const ERROR_COUNT = 5;
    
    // --- Funciones de Utilidad ---

    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]; 
        }
    };

    const restartGame = () => {
        window.location.reload();
    };

    const getRandomRotation = () => {
        const randomMultiple = Math.floor(Math.random() * 6); 
        return randomMultiple * 60; 
    };

    const updateIndicators = () => {
        countAciertosDiv.textContent = aciertosCount;
        countErroresDiv.textContent = erroresCount;
    };
    
    // --- Lógica de la Pantalla de Inicio ---

    const checkStartButton = () => {
        const nombreValido = nombreUsuarioInput.value.trim().length > 0;
        const numPreguntasValido = numPreguntasSelect.value !== ""; 
        
        if (nombreValido && numPreguntasValido) {
            btnIniciarJuego.classList.remove('disabled');
            btnIniciarJuego.disabled = false;
        } else {
            btnIniciarJuego.classList.add('disabled');
            btnIniciarJuego.disabled = true;
        }
    };

    nombreUsuarioInput.addEventListener('input', checkStartButton);
    numPreguntasSelect.addEventListener('change', checkStartButton);
    
    const populateQuestionSelect = () => {
        numPreguntasSelect.innerHTML = ''; 
        
        for (let i = 10; i <= 25; i++) {
            let option = document.createElement('option');
            option.value = i;
            option.textContent = `${i} preguntas`;
            // Establecer 10 como la opción seleccionada por defecto
            if (i === 10) { 
                option.selected = true;
            }
            numPreguntasSelect.appendChild(option);
        }
    };
    
    populateQuestionSelect();
    checkStartButton(); 

    btnIniciarJuego.addEventListener('click', () => {
        nombreJugador = nombreUsuarioInput.value.trim(); 
        const numPreguntas = parseInt(numPreguntasSelect.value, 10);
        
        nombreContainer.textContent = nombreJugador;
        startScreen.style.display = 'none';

        gameContainer.style.display = 'flex';
        gameContainer.style.opacity = 0;
        gameContainer.style.animation = 'fadeIn 0.55s forwards';

        initializeBoard(numPreguntas);
    });
    
    btnReiniciarIndicador.addEventListener('click', restartGame);


    // --- Lógica de Inicialización del Tablero ---

    const initializeBoard = (numCasillas) => {
        totalCasillas = numCasillas; 
        updateIndicators();

        const maxQuestions = GAME_DATA.preguntas.length;
        if (numCasillas > maxQuestions) {
            console.warn(`Advertencia: Se requieren ${numCasillas} preguntas, pero solo hay ${maxQuestions} disponibles. Limitando a ${maxQuestions}.`);
            numCasillas = maxQuestions; 
        }
        
        let availableQuestionIndexes = Array.from({length: maxQuestions}, (_, i) => i);
        shuffleArray(availableQuestionIndexes);
        const selectedQuestionIndexes = availableQuestionIndexes.slice(0, numCasillas);

        let availableCasillaCoords = [...CASILLA_COORDS];
        shuffleArray(availableCasillaCoords);
        const selectedCoords = availableCasillaCoords.slice(0, numCasillas);

        let pieceNumbers = Array.from({length: PIECE_COUNT}, (_, i) => i + 1);
        let assignedPieces = [];
        for (let i = 0; i < numCasillas; i++) {
             assignedPieces.push(pieceNumbers[i % PIECE_COUNT]);
        }
        shuffleArray(assignedPieces);

        let casillas = [];
        selectedCoords.forEach((coords, index) => {
            const [left, top] = coords;
            const pieceNumber = assignedPieces[index];
            const questionId = selectedQuestionIndexes[index];

            const rotationAngle = getRandomRotation();
            const rotationStyle = `rotate(${rotationAngle}deg)`;

            const casillaDiv = document.createElement('div');
            casillaDiv.id = `casilla-${index + 1}`;
            casillaDiv.className = 'casilla';
            casillaDiv.style.left = `${left}px`;
            casillaDiv.style.top = `${top}px`;
            casillaDiv.dataset.preguntaId = questionId; 

            const fichaDiv = document.createElement('div');
            fichaDiv.className = 'casilla-ficha';
            fichaDiv.style.backgroundImage = `url('images/pieza-${pieceNumber}.png')`;
            fichaDiv.style.transform = rotationStyle; 
            casillaDiv.appendChild(fichaDiv);
            
            const botonDiv = document.createElement('div');
            botonDiv.className = 'casilla-boton';
            botonDiv.addEventListener('click', () => openQuestion(casillaDiv, questionId));
            casillaDiv.appendChild(botonDiv);
            
            const aciertoNum = Math.floor(Math.random() * ACIERTO_COUNT) + 1; 
            const aciertoDiv = document.createElement('div');
            aciertoDiv.className = 'casilla-acierto';
            aciertoDiv.style.backgroundImage = `url('images/acierto-${aciertoNum}.png')`;
            aciertoDiv.style.transform = rotationStyle; 
            aciertoDiv.id = `acierto-${index + 1}`;
            casillaDiv.appendChild(aciertoDiv);
            
            const errorNum = Math.floor(Math.random() * ERROR_COUNT) + 1;
            const errorDiv = document.createElement('div');
            errorDiv.className = 'casilla-error';
            errorDiv.style.backgroundImage = `url('images/lava-${errorNum}.png')`;
            errorDiv.style.transform = rotationStyle; 
            errorDiv.id = `error-${index + 1}`;
            casillaDiv.appendChild(errorDiv);

            boardPanel.appendChild(casillaDiv);
            casillas.push(casillaDiv);
        });

        shuffleArray(casillas); 
        startAnimations(casillas);
    };

    // --- Lógica de Fin de Juego (Actualizada) ---

    const showResultsScreen = () => {
        gameContainer.style.display = 'none';
        resultsContainer.style.display = 'flex';
        resultsPanel.innerHTML = ''; 

        const title = document.createElement('h2');
        title.textContent = `¡Juego Finalizado!`;
        resultsPanel.appendChild(title);
        
        const nameDisplay = document.createElement('p');
        nameDisplay.innerHTML = `${nombreJugador}`;
        resultsPanel.appendChild(nameDisplay);
        
        const aciertosP = document.createElement('p');
        // Texto sin asteriscos de negrita
        aciertosP.innerHTML = `Has respondido correctamente ${aciertosCount} preguntas.`;
        resultsPanel.appendChild(aciertosP);
        
        const erroresP = document.createElement('p');
        // Texto sin asteriscos de negrita
        erroresP.innerHTML = `Has respondido incorrectamente ${erroresCount} preguntas.`;
        resultsPanel.appendChild(erroresP);

        const btnReiniciarFinal = document.createElement('button');
        btnReiniciarFinal.id = 'btn-reiniciar-final';
        btnReiniciarFinal.textContent = 'Reiniciar Juego';
        btnReiniciarFinal.addEventListener('click', restartGame);
        resultsPanel.appendChild(btnReiniciarFinal);
    };

    // --- Lógica de Preguntas y Respuestas (Actualizada) ---
    
    const openQuestion = (casillaElement, questionId) => {
        currentCasilla = casillaElement;
        const preguntaData = GAME_DATA.preguntas[questionId];
        
        preguntaContainer.style.display = 'flex';
        preguntaTablero.innerHTML = ''; 
        
        // Habilitar la interacción al abrir la pregunta
        preguntaTablero.style.pointerEvents = 'all';

        const title = document.createElement('h2');
        title.textContent = preguntaData.pregunta;
        preguntaTablero.appendChild(title);

        const opciones = [
            { text: preguntaData.respuesta_correcta, isCorrect: true },
            { text: preguntaData.respuesta_incorrecta_1, isCorrect: false },
            { text: preguntaData.respuesta_incorrecta_2, isCorrect: false },
        ];
        shuffleArray(opciones);

        // Se almacena el texto de la respuesta correcta para usarlo en el feedback
        const textoRespuestaCorrecta = preguntaData.respuesta_correcta;

        const optionsContainer = document.createElement('div');
        optionsContainer.style.width = '100%';
        optionsContainer.style.display = 'flex';
        optionsContainer.style.flexDirection = 'column';
        optionsContainer.style.alignItems = 'center';
        
        let selectedOption = null;

        opciones.forEach(opcion => {
            const opcionDiv = document.createElement('div');
            opcionDiv.className = 'opcion-respuesta';
            opcionDiv.textContent = opcion.text;
            opcionDiv.dataset.isCorrect = opcion.isCorrect;

            opcionDiv.addEventListener('click', () => {
                document.querySelectorAll('.opcion-respuesta').forEach(div => div.classList.remove('selected'));
                opcionDiv.classList.add('selected');
                selectedOption = opcionDiv;
                btnEnviar.classList.add('enabled');
            });
            optionsContainer.appendChild(opcionDiv);
        });
        preguntaTablero.appendChild(optionsContainer);

        const btnEnviar = document.createElement('button');
        btnEnviar.id = 'btn-enviar';
        btnEnviar.textContent = 'ENVIAR';
        preguntaTablero.appendChild(btnEnviar);

        const feedbackDiv = document.createElement('div');
        feedbackDiv.id = 'feedback-message';
        // Ocultar al crear
        feedbackDiv.style.display = 'none'; 
        preguntaTablero.appendChild(feedbackDiv);


        btnEnviar.addEventListener('click', () => {
            if (!selectedOption) return;

            const isCorrect = selectedOption.dataset.isCorrect === 'true';
            
            btnEnviar.classList.remove('enabled');
            // Desactivar botones de opción para evitar más clics
            document.querySelectorAll('.opcion-respuesta').forEach(div => div.style.pointerEvents = 'none');
            
            // ** Bloquear el tablero completo durante el feedback **
            preguntaTablero.style.pointerEvents = 'none';

            // Resaltar la opción seleccionada por el usuario (rojo si es incorrecta, verde si es correcta)
            selectedOption.style.backgroundColor = isCorrect ? '#00A380' : '#A32900'; 
            selectedOption.style.color = 'white';
            
            // Limpiar el contenido anterior
            feedbackDiv.innerHTML = ''; 

            // --- Lógica de Feedback con Div Central ---
            
            if (isCorrect) {
                feedbackDiv.textContent = "¡Felicitaciones has acertado! 🎉"; 
                // Color del texto principal no se aplica aquí, es forzado por CSS a 'white'
                feedbackDiv.style.borderColor = COLOR_VERDE_MUSGO; // Borde verde musgo
                
                feedbackDiv.style.display = 'flex'; 

            } else {
                feedbackDiv.textContent = "Respuesta incorrecta ❌"; 
                // Color del texto principal no se aplica aquí, es forzado por CSS a 'white'
                feedbackDiv.style.borderColor = COLOR_ROJO_OSCURO; // Borde rojo oscuro
                
                // Crear y añadir el párrafo con la respuesta correcta dentro del feedbackDiv
                const correctP = document.createElement('p');
                correctP.innerHTML = `La respuesta correcta era:<br>${textoRespuestaCorrecta}`;
                
                // Mostrar como "flex" para aplicar la estructura interna de columna
                feedbackDiv.style.display = 'flex'; 
                
                feedbackDiv.appendChild(correctP);
            }
            // --- Fin Lógica de Feedback ---

            setTimeout(() => {
                // Desbloquear antes de cerrar (aunque se cerrará de inmediato)
                preguntaTablero.style.pointerEvents = 'all'; 
                closeQuestion(isCorrect);
            }, feedbackDuration);
        });
    };

    const closeQuestion = (wasCorrect) => {
        preguntaContainer.style.display = 'none';

        const boton = currentCasilla.querySelector('.casilla-boton');
        if (boton) {
            boton.remove();
        }

        const ficha = currentCasilla.querySelector('.casilla-ficha');
        
        if (wasCorrect) {
            aciertosCount++; 
            const aciertoDiv = currentCasilla.querySelector('.casilla-acierto');
            ficha.classList.add('ficha-hide');
            setTimeout(() => {
                ficha.style.display = 'none'; 
                if (aciertoDiv) {
                    aciertoDiv.style.display = 'block';
                    aciertoDiv.style.opacity = '1'; 
                }
            }, 550); 
        } else {
            erroresCount++; 
            const errorDiv = currentCasilla.querySelector('.casilla-error');
            ficha.style.display = 'none';
            if (errorDiv) {
                 errorDiv.style.display = 'block';
                 errorDiv.style.opacity = '1';
            }
        }
        
        currentCasilla = null; 
        updateIndicators();
        
        if (aciertosCount + erroresCount === totalCasillas) {
            setTimeout(showResultsScreen, 600); 
        }
    };
    
    const startAnimations = (casillas) => {
        setTimeout(() => {
            boardPanel.classList.add('animate-board');
            setTimeout(() => {
                indicatorsPanel.classList.add('animate-indicators'); 
                casillas.forEach((casilla, index) => {
                    setTimeout(() => {
                        casilla.classList.add('casilla-show');
                    }, index * casillaShowDelay);
                });
            }, animationDuration); 
        }, animationDuration);
    };
});