<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import BarraMarcador from '../components/BarraMarcador.vue';
import FormularioNombre from '../components/FormularioNombre.vue';
import TablaEstadisticas from '../components/TablaEstadisticas.vue';
import { datosPartido } from '../data/datosPartido';
import { useJugadorStore } from '../stores/jugador';
import { gestorAudio } from '../utils/gestorAudio';

const enrutador = useRouter();
const jugador = useJugadorStore();

const reglas = [
  'Escribe el nombre de tu jugador: serás el dorsal 10 de Brasil.',
  'Escucha los himnos nacionales y revisa las alineaciones históricas y estadísticas previas.',
  'Lee la crónica del partido y arrastra cada ficha táctica exclusivamente a su hueco.',
  'Pulsa CONFIRMAR JUGADA para avanzar. Si queda algún hueco vacío o incorrecto, se marcará en rojo.',
  'Al final tu puntuación entra en el ranking. Si empatas a puntos, gana quien haya jugado más rápido.'
];

onMounted(() => {
  gestorAudio.reproducirMusicaInicio();
});

const entrarAlEstadio = (nombre) => {
  jugador.guardarNombre(nombre);
  enrutador.push('/alineaciones');
};
</script>

<template>
  <div class="page-wrapper">
    <BarraMarcador />

    <main class="container home-layout">
      <section class="panel-card hero">
        <div class="hero-logo">
          <img src="/img/logo.webp" alt="Logo Final del Mundo" />
        </div>
        <span class="kicker">Edición histórica · Drag &amp; Drop</span>
        <h1 class="hero-title">Bienvenido a la<br /><span class="text-brazil">Final del Mundo</span></h1>

        <div class="matchup">
          <div class="matchup-team team-bra">
            <span class="flag flag-bra"></span>
            <span>Brasil</span>
          </div>
          <span class="matchup-vs">VS</span>
          <div class="matchup-team team-fra">
            <span>Francia</span>
            <span class="flag flag-fra"></span>
          </div>
        </div>

        <p class="hero-desc">
          Ponte el dorsal <strong class="text-brazil">10 de Brasil</strong> junto a Pelé, Ronaldo y Ronaldinho
          para enfrentarte a la Francia de Zidane, Platini y Mbappé. Tus decisiones en el césped decidirán el campeón.
        </p>

        <FormularioNombre :nombre-inicial="jugador.nombre" @empezar="entrarAlEstadio" />
      </section>

      <div class="home-side">
        <section class="panel-card">
          <h3 class="section-heading">Cómo jugar</h3>
          <ol class="rules">
            <li v-for="(regla, indice) in reglas" :key="indice" class="rule">
              <span class="rule-num">{{ indice + 1 }}</span>
              <span>{{ regla }}</span>
            </li>
          </ol>
        </section>

        <section class="panel-card">
          <h3 class="section-heading">Camino a la final</h3>
          <TablaEstadisticas :estadisticas="datosPartido.estadisticasPrevias" mostrar-barras />
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.home-layout {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.home-side {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.hero {
  padding: 2.5rem 2.25rem;
  overflow: hidden;
}

.hero::after {
  content: '';
  position: absolute;
  right: -60px;
  bottom: -60px;
  width: 220px;
  height: 220px;
  background: linear-gradient(135deg, transparent 50%, rgba(212, 175, 55, 0.12) 50%);
  pointer-events: none;
}

.hero-title {
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  margin: 1.1rem 0 1.5rem;
}

.matchup {
  display: flex;
  align-items: stretch;
  margin-bottom: 1.5rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.matchup-team {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.6rem 1.1rem;
  background: var(--steel-700);
}

.team-bra {
  border-left: 6px solid var(--brazil);
  color: var(--brazil);
}

.team-fra {
  border-right: 6px solid var(--france);
  color: var(--france-light);
}

.matchup-vs {
  display: flex;
  align-items: center;
  padding: 0 0.85rem;
  background: var(--gold);
  color: var(--bg-stadium);
  font-size: 0.95rem;
}

.hero-desc {
  color: var(--text-soft);
  font-size: 1.05rem;
  margin-bottom: 2rem;
  max-width: 54ch;
}

.rules {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.rule {
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
  color: var(--text-soft);
  font-size: 0.95rem;
}

.rule-num {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  font-family: var(--font-display);
  font-weight: 700;
  background: var(--gold);
  color: var(--bg-stadium);
  clip-path: var(--cut-sm);
}

@media (max-width: 960px) {
  .home-layout {
    grid-template-columns: 1fr;
  }
}

.hero-logo {
  position: absolute;
  top: 1.75rem;
  right: 1.75rem;
  width: 120px;
  height: 120px;
  padding: 3px;
  background: linear-gradient(135deg, var(--brazil) 0%, var(--gold) 50%, #8A6A12 100%);
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  filter: drop-shadow(0 0 26px rgba(56, 189, 248, 0.45));
  animation: logoFloat 5s ease-in-out infinite;
}

.hero-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.5);
  background: #0B2540;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
}

.hero-title {
  padding-right: 130px;
}

@keyframes logoFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@media (max-width: 560px) {
  .hero {
    padding: 1.75rem 1.25rem;
  }

  .hero-logo {
    position: static;
    width: 84px;
    height: 84px;
    margin-bottom: 1rem;
  }

  .hero-title {
    padding-right: 0;
  }

  .matchup {
    font-size: 1rem;
  }
}
</style>
