<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { gestorAudio } from '../utils/gestorAudio';

const props = defineProps({
  acto: { type: Object, required: true },
  bloqueada: { type: Boolean, default: false }
});

const emit = defineEmits(['confirmar']);

const fichasColocadas = ref({ 1: null, 2: null, 3: null });
const erroresHuecos = ref({ 1: false, 2: false, 3: false });
const mensajeAviso = ref('');
const fichaArrastrada = ref(null);

const caracteresVisibles = ref(0);
const escribiendo = ref(false);
let temporizadorEscritura = null;

const longitudTotal = computed(() => {
  const acto = props.acto;
  return acto.fragmentos.join('').length + acto.textoFinal.length;
});

const empezarEscritura = () => {
  if (temporizadorEscritura) clearInterval(temporizadorEscritura);
  caracteresVisibles.value = 0;
  escribiendo.value = true;

  temporizadorEscritura = setInterval(() => {
    if (caracteresVisibles.value < longitudTotal.value) {
      caracteresVisibles.value += 1;
    } else {
      escribiendo.value = false;
      clearInterval(temporizadorEscritura);
    }
  }, 36);
};

const saltarEscritura = () => {
  if (temporizadorEscritura) clearInterval(temporizadorEscritura);
  caracteresVisibles.value = longitudTotal.value;
  escribiendo.value = false;
};

// const barajar = (lista) => {
//   const copia = [...lista];
//   for (let i = copia.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [copia[i], copia[j]] = [copia[j], copia[i]];
//   }
//   return copia;
// };

const huecosEnPantalla = computed(() =>
  props.acto.huecos.map((hueco) => ({
    ...hueco,
    opciones: hueco.opciones
    // opciones: barajar(hueco.opciones)
  }))
);

const longitudHasta = (indice) => {
  let longitud = 0;
  for (let i = 0; i < indice; i++) {
    longitud += props.acto.fragmentos[i].length;
  }
  return longitud;
};

const fragmentoVisible = (indice) => {
  const disponibles = Math.max(0, caracteresVisibles.value - longitudHasta(indice));
  return props.acto.fragmentos[indice].slice(0, disponibles);
};

const huecoVisible = (indice) => caracteresVisibles.value >= longitudHasta(indice + 1);

const textoFinalVisible = computed(() => {
  const disponibles = Math.max(0, caracteresVisibles.value - longitudHasta(props.acto.fragmentos.length));
  return props.acto.textoFinal.slice(0, disponibles);
});

const alEmpezarArrastre = (evento, opcion) => {
  try {
    fichaArrastrada.value = opcion;
    evento.dataTransfer.effectAllowed = 'move';
    evento.dataTransfer.setData('application/json', JSON.stringify(opcion));
  } catch (error) {
    console.error('[Arrastre] Error al empezar a arrastrar:', error);
  }
};

const alSoltar = (evento, huecoDestino) => {
  evento.preventDefault();
  mensajeAviso.value = '';

  try {
    let ficha = fichaArrastrada.value;
    if (!ficha) {
      const datos = evento.dataTransfer.getData('application/json');
      if (datos) ficha = JSON.parse(datos);
    }

    if (!ficha || typeof ficha.hueco !== 'number') {
      throw new Error('La ficha arrastrada no es válida.');
    }

    if (ficha.hueco !== huecoDestino) {
      erroresHuecos.value[huecoDestino] = true;
      gestorAudio.reproducirEfecto('fallo');
      mensajeAviso.value = `Esa opción pertenece al Hueco ${ficha.hueco}, no al Hueco ${huecoDestino}.`;
      setTimeout(() => {
        erroresHuecos.value[huecoDestino] = false;
      }, 1200);
      return;
    }

    fichasColocadas.value[huecoDestino] = ficha;
    erroresHuecos.value[huecoDestino] = false;
  } catch (error) {
    console.error('[Soltar] Error al colocar la ficha:', error);
    mensajeAviso.value = 'Error al colocar la opción. Inténtalo de nuevo.';
  } finally {
    fichaArrastrada.value = null;
  }
};

const limpiarHuecos = () => {
  fichasColocadas.value = { 1: null, 2: null, 3: null };
  erroresHuecos.value = { 1: false, 2: false, 3: false };
  mensajeAviso.value = '';
};

const estaColocada = (idOpcion) => {
  return Object.values(fichasColocadas.value).some((ficha) => ficha && ficha.id === idOpcion);
};

const confirmarJugada = () => {
  let hayError = false;

  for (const hueco of [1, 2, 3]) {
    const ficha = fichasColocadas.value[hueco];
    if (!ficha || ficha.hueco !== hueco) {
      erroresHuecos.value[hueco] = true;
      hayError = true;
    } else {
      erroresHuecos.value[hueco] = false;
    }
  }

  if (hayError) {
    gestorAudio.reproducirEfecto('fallo');
    mensajeAviso.value = 'Debes completar correctamente los 3 huecos antes de continuar.';
    return;
  }

  emit('confirmar', [fichasColocadas.value[1], fichasColocadas.value[2], fichasColocadas.value[3]]);
};

const mostrarAviso = (mensaje) => {
  mensajeAviso.value = mensaje;
};

watch(
  () => props.acto.id,
  () => {
    limpiarHuecos();
    empezarEscritura();
  }
);

onMounted(() => {
  empezarEscritura();
});

onUnmounted(() => {
  if (temporizadorEscritura) clearInterval(temporizadorEscritura);
});

defineExpose({ mostrarAviso });
</script>

<template>
  <section class="panel-card board">
    <header class="board-header">
      <div>
        <span class="kicker">{{ acto.minuto }}</span>
        <h2 class="board-title">{{ acto.titulo }}</h2>
      </div>
      <button v-if="escribiendo" type="button" class="btn btn-ghost btn-sm" @click="saltarEscritura">
        Mostrar texto completo
      </button>
    </header>

    <div class="story-box">
      <p class="story-meta"><strong>Minuto {{ acto.minuto }}</strong> Maracaná · Crónica en directo</p>
      <p class="story-paragraph">
        <template v-for="(fragmento, indice) in acto.fragmentos" :key="indice">
          <span>{{ fragmentoVisible(indice) }}</span>
          <span
            v-if="huecoVisible(indice)"
            class="drop-zone"
            :class="{
              'drop-filled': fichasColocadas[indice + 1],
              'drop-error animate-shake': erroresHuecos[indice + 1]
            }"
            @dragover.prevent
            @drop="alSoltar($event, indice + 1)"
          >
            <span class="drop-index">{{ indice + 1 }}</span>
            {{ fichasColocadas[indice + 1] ? fichasColocadas[indice + 1].texto : 'arrastra aquí' }}
          </span>
        </template>
        <span>{{ textoFinalVisible }}</span>
        <span v-if="escribiendo" class="caret"></span>
      </p>
    </div>

    <div v-if="mensajeAviso" class="feedback animate-shake" role="alert">
      {{ mensajeAviso }}
    </div>

    <div class="options" :class="{ 'options-locked': bloqueada }">
      <p class="options-hint">
        {{ escribiendo ? 'Los huecos se abren según avanza la narración · ya puedes ir arrastrando' : 'Fichas tácticas · arrastra cada una a su hueco' }}
      </p>

      <div
        v-for="(hueco, indice) in huecosEnPantalla"
        :key="hueco.id"
        class="gap-group"
        :class="{ 'gap-locked': !huecoVisible(indice) }"
      >
        <span class="gap-label"><span class="gap-num">{{ hueco.id }}</span>{{ hueco.etiqueta }}</span>
        <div class="chips-row">
          <div
            v-for="opcion in hueco.opciones"
            :key="opcion.id"
            class="chip"
            :class="{ 'chip-used': estaColocada(opcion.id) }"
            :draggable="huecoVisible(indice) && !bloqueada && !estaColocada(opcion.id)"
            @dragstart="alEmpezarArrastre($event, opcion)"
          >
            <span class="chip-grip"></span>{{ opcion.texto }}
          </div>
        </div>
      </div>
    </div>

    <footer class="board-actions">
      <button type="button" class="btn btn-ghost" :disabled="bloqueada" @click="limpiarHuecos">
        Limpiar
      </button>
      <button type="button" class="btn btn-pitch" :disabled="escribiendo || bloqueada" @click="confirmarJugada">
        Confirmar jugada
      </button>
    </footer>
  </section>
</template>

<style scoped>
.board-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.board-title {
  margin-top: 0.6rem;
  font-size: clamp(1.25rem, 2.4vw, 1.6rem);
  color: var(--text-main);
}

.story-box {
  position: relative;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, rgba(255, 255, 255, 0) 100%), var(--bg-stadium);
  border-top: 1px solid var(--border-gold);
  border-bottom: 1px solid var(--border-steel);
  padding: 1.6rem 2rem 1.8rem;
  margin-bottom: 1.25rem;
  min-height: 180px;
}

.story-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.story-meta::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border-steel);
}

.story-meta strong {
  color: var(--gold);
  font-weight: 600;
}

.story-paragraph {
  max-width: 68ch;
  font-family: var(--font-read);
  font-size: 1.14rem;
  line-height: 2;
  color: #DCE3EC;
}

.caret {
  display: inline-block;
  width: 2px;
  height: 1.15em;
  margin-left: 2px;
  vertical-align: text-bottom;
  background: var(--gold);
  animation: caretBlink 0.8s steps(2, start) infinite;
}

.drop-zone {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 150px;
  padding: 0 0.6rem 0 0.3rem;
  margin: 0 0.25rem;
  border-bottom: 2px dashed rgba(203, 213, 225, 0.4);
  background: rgba(255, 255, 255, 0.04);
  font-family: var(--font-body);
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.75;
  vertical-align: baseline;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.drop-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.15rem;
  height: 1.15rem;
  font-family: var(--font-display);
  font-size: 0.7rem;
  font-weight: 600;
  border: 1px solid var(--border-gold);
  color: var(--gold);
}

.drop-zone:hover {
  border-bottom-color: var(--gold);
  background: rgba(212, 175, 55, 0.06);
}

.drop-filled {
  border-bottom: 2px solid var(--gold-bright);
  background: rgba(212, 175, 55, 0.1);
  font-family: var(--font-read);
  font-size: 1em;
  font-weight: 600;
  color: var(--text-main);
}

.drop-filled .drop-index {
  background: var(--gold);
  border-color: var(--gold);
  color: var(--bg-stadium);
}

.drop-error {
  border-bottom: 2px solid var(--alert) !important;
  background: rgba(239, 68, 68, 0.14) !important;
  color: #FECACA !important;
}

.drop-error .drop-index {
  background: var(--alert);
  border-color: var(--alert);
  color: #FFFFFF;
}

.feedback {
  background: rgba(239, 68, 68, 0.14);
  border-left: 4px solid var(--alert);
  color: #FECACA;
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.gap-locked {
  opacity: 0.35;
  pointer-events: none;
}

.drop-zone {
  animation: dropIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes dropIn {
  from { opacity: 0; transform: scale(0.7); }
  to { opacity: 1; transform: scale(1); }
}

.options-locked {
  opacity: 0.4;
  pointer-events: none;
}

.options-hint {
  font-family: var(--font-display);
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 0.85rem;
}

.gap-group {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-steel);
  padding: 0.85rem 1rem;
  margin-bottom: 0.7rem;
}

.gap-label {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.6rem;
}

.gap-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: var(--gold);
  color: var(--bg-stadium);
  font-weight: 700;
  clip-path: var(--cut-sm);
}

.chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  background: linear-gradient(135deg, #1D4ED8 0%, var(--france) 100%);
  color: #FFFFFF;
  padding: 0.5rem 1rem 0.5rem 0.7rem;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: grab;
  user-select: none;
  clip-path: var(--cut-sm);
  transition: transform 0.15s ease, opacity 0.2s ease, filter 0.15s ease;
}

.chip:hover:not(.chip-used) {
  transform: translateY(-2px);
  filter: brightness(1.15);
}

.chip:active {
  cursor: grabbing;
}

.chip-grip {
  width: 6px;
  height: 14px;
  background-image: radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1.5px);
  background-size: 3px 3px;
}

.chip-used {
  opacity: 0.25;
  cursor: not-allowed;
  text-decoration: line-through;
  filter: grayscale(1);
}

.board-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-steel);
}

@keyframes caretBlink {
  to { visibility: hidden; }
}

@media (max-width: 560px) {
  .board-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .board-actions {
    justify-content: stretch;
  }

  .board-actions .btn {
    flex: 1;
  }
}
</style>
