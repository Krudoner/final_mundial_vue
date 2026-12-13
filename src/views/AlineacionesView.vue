<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import BarraMarcador from '../components/BarraMarcador.vue';
import TablaEstadisticas from '../components/TablaEstadisticas.vue';
import { datosPartido } from '../data/datosPartido';
import { useJugadorStore } from '../stores/jugador';
import { gestorAudio } from '../utils/gestorAudio';

const enrutador = useRouter();
const perfil = useJugadorStore();
const himnoActual = ref('Francia (La Marsellesa)');
let temporizadorHimno = null;

const equipos = [
  { clave: 'bra', condicion: 'Local', datos: datosPartido.equipos.local },
  { clave: 'fra', condicion: 'Visitante', datos: datosPartido.equipos.visitante }
];

onMounted(() => {
  gestorAudio.reproducirMusica('himnoFrancia', 800);
  temporizadorHimno = setTimeout(() => {
    himnoActual.value = 'Brasil (Hino Nacional Brasileiro)';
    gestorAudio.reproducirMusica('himnoBrasil', 1000);
  }, 14000);
});

onUnmounted(() => {
  if (temporizadorHimno) clearTimeout(temporizadorHimno);
});

const cambiarHimno = (equipo) => {
  if (temporizadorHimno) clearTimeout(temporizadorHimno);
  if (equipo === 'fra') {
    himnoActual.value = 'Francia (La Marsellesa)';
    gestorAudio.reproducirMusica('himnoFrancia', 500);
  } else {
    himnoActual.value = 'Brasil (Hino Nacional Brasileiro)';
    gestorAudio.reproducirMusica('himnoBrasil', 500);
  }
};

const empezarPartido = () => {
  if (temporizadorHimno) clearTimeout(temporizadorHimno);
  gestorAudio.reproducirEfecto('silbatoInicial');
  gestorAudio.reproducirMusica('ambiente', 1200);
  enrutador.push('/partido');
};
</script>

<template>
  <div class="page-wrapper">
    <BarraMarcador minuto="Ceremonia previa" marcador="BRA 0 - 0 FRA" mostrar-marcador />

    <main class="container lineup-layout">
      <section class="panel-card anthem">
        <div class="anthem-info">
          <div class="eq" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          <div>
            <span class="anthem-label">Protocolo FIFA · Sonando ahora</span>
            <h2 class="anthem-name">{{ himnoActual }}</h2>
          </div>
        </div>

        <div class="anthem-controls">
          <button type="button" class="btn btn-fra btn-sm" @click="cambiarHimno('fra')">
            <span class="flag flag-fra"></span> Himno Francia
          </button>
          <button type="button" class="btn btn-bra btn-sm" @click="cambiarHimno('bra')">
            <span class="flag flag-bra"></span> Himno Brasil
          </button>
          <button type="button" class="btn btn-pitch" @click="empezarPartido">Pitido inicial</button>
        </div>
      </section>

      <section class="teams">
        <div v-for="equipo in equipos" :key="equipo.clave" class="panel-card team" :class="`team-${equipo.clave}`">
          <header class="team-header">
            <div>
              <span class="team-tag">{{ equipo.condicion }} · {{ equipo.datos.formacion }}</span>
              <h3 class="team-title">
                <span class="flag" :class="`flag-${equipo.clave}`"></span>
                {{ equipo.datos.nombre }}
              </h3>
            </div>
            <span class="coach">DT · {{ equipo.datos.entrenador }}</span>
          </header>

          <ul class="players">
            <li
              v-for="jugador in equipo.datos.alineacion"
              :key="jugador.dorsal"
              class="player"
              :class="{ 'player-star': jugador.protagonista }"
            >
              <span class="player-num">{{ jugador.dorsal }}</span>
              <span class="player-name">{{ perfil.personalizar(jugador.nombre) }}<span v-if="jugador.protagonista" class="you-tag">Tú</span></span>
              <span class="player-pos">{{ jugador.posicion }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section class="panel-card">
        <h3 class="section-heading">Comparativa estadística camino a la final</h3>
        <TablaEstadisticas :estadisticas="datosPartido.estadisticasPrevias" mostrar-barras />
      </section>
    </main>
  </div>
</template>

<style scoped>
.lineup-layout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.anthem {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.75rem;
}

.anthem-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.eq {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: 44px;
  height: 44px;
  padding: 8px;
  background: var(--steel-700);
  border: 1px solid var(--border-gold);
}

.eq span {
  flex: 1;
  background: var(--gold);
  animation: eq 0.9s ease-in-out infinite alternate;
}

.eq span:nth-child(2) { animation-delay: -0.3s; }
.eq span:nth-child(3) { animation-delay: -0.6s; }
.eq span:nth-child(4) { animation-delay: -0.15s; }

.anthem-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
}

.anthem-name {
  font-size: 1.3rem;
}

.anthem-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.teams {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
}

.team-bra { border-top-color: var(--brazil); }
.team-fra { border-top-color: var(--france); }

.team-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 1rem;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-steel);
}

.team-tag {
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.team-bra .team-tag { color: var(--brazil); }
.team-fra .team-tag { color: var(--france-light); }

.team-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.4rem;
  margin-top: 0.2rem;
}

.coach {
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: var(--steel-700);
  color: var(--text-muted);
  padding: 0.3rem 0.7rem;
  white-space: nowrap;
}

.players {
  list-style: none;
}

.player {
  display: grid;
  grid-template-columns: 40px 1fr auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.45rem 0.5rem;
  border-bottom: 1px solid var(--border-steel);
  font-size: 0.95rem;
}

.player-num {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  text-align: right;
}

.team-bra .player-num { color: var(--brazil); }
.team-fra .player-num { color: var(--france-light); }

.player-star {
  background: linear-gradient(90deg, rgba(250, 204, 21, 0.18), transparent);
  box-shadow: inset 3px 0 0 var(--brazil);
  color: var(--brazil);
  font-weight: 700;
}

.you-tag {
  margin-left: 0.5rem;
  padding: 0.05rem 0.85rem 0.05rem 0.45rem;
  font-family: var(--font-display);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--brazil);
  color: var(--bg-stadium);
  clip-path: var(--cut-tag);
}

.player-pos {
  font-family: var(--font-display);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  background: var(--steel-700);
  color: var(--text-muted);
  padding: 0.15rem 0.5rem;
  min-width: 42px;
  text-align: center;
}

@keyframes eq {
  from { height: 20%; }
  to { height: 100%; }
}
</style>
