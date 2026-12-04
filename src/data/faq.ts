export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

/** Preguntas frecuentes. Edita el texto aquí sin tocar el componente. */
export const preguntasFrecuentes: Pregunta[] = [
  {
    pregunta: '¿Adoptar en Adopta tiene algún costo?',
    respuesta: 'No. Adoptar y dar en adopción es gratis. La plataforma se sostiene con donaciones voluntarias de la comunidad.',
  },
  {
    pregunta: '¿Cómo doy una mascota en adopción?',
    respuesta: 'Crea tu cuenta con tu teléfono y correo, registra a la mascota con sus fotos y datos de salud, y publícala. Las personas interesadas te escribirán desde la app.',
  },
  {
    pregunta: '¿Dónde conozco a la mascota antes de adoptar?',
    respuesta: 'Desde la app acuerdan un lugar y una hora para verse. Recomendamos lugares públicos y concurridos, y llevar a alguien de confianza.',
  },
  {
    pregunta: '¿En qué consiste el seguimiento?',
    respuesta: 'Durante al menos las dos primeras semanas, la nueva familia envía como mínimo una foto al día. Después, quien dio en adopción puede pedir fotos cuando quiera y la nueva familia puede seguir compartiéndolas.',
  },
  {
    pregunta: '¿Qué pasa si sospecho de maltrato?',
    respuesta: 'Repórtalo desde la ficha de la adopción. El equipo de soporte revisa cada caso, y los datos de contacto registrados permiten derivarlo a las autoridades cuando corresponde.',
  },
  {
    pregunta: '¿Para qué piden mi teléfono y correo?',
    respuesta: 'Para coordinar adopciones de forma segura y poder actuar ante un posible caso de maltrato. Solo el equipo de soporte y administración puede verlos; nunca se muestran públicamente.',
  },
];
