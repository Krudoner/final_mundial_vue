<script setup>
defineProps({
  estadisticas: { type: Array, required: true },
  mostrarBarras: { type: Boolean, default: false }
});

const esNumerica = (fila) => typeof fila.brasil === 'number' && typeof fila.francia === 'number';

const porcentaje = (fila, equipo) => {
  const total = fila.brasil + fila.francia;
  if (!total) return 50;
  return ((equipo === 'brasil' ? fila.brasil : fila.francia) / total) * 100;
};

const equipoLider = (fila) => {
  if (!esNumerica(fila) || fila.brasil === fila.francia) return null;
  return fila.brasil > fila.francia ? 'brasil' : 'francia';
};
</script>

<template>
  <table class="stats-table">
    <thead>
      <tr>
        <th class="col-team col-bra"><span class="flag flag-bra"></span> Brasil</th>
        <th class="col-label">Estadística</th>
        <th class="col-team col-fra">Francia <span class="flag flag-fra"></span></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="fila in estadisticas" :key="fila.etiqueta">
        <td class="val val-bra" :class="{ 'val-lead': equipoLider(fila) === 'brasil' }">{{ fila.brasil }}</td>
        <td class="label-cell">
          <span class="label-text">{{ fila.etiqueta }}</span>
          <div v-if="mostrarBarras && esNumerica(fila)" class="bar">
            <span class="bar-bra" :style="{ width: porcentaje(fila, 'brasil') + '%' }"></span>
            <span class="bar-fra" :style="{ width: porcentaje(fila, 'francia') + '%' }"></span>
          </div>
        </td>
        <td class="val val-fra" :class="{ 'val-lead': equipoLider(fila) === 'francia' }">{{ fila.francia }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.stats-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

thead th {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 0.7rem 0.85rem;
  background: var(--steel-700);
  border-bottom: 2px solid var(--gold);
}

.col-team {
  width: 26%;
}

.col-bra {
  text-align: left;
  color: var(--brazil);
  box-shadow: inset 4px 0 0 var(--brazil);
}

.col-fra {
  text-align: right;
  color: var(--france-light);
  box-shadow: inset -4px 0 0 var(--france);
}

.col-label {
  color: var(--text-muted);
  text-align: center;
}

tbody tr {
  border-bottom: 1px solid var(--border-steel);
}

tbody tr:nth-child(even) {
  background: rgba(255, 255, 255, 0.02);
}

td {
  padding: 0.8rem 0.85rem;
  vertical-align: middle;
}

.val {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.val-bra {
  text-align: left;
  color: var(--brazil);
}

.val-fra {
  text-align: right;
  color: var(--france-light);
}

.val-lead {
  font-weight: 700;
  text-shadow: 0 0 14px currentColor;
}

.label-cell {
  text-align: center;
}

.label-text {
  font-size: 0.88rem;
  color: var(--text-soft);
}

.bar {
  display: flex;
  height: 6px;
  margin-top: 0.45rem;
  background: var(--steel-600);
}

.bar-bra,
.bar-fra {
  display: block;
  height: 100%;
  transition: width 0.6s ease;
}

.bar-bra { background: var(--brazil); }
.bar-fra { background: var(--france); }

@media (max-width: 560px) {
  .val { font-size: 0.95rem; }
  .label-text { font-size: 0.78rem; }
  thead th { font-size: 0.7rem; padding: 0.6rem 0.5rem; }
  td { padding: 0.65rem 0.5rem; }
}
</style>
