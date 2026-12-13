<script setup>
import { RouterLink } from 'vue-router';
import BarraMarcador from '../components/BarraMarcador.vue';
import { useRankingStore } from '../stores/ranking';

const ranking = useRankingStore();

const nombresJugadas = {
  penalti: 'Penalti',
  falta: 'Falta',
  corner: 'Córner'
};

const medallaPosicion = (indice) => {
  if (indice === 0) return '/img/medalla-oro.png';
  if (indice === 1) return '/img/medalla-plata.png';
  if (indice === 2) return '/img/medalla-bronce.png';
  return null;
};

const formatearTiempo = (milisegundos) => {
  const segundosTotales = Math.round((milisegundos || 0) / 1000);
  const minutos = Math.floor(segundosTotales / 60);
  const segundos = String(segundosTotales % 60).padStart(2, '0');
  return `${minutos}:${segundos}`;
};

const formatearFecha = (fecha) => new Date(fecha).toLocaleDateString('es-ES');
</script>

<template>
  <div class="page-wrapper">
    <BarraMarcador />

    <main class="container ranking-layout">
      <section class="panel-card ranking-panel">
        <header class="ranking-header">
          <div>
            <span class="kicker">Salón de la fama</span>
            <h1 class="ranking-title">Ranking de leyendas</h1>
          </div>
          <img src="/img/logo.webp" alt="" class="ranking-logo" />
        </header>

        <div v-if="ranking.top10.length === 0" class="empty">
          <p>Todavía no hay puntuaciones. ¡Sé el primero en entrar en el ranking!</p>
          <RouterLink to="/" class="btn btn-gold">Jugar la final</RouterLink>
        </div>

        <template v-else>
          <p v-if="ranking.ultimaPartidaId && !ranking.estaEnTop10" class="warning">
            Has quedado en la posición {{ ranking.posicionUltima }}º. No has entrado en el top 10: ¡tienes que hacerlo mejor!
          </p>

          <div class="table-wrap">
            <table class="ranking-table">
              <thead>
                <tr>
                  <th class="col-pos">Pos.</th>
                  <th>Jugador</th>
                  <th>Puntos</th>
                  <th>Resultado</th>
                  <th>Jugada final</th>
                  <th>Tiempo</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(partida, indice) in ranking.top10"
                  :key="partida.id"
                  :class="{ 'row-current': partida.id === ranking.ultimaPartidaId, 'row-podium': indice < 3 }"
                >
                  <td class="col-pos">
                    <img
                      v-if="medallaPosicion(indice)"
                      :src="medallaPosicion(indice)"
                      :alt="`Posición ${indice + 1}`"
                      class="medal"
                    />
                    <span v-else class="pos-number">{{ indice + 1 }}º</span>
                  </td>
                  <td class="col-name">
                    <span class="shirt-number">10</span>
                    {{ partida.nombre }}
                  </td>
                  <td class="col-points">{{ partida.puntos }}</td>
                  <td>
                    <span class="result-tag" :class="partida.esCampeon ? 'tag-win' : 'tag-lose'">
                      {{ partida.esCampeon ? 'Campeón' : 'Subcampeón' }}
                    </span>
                  </td>
                  <td>{{ nombresJugadas[partida.jugadaParada] || '—' }}</td>
                  <td class="col-time">{{ formatearTiempo(partida.duracion) }}</td>
                  <td class="col-date">{{ formatearFecha(partida.fecha) }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="tie-note">En caso de empate a puntos gana quien haya terminado el partido en menos tiempo.</p>

          <div class="ranking-actions">
            <RouterLink to="/" class="btn btn-gold">Jugar otra final</RouterLink>
          </div>
        </template>
      </section>
    </main>
  </div>
</template>

<style scoped>
.ranking-layout {
  display: flex;
  flex-direction: column;
}

.ranking-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.ranking-title {
  margin-top: 0.6rem;
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  color: var(--brazil);
}

.ranking-logo {
  width: 84px;
  height: 84px;
  object-fit: cover;
  transform: scale(1.1);
  clip-path: polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%);
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  padding: 3rem 1rem;
  color: var(--text-soft);
  text-align: center;
}

.warning {
  background: rgba(239, 68, 68, 0.14);
  border-left: 4px solid var(--alert);
  color: #FECACA;
  padding: 0.75rem 1rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
}

.table-wrap {
  overflow-x: auto;
}

.ranking-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
}

.ranking-table th {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-align: left;
  color: var(--gold);
  padding: 0.75rem 0.85rem;
  background: var(--steel-700);
  border-bottom: 2px solid var(--gold);
}

.ranking-table td {
  padding: 0.55rem 0.85rem;
  border-bottom: 1px solid var(--border-steel);
  color: var(--text-soft);
  vertical-align: middle;
}

.ranking-table tbody tr:nth-child(even) {
  background: rgba(255, 255, 255, 0.02);
}

.row-podium .col-name,
.row-podium .col-points {
  color: var(--text-main);
}

.row-current {
  background: rgba(0, 230, 118, 0.12) !important;
  box-shadow: inset 4px 0 0 var(--pitch);
}

.col-pos {
  width: 84px;
  text-align: center !important;
}

.medal {
  width: 56px;
  height: 56px;
  object-fit: cover;
  transform: scale(1.35);
  margin: 0 auto;
}

.pos-number {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-muted);
}

.col-name {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.shirt-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 22px;
  margin-right: 0.5rem;
  font-size: 0.8rem;
  font-weight: 700;
  background: var(--brazil);
  color: #14532D;
  clip-path: var(--cut-sm);
}

.col-points {
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--gold-bright);
}

.result-tag {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 0.2rem 1rem 0.2rem 0.55rem;
  clip-path: var(--cut-tag);
}

.tag-win {
  background: var(--gold);
  color: var(--bg-stadium);
}

.tag-lose {
  background: var(--steel-600);
  color: var(--text-soft);
}

.col-time {
  font-family: var(--font-display);
  letter-spacing: 0.06em;
}

.col-date {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.tie-note {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.ranking-actions {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
}

@media (max-width: 560px) {
  .ranking-logo {
    display: none;
  }
}
</style>
