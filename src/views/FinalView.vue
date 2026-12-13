<script setup>
import { ref, computed, onMounted } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import BarraMarcador from '../components/BarraMarcador.vue';
import TablaEstadisticas from '../components/TablaEstadisticas.vue';
import { datosPartido } from '../data/datosPartido';
import { useJugadorStore } from '../stores/jugador';
import { useRankingStore } from '../stores/ranking';
import { gestorAudio } from '../utils/gestorAudio';

const enrutador = useRouter();
const perfil = useJugadorStore();
const ranking = useRankingStore();
const resultado = ref({ esCampeon: true, puntosTotales: 0, historial: [] });
const cronicaAbierta = ref(false);

const desenlace = computed(() => {
  return resultado.value.esCampeon ? datosPartido.finales.campeon : datosPartido.finales.subcampeon;
});

const estadisticasFinales = computed(() =>
  desenlace.value.estadisticas.map((fila) => ({ ...fila, brasil: perfil.personalizar(fila.brasil) }))
);

const posicionRanking = computed(() => ranking.posicionDe(resultado.value.idRanking));

const medallaRanking = computed(() => {
  const medallas = ['oro', 'plata', 'bronce'];
  const medalla = medallas[(posicionRanking.value || 0) - 1];
  return medalla ? `/img/medalla-${medalla}.png` : null;
});

const golesBrasil = computed(() => (resultado.value.esCampeon ? 2 : 1));
const golesFrancia = computed(() => (resultado.value.esCampeon ? 1 : 2));

const coloresConfeti = ['#FACC15', '#D4AF37', '#00E676', '#FFFFFF', '#16A34A', '#F5D76E'];
const confeti = Array.from({ length: 80 }, (_, indice) => ({
  id: indice,
  estilo: {
    left: `${Math.random() * 100}%`,
    width: `${6 + Math.random() * 8}px`,
    height: `${10 + Math.random() * 12}px`,
    background: coloresConfeti[indice % coloresConfeti.length],
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3.5 + Math.random() * 3.5}s`,
    '--giro': `${Math.random() > 0.5 ? 1 : -1}`
  }
}));

onMounted(() => {
  try {
    const guardado = sessionStorage.getItem('resultadoFinal');
    if (guardado) {
      resultado.value = JSON.parse(guardado);
    }
    gestorAudio.reproducirMusica(resultado.value.esCampeon ? 'campeones' : 'derrota', 1200);
  } catch (error) {
    console.error('[Final] Error al leer el resultado:', error);
  }
});

const volverAJugar = () => {
  gestorAudio.pararTodo();
  sessionStorage.removeItem('resultadoFinal');
  enrutador.push('/');
};
</script>

<template>
  <div class="page-wrapper" :class="resultado.esCampeon ? 'result-win' : 'result-lose'">
    <BarraMarcador
      :marcador="`BRA ${golesBrasil} - ${golesFrancia} FRA`"
      minuto="Final"
      mostrar-marcador
    />

    <main class="container ending-layout">
      <section class="podium">
        <div class="podium-bg" :style="{ backgroundImage: `url(${desenlace.imagen})` }"></div>
        <div class="podium-shade"></div>
        <div v-if="resultado.esCampeon" class="podium-rays"></div>
        <div v-if="resultado.esCampeon" class="confetti" aria-hidden="true">
          <span v-for="pieza in confeti" :key="pieza.id" class="confetti-piece" :style="pieza.estilo"></span>
        </div>

        <div class="podium-content">
          <div class="podium-logo">
            <img src="/img/logo.webp" alt="" />
          </div>

          <div class="podium-player">
            <span class="player-number">10</span>
            <span class="player-name">{{ perfil.nombre }}</span>
          </div>

          <span class="podium-kicker">Final Copa del Mundo · Maracaná</span>
          <h1 class="podium-title">{{ perfil.personalizar(desenlace.distintivo) }}</h1>

          <div class="podium-score">
            <span class="ps-stripe ps-bra"></span>
            <span class="ps-team">BRA</span>
            <span class="ps-goals" :class="{ 'ps-winner': resultado.esCampeon }">{{ golesBrasil }}</span>
            <span class="ps-goals" :class="{ 'ps-winner': !resultado.esCampeon }">{{ golesFrancia }}</span>
            <span class="ps-team">FRA</span>
            <span class="ps-stripe ps-fra"></span>
          </div>

          <p class="podium-sub">{{ perfil.personalizar(desenlace.subtitulo) }}</p>

          <div class="podium-actions">
            <div class="podium-points">
              <span class="pp-label">Valoración</span>
              <span class="pp-value">{{ resultado.puntosTotales }}<small>/{{ datosPartido.reglasPartido.puntosMaximos }}</small></span>
            </div>
            <RouterLink to="/ranking" class="btn btn-ghost btn-lg">
              Ranking<span v-if="posicionRanking"> · {{ posicionRanking }}º</span>
            </RouterLink>
            <button type="button" class="btn btn-gold btn-lg" @click="volverAJugar">Volver a jugar</button>
          </div>

          <p v-if="medallaRanking" class="ranking-note note-podium">
            <img :src="medallaRanking" alt="" class="note-medal" />
            ¡Estás en el podio del ranking!
          </p>
          <p v-else-if="posicionRanking && posicionRanking > 10" class="ranking-note">
            Has quedado {{ posicionRanking }}º: no has entrado en el top 10. ¡Tienes que hacerlo mejor!
          </p>
        </div>
      </section>

      <div class="ending-grid">
        <section class="panel-card">
          <h3 class="section-heading">Estadísticas del partido</h3>
          <TablaEstadisticas :estadisticas="estadisticasFinales" />
        </section>

        <section class="panel-card chronicle-panel">
          <h3 class="section-heading">{{ perfil.personalizar(desenlace.titulo) }}</h3>
          <p class="chronicle-lead">{{ perfil.personalizar(desenlace.descripcion) }}</p>

          <button type="button" class="btn btn-ghost btn-sm" @click="cronicaAbierta = !cronicaAbierta">
            {{ cronicaAbierta ? 'Ocultar crónica' : 'Ver crónica de tu partido' }}
          </button>

          <Transition name="cronica">
            <ol v-if="cronicaAbierta" class="chronicle">
              <li v-for="(acto, indice) in resultado.historial" :key="indice" class="chronicle-item">
                <span class="chronicle-min">{{ acto.minuto }}</span>
                <div class="chronicle-body">
                  <h4 v-if="acto.tituloActo" class="chronicle-act">{{ acto.tituloActo }}</h4>
                  <p class="chronicle-text">
                    <template v-for="(fragmento, indiceFragmento) in acto.fragmentos" :key="indiceFragmento">
                      <span>{{ fragmento }}</span>
                      <strong class="chosen-word">{{ acto.elecciones[indiceFragmento] }}</strong>
                    </template>
                    <span>{{ acto.textoFinal }}</span>
                  </p>
                  <span v-if="acto.consecuencia" class="chronicle-result">{{ acto.consecuencia }}</span>
                </div>
              </li>
            </ol>
          </Transition>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.ending-layout {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.podium {
  position: relative;
  min-height: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-top: 4px solid var(--gold);
  border-bottom: 4px solid var(--gold);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.85);
}

.podium-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.08);
  animation: slowZoom 18s ease-out forwards;
}

.podium-shade {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 70% at 50% 45%, rgba(5, 7, 12, 0.35) 0%, rgba(5, 7, 12, 0.88) 75%),
    linear-gradient(180deg, rgba(5, 7, 12, 0.3) 0%, rgba(5, 7, 12, 0.95) 100%);
}

.result-lose .podium-bg {
  filter: grayscale(0.85) brightness(0.7);
}

.result-lose .podium-shade {
  background:
    radial-gradient(ellipse 60% 70% at 50% 45%, rgba(15, 30, 70, 0.45) 0%, rgba(5, 7, 12, 0.92) 75%),
    linear-gradient(180deg, rgba(5, 7, 12, 0.4) 0%, rgba(5, 7, 12, 0.96) 100%);
}

.podium-rays {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 1600px;
  height: 1600px;
  margin: -800px 0 0 -800px;
  background: repeating-conic-gradient(from 0deg, rgba(250, 204, 21, 0.13) 0deg 6deg, transparent 6deg 18deg);
  mask-image: radial-gradient(circle, #000 0%, transparent 55%);
  animation: spin 40s linear infinite;
  pointer-events: none;
}

.confetti {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.confetti-piece {
  position: absolute;
  top: -30px;
  opacity: 0.9;
  animation-name: fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.podium-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3rem 1.5rem;
  animation: rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.podium-logo {
  width: 130px;
  height: 130px;
  padding: 3px;
  margin-bottom: 1.25rem;
  background: linear-gradient(135deg, var(--brazil) 0%, var(--gold) 50%, #8A6A12 100%);
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
  filter: drop-shadow(0 0 30px rgba(250, 204, 21, 0.6));
  animation: logoPop 0.8s 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
}

.podium-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.5);
  background: #0B2540;
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
}

.result-lose .podium-logo {
  background: linear-gradient(135deg, #CBD5E1 0%, #64748B 100%);
  filter: grayscale(0.7) drop-shadow(0 0 20px rgba(96, 165, 250, 0.35));
}

.podium-player {
  display: inline-flex;
  align-items: stretch;
  margin-bottom: 0.9rem;
  font-family: var(--font-display);
  text-transform: uppercase;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
}

.player-number {
  display: flex;
  align-items: center;
  padding: 0 0.8rem;
  font-size: 1.6rem;
  font-weight: 700;
  background: var(--brazil);
  color: #14532D;
}

.player-name {
  display: flex;
  align-items: center;
  padding: 0.35rem 1.2rem;
  font-size: 1.6rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  background: rgba(5, 7, 12, 0.85);
  color: var(--text-main);
  border: 1px solid var(--border-gold);
  border-left: none;
}

.ranking-note {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.25rem;
  font-family: var(--font-display);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #FCA5A5;
}

.note-podium {
  color: var(--gold-bright);
  font-size: 1.1rem;
}

.note-medal {
  width: 52px;
  height: 52px;
  object-fit: cover;
  transform: scale(1.35);
}

.podium-kicker {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold-bright);
  margin-bottom: 0.6rem;
}

.podium-title {
  font-size: clamp(2.8rem, 9vw, 6.5rem);
  line-height: 0.95;
  letter-spacing: 0.02em;
  margin-bottom: 1.5rem;
  background: linear-gradient(100deg, #B8860B 0%, #FACC15 25%, #FFF7CC 45%, #FACC15 60%, #B8860B 100%);
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 6px 24px rgba(250, 204, 21, 0.45));
  animation: shine 4s linear infinite;
}

.result-lose .podium-title {
  background: linear-gradient(100deg, #64748B 0%, #CBD5E1 40%, #F8FAFC 50%, #CBD5E1 60%, #64748B 100%);
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  filter: drop-shadow(0 6px 24px rgba(37, 99, 235, 0.35));
}

.podium-score {
  display: flex;
  align-items: stretch;
  height: 72px;
  font-family: var(--font-display);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7);
  border: 1px solid var(--border-gold);
  margin-bottom: 1.1rem;
}

.ps-stripe {
  width: 12px;
}

.ps-bra {
  background: linear-gradient(180deg, var(--brazil) 0 50%, var(--brazil-green) 50% 100%);
}

.ps-fra {
  background: linear-gradient(180deg, var(--france) 0 33.3%, #FFFFFF 33.3% 66.6%, var(--france-red) 66.6% 100%);
}

.ps-team {
  display: flex;
  align-items: center;
  padding: 0 1.4rem;
  font-size: 1.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  background: var(--steel-700);
}

.ps-goals {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 70px;
  font-size: 2.8rem;
  font-weight: 700;
  background: var(--text-main);
  color: var(--bg-stadium);
}

.ps-goals + .ps-goals {
  border-left: 3px solid var(--steel-600);
}

.ps-winner {
  background: var(--gold);
}

.podium-sub {
  font-family: var(--font-display);
  font-size: 1rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-soft);
  margin-bottom: 2rem;
}

.podium-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.podium-points {
  display: flex;
  align-items: stretch;
  font-family: var(--font-display);
  text-transform: uppercase;
  border: 1px solid var(--border-gold);
}

.pp-label {
  display: flex;
  align-items: center;
  padding: 0 0.9rem;
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  color: var(--text-muted);
  background: rgba(5, 7, 12, 0.85);
}

.pp-value {
  display: flex;
  align-items: baseline;
  padding: 0.55rem 1rem;
  font-size: 1.5rem;
  font-weight: 700;
  background: var(--gold);
  color: var(--bg-stadium);
}

.pp-value small {
  font-size: 0.85rem;
  opacity: 0.7;
}

.ending-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

.chronicle-lead {
  font-family: var(--font-read);
  font-size: 1.12rem;
  line-height: 1.75;
  color: #DCE3EC;
  padding-bottom: 1.25rem;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-steel);
}

.chronicle {
  list-style: none;
  margin-top: 1.6rem;
}

.chronicle-item {
  display: grid;
  grid-template-columns: 58px 1fr;
}

.chronicle-min {
  padding-right: 1rem;
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  line-height: 1.2;
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--gold);
}

.chronicle-body {
  position: relative;
  padding: 0 0 1.8rem 1.4rem;
  border-left: 1px solid var(--border-steel);
}

.chronicle-item:last-child .chronicle-body {
  padding-bottom: 0.4rem;
}

.chronicle-body::before {
  content: '';
  position: absolute;
  top: 0.45rem;
  left: -5px;
  width: 9px;
  height: 9px;
  background: var(--bg-stadium);
  border: 2px solid var(--gold);
  transform: rotate(45deg);
}

.chronicle-act {
  margin-bottom: 0.5rem;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.chronicle-text {
  font-family: var(--font-read);
  font-size: 1rem;
  line-height: 1.75;
  color: #CDD5E0;
}

.chosen-word {
  font-weight: 600;
  color: var(--text-main);
  background: linear-gradient(transparent 62%, rgba(212, 175, 55, 0.3) 62%);
}

.chronicle-result {
  display: inline-block;
  margin-top: 0.75rem;
  padding: 0.25rem 0.65rem;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brazil);
  border: 1px solid rgba(250, 204, 21, 0.3);
  background: rgba(250, 204, 21, 0.06);
}

.cronica-enter-active,
.cronica-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.cronica-enter-from,
.cronica-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@keyframes fall {
  0% { transform: translateY(0) rotate(0deg); }
  100% { transform: translateY(640px) rotate(calc(var(--giro) * 720deg)); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes shine {
  to { background-position: -250% 0; }
}

@keyframes slowZoom {
  to { transform: scale(1); }
}

@keyframes rise {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes logoPop {
  from { opacity: 0; transform: scale(0.4) rotate(-20deg); }
  to { opacity: 1; transform: scale(1) rotate(0); }
}

@media (max-width: 900px) {
  .ending-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .podium {
    min-height: 480px;
  }

  .podium-logo {
    width: 96px;
    height: 96px;
  }

  .podium-score {
    height: 56px;
  }

  .ps-team {
    font-size: 1.15rem;
    padding: 0 0.8rem;
  }

  .ps-goals {
    min-width: 50px;
    font-size: 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .podium-rays,
  .confetti,
  .podium-bg,
  .podium-title {
    animation: none;
  }

  .confetti {
    display: none;
  }
}
</style>
