<script setup>
import { ref, computed, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import BarraMarcador from '../components/BarraMarcador.vue';
import CartelGol from '../components/CartelGol.vue';
import ContextoPartido from '../components/ContextoPartido.vue';
import PantallaDirecto from '../components/PantallaDirecto.vue';
import PizarraJugada from '../components/PizarraJugada.vue';
import { datosPartido } from '../data/datosPartido';
import { useJugadorStore } from '../stores/jugador';
import { useRankingStore } from '../stores/ranking';
import { gestorAudio } from '../utils/gestorAudio';

const MINUTO_GOL_FINAL = "90+6'";

const enrutador = useRouter();
const perfil = useJugadorStore();
const ranking = useRankingStore();
const inicioPartido = Date.now();

const claveActo = ref('acto1');
const actoActual = computed(() => {
  const acto = datosPartido.actos[claveActo.value];
  return { ...acto, fragmentos: acto.fragmentos.map((fragmento) => perfil.personalizar(fragmento)) };
});
const pizarra = ref(null);

const datosCartel = ref({
  visible: false,
  esBrasil: true,
  distintivo: '',
  titulo: '',
  marcador: ''
});

const historial = ref([]);
const puntosTotales = ref(0);
const bloqueada = ref(false);
const marcadorForzado = ref(null);
const minutoForzado = ref(null);
const pitidoFinal = ref(false);
let temporizadorFinal = null;

const marcadorVisible = computed(() => marcadorForzado.value ?? actoActual.value.marcador);
const minutoVisible = computed(() => minutoForzado.value ?? actoActual.value.minuto);

const mostrarGol = (sonido, cartel, alTerminar) => {
  bloqueada.value = true;
  gestorAudio.reproducirEventoSincronizado(
    sonido,
    () => {
      datosCartel.value = { visible: true, ...cartel };
    },
    () => {
      datosCartel.value.visible = false;
      alTerminar();
    }
  );
};

const pitarFinal = () => {
  minutoForzado.value = 'Final';
  pitidoFinal.value = true;
  gestorAudio.pararMusica(500);
  gestorAudio.reproducirEfectoYDespues('silbatoFinal', () => {
    enrutador.push('/final');
  });
};

const terminarPartido = (esCampeon) => {
  const marcadorFinal = esCampeon ? 'BRA 2 - 1 FRA' : 'BRA 1 - 2 FRA';
  const cartel = esCampeon
    ? {
        esBrasil: true,
        distintivo: `¡Delirio en Maracaná! · Minuto ${MINUTO_GOL_FINAL}`,
        titulo: '¡GOOOOOOOOOOOOL DE BRASIL!',
        marcador: marcadorFinal
      }
    : {
        esBrasil: false,
        distintivo: `Jarro de agua fría · Minuto ${MINUTO_GOL_FINAL}`,
        titulo: '¡GOL DE FRANCIA EN LA CONTRA!',
        marcador: marcadorFinal
      };

  mostrarGol(esCampeon ? 'gol' : 'fallo', cartel, () => {
    marcadorForzado.value = marcadorFinal;
    minutoForzado.value = MINUTO_GOL_FINAL;
    temporizadorFinal = setTimeout(pitarFinal, 1400);
  });
};

const confirmarJugada = (elecciones) => {
  try {
    const puntosActo = elecciones.reduce((suma, opcion) => suma + opcion.puntos, 0);
    puntosTotales.value += puntosActo;

    const paso = {
      tituloActo: actoActual.value.titulo,
      minuto: actoActual.value.minuto,
      fragmentos: actoActual.value.fragmentos,
      textoFinal: actoActual.value.textoFinal,
      elecciones: elecciones.map((opcion) => opcion.texto)
    };

    if (claveActo.value === 'acto1') {
      const ruta = elecciones[1].ruta || 'bandas';
      historial.value.push({ ...paso, consecuencia: '¡Gol de Pelé! · BRA 1 - 1 FRA' });
      mostrarGol(
        'gol',
        {
          esBrasil: true,
          distintivo: "Empate en Maracaná · Minuto 68'",
          titulo: '¡GOOOOOOOOOOOOL DE PELÉ!',
          marcador: 'BRA 1 - 1 FRA'
        },
        () => {
          claveActo.value = `acto2_${ruta}`;
          bloqueada.value = false;
        }
      );
    } else if (claveActo.value.startsWith('acto2_')) {
      const jugadaParada = elecciones[2].jugadaParada || 'penalti';
      historial.value.push({ ...paso, consecuencia: datosPartido.jugadasParadas[jugadaParada] });
      claveActo.value = `acto3_${jugadaParada}`;
      gestorAudio.reproducirMusica('epica', 1000);
    } else if (claveActo.value.startsWith('acto3_')) {
      historial.value.push(paso);
      const esCampeon = puntosTotales.value >= datosPartido.reglasPartido.puntosParaGanar;
      const duracion = Date.now() - inicioPartido;
      const idRanking = ranking.guardarPuntuacion({
        nombre: perfil.nombre,
        puntos: puntosTotales.value,
        esCampeon,
        jugadaParada: claveActo.value.replace('acto3_', ''),
        duracion
      });
      sessionStorage.setItem(
        'resultadoFinal',
        JSON.stringify({
          esCampeon,
          puntosTotales: puntosTotales.value,
          historial: historial.value,
          idRanking
        })
      );
      terminarPartido(esCampeon);
    }
  } catch (error) {
    console.error('[Partido] Error al avanzar en la historia:', error);
    bloqueada.value = false;
    pizarra.value?.mostrarAviso('Ocurrió un error inesperado al procesar tu jugada.');
  }
};

onUnmounted(() => {
  if (temporizadorFinal) clearTimeout(temporizadorFinal);
});
</script>

<template>
  <div class="page-wrapper">
    <BarraMarcador :marcador="marcadorVisible" :minuto="minutoVisible" mostrar-marcador />

    <CartelGol v-bind="datosCartel" />

    <main class="container match-layout">
      <ContextoPartido :introduccion="perfil.personalizar(datosPartido.contextoInicial)" :historial="historial" />

      <div class="match-grid">
        <PizarraJugada ref="pizarra" :acto="actoActual" :bloqueada="bloqueada" @confirmar="confirmarJugada" />

        <aside class="match-side">
          <PantallaDirecto
            :imagen="actoActual.imagen"
            :texto-alternativo="actoActual.titulo"
            :rotulo="`Maracaná · ${minutoVisible}`"
            :altura="460"
          />
        </aside>
      </div>
    </main>

    <Transition name="whistle">
      <div v-if="pitidoFinal" class="final-whistle" role="status">
        <span class="whistle-tag">Pitido final</span>
        <span class="whistle-score">{{ marcadorVisible }}</span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.match-layout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.match-grid {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.match-side {
  position: sticky;
  top: 6.5rem;
}

.final-whistle {
  position: fixed;
  left: 50%;
  bottom: 2.5rem;
  z-index: 150;
  display: flex;
  align-items: stretch;
  transform: translateX(-50%);
  font-family: var(--font-display);
  text-transform: uppercase;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
  border-top: 3px solid var(--gold);
}

.whistle-tag {
  display: flex;
  align-items: center;
  padding: 0.9rem 2rem 0.9rem 1.4rem;
  background: var(--gold);
  color: var(--bg-stadium);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  clip-path: var(--cut-tag);
}

.whistle-score {
  display: flex;
  align-items: center;
  padding: 0 1.6rem;
  background: var(--bg-stadium);
  color: var(--text-main);
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  white-space: nowrap;
}

.whistle-enter-active {
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.whistle-enter-from {
  opacity: 0;
  transform: translate(-50%, 40px);
}

@media (max-width: 960px) {
  .match-grid {
    grid-template-columns: 1fr;
  }

  .match-side {
    position: static;
    order: -1;
  }
}

@media (max-width: 560px) {
  .whistle-tag {
    font-size: 1rem;
    padding: 0.7rem 1.4rem 0.7rem 1rem;
  }

  .whistle-score {
    font-size: 1.15rem;
    padding: 0 1rem;
  }
}
</style>
