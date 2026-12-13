<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { useJugadorStore } from '../stores/jugador';
import { gestorAudio } from '../utils/gestorAudio';

const props = defineProps({
  marcador: { type: String, default: 'BRA 0 - 1 FRA' },
  minuto: { type: String, default: "45'" },
  mostrarMarcador: { type: Boolean, default: false }
});

const enrutador = useRouter();
const perfil = useJugadorStore();
const silenciado = ref(gestorAudio.silenciado);

const marcadorDesglosado = computed(() => {
  const partes = props.marcador.match(/^\s*(\S+)\s+(\d+)\s*-\s*(\d+)\s+(\S+)\s*$/);
  if (!partes) return null;
  return { local: partes[1], golesLocal: partes[2], golesVisitante: partes[3], visitante: partes[4] };
});

const destello = ref(false);
let temporizadorDestello = null;

watch(
  () => props.marcador,
  (nuevo, anterior) => {
    if (!anterior || nuevo === anterior) return;
    destello.value = false;
    clearTimeout(temporizadorDestello);
    requestAnimationFrame(() => {
      destello.value = true;
      temporizadorDestello = setTimeout(() => {
        destello.value = false;
      }, 2200);
    });
  }
);

onUnmounted(() => {
  clearTimeout(temporizadorDestello);
});

const alternarSonido = () => {
  silenciado.value = gestorAudio.alternarSilencio();
};

const recargarPagina = () => {
  gestorAudio.pararTodo();
  sessionStorage.removeItem('resultadoFinal');
  window.location.href = import.meta.env.BASE_URL;
};

const reiniciarPartido = () => {
  gestorAudio.pararTodo();
  sessionStorage.removeItem('resultadoFinal');
  enrutador.push('/');
};
</script>

<template>
  <header class="broadcast-bar">
    <div class="container bar-inner">
      <div class="brand">
        <button type="button" class="brand-logo" title="Volver al inicio" @click="recargarPagina">
          <img src="/img/logo.webp" alt="Logo Final del Mundo" />
        </button>
        <div class="brand-text">
          <span class="brand-tag">Final Copa del Mundo · Leyendas</span>
          <span class="brand-title">Brasil vs Francia · Maracaná</span>
        </div>
      </div>

      <div v-if="mostrarMarcador" class="scoreboard" :class="{ 'score-flash': destello }" aria-live="polite">
        <template v-if="marcadorDesglosado">
          <span class="team-stripe stripe-bra"></span>
          <span class="team-code">{{ marcadorDesglosado.local }}</span>
          <span class="goals">{{ marcadorDesglosado.golesLocal }}</span>
          <span class="goals-divider"></span>
          <span class="goals">{{ marcadorDesglosado.golesVisitante }}</span>
          <span class="team-code">{{ marcadorDesglosado.visitante }}</span>
          <span class="team-stripe stripe-fra"></span>
        </template>
        <span v-else class="score-raw">{{ marcador }}</span>
        <span class="clock">{{ minuto }}</span>
      </div>

      <div class="controls">
        <span v-if="perfil.tieneNombre" class="player-chip" :title="perfil.nombre">
          <span class="chip-number">10</span>
          <span class="chip-name">{{ perfil.nombre }}</span>
        </span>
        <RouterLink to="/ranking" class="ctrl-btn">Ranking</RouterLink>
        <button type="button" class="ctrl-btn" :class="{ 'ctrl-muted': silenciado }" @click="alternarSonido">
          <span class="ctrl-indicator"></span>
          {{ silenciado ? 'Silencio' : 'Sonido TV' }}
        </button>
        <button type="button" class="ctrl-btn ctrl-restart" @click="reiniciarPartido">
          Reiniciar
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.broadcast-bar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(90deg, #03050A 0%, #0B1220 50%, #03050A 100%);
  border-bottom: 2px solid var(--gold);
  padding: 0.75rem 0;
  margin-bottom: 2rem;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.8);
}

.bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.brand-logo {
  position: relative;
  width: 58px;
  height: 58px;
  flex-shrink: 0;
  display: block;
  padding: 2px;
  border: none;
  cursor: pointer;
  background: linear-gradient(135deg, var(--brazil) 0%, var(--gold) 50%, #8A6A12 100%);
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  filter: drop-shadow(0 0 12px rgba(56, 189, 248, 0.35));
}

.brand-logo:focus-visible {
  outline: 2px solid var(--brazil);
  outline-offset: 2px;
}

.brand-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.5);
  background: #0B2540;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  transition: transform 0.4s ease;
}

.brand:hover .brand-logo img {
  transform: scale(1.62) rotate(-8deg);
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-tag {
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold);
}

.brand-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  line-height: 1.15;
}

.scoreboard {
  display: flex;
  align-items: stretch;
  height: 44px;
  background: var(--bg-stadium);
  border: 1px solid var(--border-gold);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.65);
  font-family: var(--font-display);
}

.score-flash {
  animation: scoreFlash 0.55s ease-in-out 4;
}

.score-flash .goals {
  animation: goalsFlash 0.55s ease-in-out 4;
}

@keyframes scoreFlash {
  0%, 100% { box-shadow: 0 6px 22px rgba(0, 0, 0, 0.65); border-color: var(--border-gold); }
  50% { box-shadow: 0 0 34px rgba(250, 204, 21, 0.85); border-color: var(--brazil); }
}

@keyframes goalsFlash {
  0%, 100% { background: var(--text-main); }
  50% { background: var(--brazil); }
}

.team-stripe {
  width: 8px;
}

.stripe-bra {
  background: linear-gradient(180deg, var(--brazil) 0 50%, var(--brazil-green) 50% 100%);
}

.stripe-fra {
  background: linear-gradient(180deg, var(--france) 0 33.3%, #FFFFFF 33.3% 66.6%, var(--france-red) 66.6% 100%);
}

.team-code {
  display: flex;
  align-items: center;
  padding: 0 0.9rem;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  background: var(--steel-700);
}

.goals {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 38px;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--bg-stadium);
  background: var(--text-main);
}

.goals-divider {
  width: 2px;
  background: var(--steel-600);
}

.score-raw {
  display: flex;
  align-items: center;
  padding: 0 1.1rem;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.clock {
  display: flex;
  align-items: center;
  padding: 0 0.9rem;
  background: var(--gold);
  color: var(--bg-stadium);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.controls {
  display: flex;
  gap: 0.5rem;
}

.ctrl-btn {
  display: inline-flex;
  text-decoration: none;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-soft);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 0.5rem 0.95rem;
  cursor: pointer;
  clip-path: var(--cut-sm);
  transition: border-color 0.15s ease, color 0.15s ease;
}

.ctrl-btn:hover {
  border-color: var(--gold);
  color: var(--gold-bright);
}

.ctrl-indicator {
  width: 8px;
  height: 8px;
  background: var(--pitch);
  box-shadow: 0 0 8px var(--pitch);
}

.ctrl-muted .ctrl-indicator {
  background: var(--alert);
  box-shadow: 0 0 8px var(--alert);
}

.player-chip {
  display: inline-flex;
  align-items: stretch;
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border: 1px solid rgba(250, 204, 21, 0.4);
}

.chip-number {
  display: flex;
  align-items: center;
  padding: 0 0.5rem;
  font-weight: 700;
  background: var(--brazil);
  color: #14532D;
}

.chip-name {
  display: flex;
  align-items: center;
  max-width: 130px;
  padding: 0 0.7rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.85rem;
  color: var(--brazil);
}

.ctrl-btn.router-link-exact-active {
  border-color: var(--gold);
  color: var(--gold-bright);
}

.ctrl-restart:hover {
  border-color: var(--alert);
  color: #FCA5A5;
}

@media (max-width: 720px) {
  .broadcast-bar {
    position: static;
  }

  .bar-inner {
    justify-content: center;
  }
}
</style>
