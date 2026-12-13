export const datosPartido = {
  reglasPartido: {
    puntosParaGanar: 18,
    puntosMinimos: -6,
    puntosMaximos: 31
  },

  contextoInicial: "Final de la Copa del Mundo. Brasil. Más de 85.000 personas esperan la segunda parte. Zidane ha abierto la lata con un golazo de volea a la escuadra y Francia gana 0-1. Ahora es tu momento, {jugador}: ponte el brazalete y lidera a la Seleção.",

  jugadasParadas: {
    penalti: "Penalti a favor de Brasil",
    falta: "Falta peligrosa en la frontal",
    corner: "Córner en el último suspiro"
  },

  equipos: {
    local: {
      nombre: "BRASIL LEYENDAS",
      codigo: "BRA",
      formacion: "4-2-2-2 Mágico",
      entrenador: "Mário Zagallo",
      color: "#FACC15",
      alineacion: [
        { dorsal: 1, nombre: "Cláudio Taffarel", posicion: "POR" },
        { dorsal: 2, nombre: "Cafú", posicion: "LD" },
        { dorsal: 3, nombre: "Lúcio", posicion: "DFC" },
        { dorsal: 4, nombre: "Carlos Alberto", posicion: "DFC" },
        { dorsal: 6, nombre: "Roberto Carlos", posicion: "LI" },
        { dorsal: 5, nombre: "Dunga", posicion: "MCD" },
        { dorsal: 8, nombre: "Zico", posicion: "MC" },
        { dorsal: 11, nombre: "Ronaldinho Gaúcho", posicion: "MCO" },
        { dorsal: 10, nombre: "{jugador} (C)", posicion: "MCO", protagonista: true },
        { dorsal: 7, nombre: "Pelé", posicion: "ED" },
        { dorsal: 9, nombre: "Ronaldo Nazário", posicion: "DC" }
      ]
    },
    visitante: {
      nombre: "FRANCIA LEYENDAS",
      codigo: "FRA",
      formacion: "4-3-1-2",
      entrenador: "Aimé Jacquet",
      color: "#2563EB",
      alineacion: [
        { dorsal: 16, nombre: "Fabien Barthez", posicion: "POR" },
        { dorsal: 15, nombre: "Lilian Thuram", posicion: "LD" },
        { dorsal: 8, nombre: "Marcel Desailly", posicion: "DFC" },
        { dorsal: 5, nombre: "Laurent Blanc", posicion: "DFC" },
        { dorsal: 3, nombre: "Bixente Lizarazu", posicion: "LI" },
        { dorsal: 4, nombre: "Patrick Vieira", posicion: "MCD" },
        { dorsal: 6, nombre: "Claude Makélélé", posicion: "MC" },
        { dorsal: 10, nombre: "Zinédine Zidane (C)", posicion: "MCO" },
        { dorsal: 11, nombre: "Michel Platini", posicion: "MCO" },
        { dorsal: 12, nombre: "Thierry Henry", posicion: "DC" },
        { dorsal: 7, nombre: "Kylian Mbappé", posicion: "DC" }
      ]
    }
  },

  estadisticasPrevias: [
    { etiqueta: "Goles a favor en el torneo", brasil: 16, francia: 14 },
    { etiqueta: "Posesión media (%)", brasil: 62, francia: 55 },
    { etiqueta: "Remates por partido", brasil: 18.2, francia: 15.4 },
    { etiqueta: "Porterías a cero", brasil: 4, francia: 5 }
  ],

  actos: {
    acto1: {
      id: "acto1",
      minuto: "46'",
      marcador: "BRA 0 - 1 FRA",
      titulo: "ACTO I: EL CÍRCULO CENTRAL",
      imagen: "/img/estadio.webp",
      fragmentos: [
        "85.000 gargantas corean tu nombre, {jugador}. En el círculo central, tus compañeros hacen piña y esperan tu llegada. Nadie habla: esperan tus palabras. Les miras a los ojos y les dices ",
        ". El plan para la remontada es ",
        ". Ya en tu posición, le dedicas a Ronaldinho "
      ],
      textoFinal: ". Que empiece el espectáculo.",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Arenga)",
          opciones: [
            { id: "a1_2", texto: "«con cabeza, que esto lo remontamos»", hueco: 1, puntos: 3, rango: "S" },
            { id: "a1_1", texto: "«hoy no nos venimos abajo, cada balón es una final»", hueco: 1, puntos: 2, rango: "A" },
            { id: "a1_3", texto: "«¡o ganamos o nada, a lo loco!»", hueco: 1, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Táctica)",
          opciones: [
            { id: "a1_5", texto: "tener el balón y jugar al jogo bonito", hueco: 2, puntos: 4, rango: "S", ruta: "posesion" },
            { id: "a1_4", texto: "atacar a tope por las bandas con Cafú y Roberto Carlos", hueco: 2, puntos: 2, rango: "A", ruta: "bandas" },
            { id: "a1_6", texto: "salir a la contra a toda velocidad con Ronaldo", hueco: 2, puntos: 1, rango: "B", ruta: "contra" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Gesto a Ronaldinho)",
          opciones: [
            { id: "a1_9", texto: "una sonrisa cómplice de crack a crack", hueco: 3, puntos: 3, rango: "S" },
            { id: "a1_8", texto: "un «vamos» con el puño cerrado", hueco: 3, puntos: 1, rango: "B" },
            { id: "a1_7", texto: "una bronca para que se ponga las pilas", hueco: 3, puntos: -1, rango: "C" }
          ]
        }
      ]
    },

    acto2_bandas: {
      id: "acto2_bandas",
      minuto: "81'",
      marcador: "BRA 1 - 1 FRA",
      titulo: "ACTO II: VENDAVAL POR LA BANDA",
      imagen: "/img/bandas.webp",
      fragmentos: [
        "¡Pelé empata y Maracaná se viene abajo! Minuto 81: recibes pegado a la banda y tienes delante a Thuram. Le encaras y le haces ",
        ". Te vas como un rayo y metes ",
        " al corazón del área. Desailly llega tarde y la jugada acaba en "
      ],
      textoFinal: ". Brasil huele la remontada.",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Regate a Thuram)",
          opciones: [
            { id: "a2b_1", texto: "una bicicleta a toda velocidad", hueco: 1, puntos: 3, rango: "S" },
            { id: "a2b_3", texto: "un autopase que lo deja clavado", hueco: 1, puntos: 2, rango: "A" },
            { id: "a2b_2", texto: "un caño de postureo que casi pierdes", hueco: 1, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Pase al área)",
          opciones: [
            { id: "a2b_5", texto: "un pase de la muerte raso", hueco: 2, puntos: 3, rango: "S" },
            { id: "a2b_4", texto: "un centro tenso al segundo palo", hueco: 2, puntos: 2, rango: "A" },
            { id: "a2b_6", texto: "un balón bombeado sin peligro", hueco: 2, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Cómo acaba la jugada)",
          opciones: [
            { id: "a2b_8", texto: "una falta peligrosísima en la frontal", hueco: 3, puntos: 4, rango: "S", jugadaParada: "falta" },
            { id: "a2b_9", texto: "un córner en el último suspiro", hueco: 3, puntos: 2, rango: "A", jugadaParada: "corner" },
            { id: "a2b_7", texto: "un penalti clarísimo", hueco: 3, puntos: 1, rango: "B", jugadaParada: "penalti" }
          ]
        }
      ]
    },

    acto2_posesion: {
      id: "acto2_posesion",
      minuto: "83'",
      marcador: "BRA 1 - 1 FRA",
      titulo: "ACTO II: EL JOGO BONITO",
      imagen: "/img/posesion.webp",
      fragmentos: [
        "Desde el gol de Pelé, la pelota es de Brasil. Minuto 83 y el estadio canta «olé» con cada pase. Te la dan de espaldas en la frontal y te das la vuelta con ",
        ". Metes un pase al hueco y Barthez sale con ",
        ". Con el balón muerto en el área, decides "
      ],
      textoFinal: ". Maracaná contiene el aliento.",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Control)",
          opciones: [
            { id: "a2p_1", texto: "un control orientado perfecto", hueco: 1, puntos: 3, rango: "S" },
            { id: "a2p_2", texto: "una ruleta marca de la casa", hueco: 1, puntos: 2, rango: "A" },
            { id: "a2p_3", texto: "un taconazo para la galería", hueco: 1, puntos: -2, rango: "C" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Portero)",
          opciones: [
            { id: "a2p_6", texto: "un despeje de puños que le sale fatal", hueco: 2, puntos: 3, rango: "S" },
            { id: "a2p_5", texto: "una estirada de las que salen en los resúmenes", hueco: 2, puntos: 2, rango: "A" },
            { id: "a2p_4", texto: "una salida a la desesperada a tus pies", hueco: 2, puntos: 1, rango: "B" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Qué decides)",
          opciones: [
            { id: "a2p_8", texto: "forzar una falta en la frontal", hueco: 3, puntos: 4, rango: "S", jugadaParada: "falta" },
            { id: "a2p_9", texto: "pelearla hasta sacar un córner", hueco: 3, puntos: 2, rango: "A", jugadaParada: "corner" },
            { id: "a2p_7", texto: "buscar el contacto y provocar un penalti", hueco: 3, puntos: 1, rango: "B", jugadaParada: "penalti" }
          ]
        }
      ]
    },

    acto2_contra: {
      id: "acto2_contra",
      minuto: "85'",
      marcador: "BRA 1 - 1 FRA",
      titulo: "ACTO II: RELÁMPAGO AMARILLO",
      imagen: "/img/bandas.webp",
      fragmentos: [
        "Francia se vuelca a por el 1-2 tras el empate de Pelé. Minuto 85: córner de Platini, despeje de Brasil y sales disparado. Makélélé no te alcanza gracias a ",
        ". Llegas a la frontal con Ronaldo solo a tu lado y decides ",
        ". La jugada acaba en "
      ],
      textoFinal: ". ¡Contragolpe de manual!",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Físico)",
          opciones: [
            { id: "a2c_2", texto: "un cambio de ritmo brutal", hueco: 1, puntos: 3, rango: "S" },
            { id: "a2c_1", texto: "una zancada imparable", hueco: 1, puntos: 2, rango: "A" },
            { id: "a2c_3", texto: "unas piernas que no se cansan nunca", hueco: 1, puntos: 1, rango: "B" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Decisión con Ronaldo)",
          opciones: [
            { id: "a2c_5", texto: "asistirle al espacio al primer toque", hueco: 2, puntos: 4, rango: "S" },
            { id: "a2c_6", texto: "frenar en seco y romperle la cadera al central", hueco: 2, puntos: 2, rango: "A" },
            { id: "a2c_4", texto: "jugártela tú solo en plan chupón", hueco: 2, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Cómo acaba)",
          opciones: [
            { id: "a2c_8", texto: "un tiro libre directo en la frontal", hueco: 3, puntos: 4, rango: "S", jugadaParada: "falta" },
            { id: "a2c_9", texto: "un córner en pleno descuento", hueco: 3, puntos: 2, rango: "A", jugadaParada: "corner" },
            { id: "a2c_7", texto: "un penalti clarísimo", hueco: 3, puntos: 1, rango: "B", jugadaParada: "penalti" }
          ]
        }
      ]
    },

    acto3_penalti: {
      id: "acto3_penalti",
      minuto: "90+4'",
      marcador: "BRA 1 - 1 FRA",
      titulo: "ACTO III: EL PENALTI DEL SIGLO",
      imagen: "/img/penalti.webp",
      fragmentos: [
        "Minuto 94. Es la última jugada de la final y el balón es tuyo. Lo colocas en el punto de penalti con ",
        ". Barthez da saltitos bajo los palos para ponerte nervioso. Coges carrerilla y golpeas ",
        " apuntando a "
      ],
      textoFinal: ". El mundo entero se queda en silencio...",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Mentalidad)",
          opciones: [
            { id: "a3p_1", texto: "una calma total", hueco: 1, puntos: 3, rango: "S" },
            { id: "a3p_3", texto: "una determinación de hierro", hueco: 1, puntos: 2, rango: "A" },
            { id: "a3p_2", texto: "el corazón a mil por hora", hueco: 1, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Golpeo)",
          opciones: [
            { id: "a3p_4", texto: "con el interior, a colocar", hueco: 2, puntos: 3, rango: "S" },
            { id: "a3p_5", texto: "con el empeine y con toda tu alma", hueco: 2, puntos: 2, rango: "A" },
            { id: "a3p_6", texto: "a lo Panenka, para hacerte viral", hueco: 2, puntos: -2, rango: "C" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Destino)",
          opciones: [
            { id: "a3p_7", texto: "la escuadra, donde Barthez no llega", hueco: 3, puntos: 4, rango: "S" },
            { id: "a3p_9", texto: "el palo largo, raso y pegado al poste", hueco: 3, puntos: 3, rango: "A" },
            { id: "a3p_8", texto: "el centro, a ver si se tira", hueco: 3, puntos: -2, rango: "C" }
          ]
        }
      ]
    },

    acto3_falta: {
      id: "acto3_falta",
      minuto: "90+4'",
      marcador: "BRA 1 - 1 FRA",
      titulo: "ACTO III: EL TIRO LIBRE ETERNO",
      imagen: "/img/falta.webp",
      fragmentos: [
        "90+4'. Falta al borde del área. Cinco franceses forman la barrera y Barthez no para de gritar. Tú solo ves la portería. Te colocas con ",
        ", tomas aire y le pegas ",
        " buscando "
      ],
      textoFinal: ". Todo Maracaná sigue la pelota con la mirada...",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Concentración)",
          opciones: [
            { id: "a3f_3", texto: "mirada de francotirador", hueco: 1, puntos: 3, rango: "S" },
            { id: "a3f_1", texto: "una calma total", hueco: 1, puntos: 2, rango: "A" },
            { id: "a3f_2", texto: "los nervios a flor de piel", hueco: 1, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Efecto)",
          opciones: [
            { id: "a3f_4", texto: "con una rosca perfecta por encima de la barrera", hueco: 2, puntos: 4, rango: "S" },
            { id: "a3f_5", texto: "un zapatazo seco de empeine", hueco: 2, puntos: 2, rango: "A" },
            { id: "a3f_6", texto: "raso, esperando que la barrera salte", hueco: 2, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Objetivo)",
          opciones: [
            { id: "a3f_7", texto: "la escuadra, lejos de Barthez", hueco: 3, puntos: 4, rango: "S" },
            { id: "a3f_9", texto: "el ángulo superior derecho", hueco: 3, puntos: 3, rango: "A" },
            { id: "a3f_8", texto: "el palo donde está el portero", hueco: 3, puntos: -2, rango: "C" }
          ]
        }
      ]
    },

    acto3_corner: {
      id: "acto3_corner",
      minuto: "90+4'",
      marcador: "BRA 1 - 1 FRA",
      titulo: "ACTO III: EL ÚLTIMO CÓRNER",
      imagen: "/img/corner.webp",
      fragmentos: [
        "Minuto 94. Último córner de la final y sube todo Brasil a rematar, hasta Taffarel. Te colocas junto al banderín con ",
        ". Levantas el brazo, la grada ruge y pones un centro ",
        " buscando "
      ],
      textoFinal: ". Maracaná entero salta a la vez...",
      huecos: [
        {
          id: 1,
          etiqueta: "Hueco 1 (Templanza)",
          opciones: [
            { id: "a3c_3", texto: "la precisión de un cirujano", hueco: 1, puntos: 3, rango: "S" },
            { id: "a3c_1", texto: "la sangre fría de una leyenda", hueco: 1, puntos: 2, rango: "A" },
            { id: "a3c_2", texto: "prisas por acabar cuanto antes", hueco: 1, puntos: -1, rango: "C" }
          ]
        },
        {
          id: 2,
          etiqueta: "Hueco 2 (Envío)",
          opciones: [
            { id: "a3c_4", texto: "cerrado, con veneno, al área pequeña", hueco: 2, puntos: 3, rango: "S" },
            { id: "a3c_5", texto: "tenso, pasado al segundo palo", hueco: 2, puntos: 2, rango: "A" },
            { id: "a3c_6", texto: "bombeado al punto de penalti", hueco: 2, puntos: 1, rango: "B" }
          ]
        },
        {
          id: 3,
          etiqueta: "Hueco 3 (Remate)",
          opciones: [
            { id: "a3c_7", texto: "el cabezazo imperial de Ronaldo", hueco: 3, puntos: 4, rango: "S" },
            { id: "a3c_9", texto: "la chilena imposible de Ronaldinho", hueco: 3, puntos: 3, rango: "A" },
            { id: "a3c_8", texto: "un rechace a la desesperada", hueco: 3, puntos: -1, rango: "C" }
          ]
        }
      ]
    }
  },

  finales: {
    campeon: {
      titulo: "La noche más grande de Maracaná",
      subtitulo: "{jugador} firma la remontada en el 90+6'",
      distintivo: "¡Campeones del mundo!",
      imagen: "/img/campeon.webp",
      descripcion: "De perder 0-1 a tocar el cielo. Tus compañeros te levantan a hombros, la grada no deja de cantar y tú, {jugador}, alzas la Copa como capitán de la Seleção. Esta final ya es historia.",
      estadisticas: [
        { etiqueta: "Posesión de balón (%)", brasil: 60, francia: 40 },
        { etiqueta: "Remates totales (a puerta)", brasil: "19 (10)", francia: "12 (5)" },
        { etiqueta: "Precisión de pases (%)", brasil: 90, francia: 84 },
        { etiqueta: "Córners lanzados", brasil: 8, francia: 4 },
        { etiqueta: "MVP de la Final", brasil: "{jugador} #10 (9.9)", francia: "Zinédine Zidane (8.3)" }
      ]
    },
    subcampeon: {
      titulo: "El silencio de Maracaná",
      subtitulo: "{jugador} lo dio todo · Francia gana en el 90+6'",
      distintivo: "Tan cerca de la gloria",
      imagen: "/img/subcampeon.webp",
      descripcion: "Un contraataque, un solo error, y Francia lo celebra en tu casa. 85.000 personas se quedan sin voz. Tus compañeros te levantan del suelo, {jugador}: el fútbol siempre da revancha.",
      estadisticas: [
        { etiqueta: "Posesión de balón (%)", brasil: 55, francia: 45 },
        { etiqueta: "Remates totales (a puerta)", brasil: "15 (5)", francia: "16 (8)" },
        { etiqueta: "Precisión de pases (%)", brasil: 86, francia: 88 },
        { etiqueta: "Córners lanzados", brasil: 5, francia: 6 },
        { etiqueta: "MVP de la Final", brasil: "{jugador} #10 (7.7)", francia: "Fabien Barthez (9.6)" }
      ]
    }
  }
};