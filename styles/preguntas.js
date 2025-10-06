/**
 * Objeto que contiene las preguntas y respuestas para el juego.
 * Estructura: nivel y un array de objetos con pregunta, respuesta_correcta y dos incorrectas.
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