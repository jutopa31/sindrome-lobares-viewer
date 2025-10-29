import Presentation from './Presentation';

// Datos hardcoded de la presentación Síndromes Lobares
const presentationData = {
  "id": "pres_1761701175150",
  "name": "Síndromes Lobares",
  "slides": [
    {
      "id": 1,
      "title": "Síndromes Lobares",
      "subtitle": "",
      "content": "",
      "layout": "cover"
    },
    {
      "id": 2,
      "title": "Definición y Fundamento Anatómico",
      "content": "",
      "bullets": [
        "Se define como el conjunto de signos y síntomas relacionados con ciertas lesiones cerebrales que permiten un diagnóstico topográfico",
        "Algunas funciones cerebrales están relacionadas con áreas corticales determinadas, y estas están conectadas entre sí en el mismo hemisferio, con el opuesto y con estructuras subcorticales mediante fascículos de fibras (CC, comisura blanca anterior)",
        "Por todo esto, es algo limitado funcionalmente dividir el cerebro en lóbulos, pero sirve para tener una referencia anatómica que nos resulte familiar"
      ],
      "layout": "center"
    },
    {
      "id": 1761701535832,
      "title": "Lobulo frontal",
      "content": "",
      "layout": "image-focus",
      "image": "/images/imagen23.jpg"
    },
    {
      "id": 3,
      "title": "Lóbulo Frontal",
      "content": "Delante de la cisura de Rolando y por encima de la cisura de Silvio",
      "bullets": [
        "Motor: primaria (4) movimientos voluntarios contralaterales del cuerpo + área premotora (6) y motora suplementaria (8) - Planificación y coordinación de movimientos complejos + Campo ocular frontal: movimientos voluntarios horizontales",
        "Funciones ejecutivas y cognitivas superiores: orbitofrontal (control de impulsos) regulación emocional y toma de decisiones sociales. Motivación e inicio de acciones",
        "Área de Broca"
      ],
      "layout": "center"
    },
    {
      "id": 4,
      "title": "Lóbulo Frontal - Sindromatico",
      "image": "/images/imagen22.jpg",
      "layout": "image-focus"
    },
    {
      "id": 5,
      "title": "Lóbulo Parietal",
      "content": "Desde la cisura de Rolando hasta la cisura parieto occipital y por encima de la cisura de Silvio",
      "bullets": [
        "Área 3, 2, 1: Corteza sensitiva primaria",
        "Áreas de asociación sensitiva multimodales",
        "Región parietal inferior (áreas 39 y 40: giro angular y supramarginal)"
      ],
      "layout": "split",
      "image": "/images/imagen24.jpg"
    },
    {
      "id": 6,
      "title": "Lóbulo Parietal - Síndromes Clínicos",
      "content": "",
      "bullets": [
        "Hemihipoestesia contralateral (> sensibilidad profunda), parestesias",
        "Astereognosia: Pérdida del reconocimiento de objetos por el tacto",
        "Agrafognosia: Pérdida de la capacidad de reconocer letras o números escritos con los dedos por el examinador sobre la piel del paciente",
        "Fenómeno de extinción sensitiva: Solo percibe el estímulo en el lado sano si se realiza estimulación bilateral y simultánea. Si se hace por separado, lo reconoce bien",
        "Apraxias"
      ],
      "layout": "center"
    },
    {
      "id": 7,
      "title": "Síndrome de Gerstmann",
      "content": "",
      "bullets": [
        "Agnosia digital (no reconoce los dedos)",
        "Acalculia",
        "Desorientación derecha-izquierda",
        "Agrafia"
      ],
      "layout": "center"
    },
    {
      "id": 8,
      "title": "Lóbulo Parietal - Lateralización Funcional",
      "content": "",
      "bullets": [
        "En el hemisferio dominante (usualmente el izquierdo) participa en: Lenguaje escrito y lectura (área de Wernicke y giro angular), Cálculo matemático, Orientación derecha-izquierda, Reconocimiento de partes del cuerpo (gnosis corporal)",
        "Lóbulo parietal no dominante (derecho): Atención y orientación espacial global, Percepción tridimensional y de relaciones espaciales, Reconocimiento del entorno y del propio cuerpo en el espacio, Aspectos emocionales y atencionales de la percepción"
      ],
      "layout": "two-columns"
    },
    {
      "id": 9,
      "title": "Síndrome de Negligencia Contralateral",
      "content": "Lesión en el parietal derecho produce:",
      "bullets": [
        "Heminegligencia izquierda: el paciente ignora el lado izquierdo del espacio y de su cuerpo (por ejemplo, se afeita solo la mitad derecha de la cara)",
        "Anosognosia: no reconoce su propio déficit ni su hemiparesia",
        "Apraxia constructiva: dificultad para copiar figuras, ensamblar objetos o dibujar",
        "Desorientación espacial: se pierde incluso en lugares conocidos"
      ],
      "layout": "content-image",
      "image": "/images/imagen25.jpg"
    },
    {
      "id": 10,
      "title": "Lóbulo Temporal",
      "content": "",
      "bullets": [
        "El lenguaje, la memoria, el aprendizaje, las emociones y la conducta",
        "Área 41 - corteza auditiva primaria. Áreas 42 y 22 - corteza auditiva secundaria",
        "Parte posterior se sitúa el área de Wernicke (comprensión del lenguaje)",
        "Irrigado por la cerebral posterior y cerebral media"
      ],
      "layout": "center"
    },
    {
      "id": 11,
      "title": "Lóbulo Temporal - Síndromes Clínicos",
      "content": "",
      "bullets": [
        "Trastornos visuales: Hemianopsia homónima o cuadrantopsia superior homónima - Lesión de la porción ventral de las radiaciones ópticas que pasan profundas al lóbulo temporal",
        "Trastornos auditivos: Sordera cortical (Lesión bilateral de la corteza auditiva primaria), Alucinaciones auditivas (Originadas en hemisferio dominante, aisladas o como parte de una crisis)",
        "Trastornos de la conducta: Agresividad, impulsividad, euforia",
        "Trastornos en la memoria: Lesiones hipocampales, como amnesia verbal o visuoespacial (dominante/no dominante)"
      ],
      "layout": "center"
    },
    {
      "id": 12,
      "title": "Lóbulo Occipital",
      "content": "Detrás de la fisura parietooccipital",
      "bullets": [
        "ÁREA 17: Corteza visual primaria. Procesa estímulo visual recibido del cuerpo geniculado lateral. Proyecta hacia Áreas 18 y 19, de asociación visual",
        "ÁREAS 18 Y 19: Se conectan entre sí, con el giro angular, con el lóbulo temporal, con las áreas motoras frontales, y con el lado opuesto a través del cuerpo calloso",
        "Parte superior de la retina (campo visual inferior) está representada en la parte superior del área 17, mientras que la parte inferior de la retina (campo visual superior) está representada en su parte inferior"
      ],
      "layout": "center"
    },
    {
      "id": 13,
      "title": "Lóbulo Occipital - Manifestaciones Visuales",
      "content": "",
      "bullets": [
        "ALUCINACIONES VISUALES: Simples (Fotopsias, fosfenos, círculos, puntos, líneas, etc.), Complejas (Animales, objetos, personas)",
        "SÍNDROME DE BONNET: Cuando las alucinaciones visuales aparecen sobre campos ciegos",
        "ILUSIONES VISUALES: Palinopsia (Persistencia de la imagen visual luego de la desaparición del objeto), Micropsia o macropsia (Los objetos se ven más pequeños o más grandes de lo que son), Teleopsia (El objeto se ve más alejado), Dismorfopsia (Percepción distorsionada de la forma del objeto)"
      ],
      "layout": "center"
    },
    {
      "id": 14,
      "title": "Ceguera Cortical",
      "content": "LESIONES OCCIPITALES BILATERALES",
      "bullets": [
        "CEGUERA CORTICAL: Lesión bilateral occipital (Destrucción bilateral del área 17). Se pierde la visión completa, con conservación de los reflejos pupilares"
      ],
      "layout": "center"
    },
    {
      "id": 15,
      "title": "Síndrome de Anton",
      "content": "Anosognosia visual",
      "bullets": [
        "Niega la pérdida visual producida por la ceguera cortical y fabula con respecto a su trastorno",
        "Lesión que compromete áreas de la corteza visual primaria y secundaria"
      ],
      "layout": "center"
    },
    {
      "id": 16,
      "title": "Síndrome de la Arteria Cerebral Media",
      "content": "",
      "bullets": [
        "Hemiplejia o hemiparesia contralateral",
        "Déficit sensorial contralateral (> palestesia, discriminación de dos puntos, astereognosia, < dolor y temperatura)",
        "Déficit de campo visual contralateral por daño de radiaciones ópticas (cuadrantopsias - parietal inferior - temporal superior)",
        "Parálisis de la mirada conjugada por afectación del campo frontal del ojo",
        "Afasia (Broca, Wernicke o global)",
        "Heminegligencia si afecta el hemisferio no dominante. Alteraciones de la percepción espacial por afectación de hemisferio no dominante (apraxia construccional y para vestirse)",
        "Síndrome de Gerstmann (agnosia digital, acalculia, confusión derecha-izquierda, disgrafía pura)"
      ],
      "layout": "two-columns"
    },
    {
      "id": 17,
      "title": "¡Gracias!",
      "subtitle": "Preguntas y comentarios",
      "content": "drjulianmartinalonso@gmail.com",
      "layout": "center"
    }
  ],
  "createdAt": "2025-10-27T00:00:00.000Z",
  "lastModified": "2025-10-29T01:26:15.152Z"
};

export default function App() {
  return (
    <Presentation
      slides={presentationData.slides}
      presentationName={presentationData.name}
    />
  );
}
