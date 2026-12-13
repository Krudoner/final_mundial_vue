<script setup>
defineProps({
  introduccion: { type: String, default: '' },
  historial: { type: Array, default: () => [] }
});
</script>

<template>
  <section class="context">
    <div class="context-label">
      <span class="context-tag">En contexto</span>
      <span class="context-sub">{{ historial.length ? 'Lo que ha pasado hasta ahora' : 'Así llega el partido' }}</span>
    </div>

    <div class="context-body">
      <p v-if="!historial.length" class="context-intro">{{ introduccion }}</p>

      <TransitionGroup v-else name="paso" tag="ol" class="timeline">
        <li v-for="(paso, indice) in historial" :key="indice" class="step">
          <span class="step-minute">{{ paso.minuto }}</span>
          <div class="step-content">
            <p class="step-text">
              <template v-for="(fragmento, indiceFragmento) in paso.fragmentos" :key="indiceFragmento">
                <span>{{ fragmento }}</span>
                <strong class="step-choice">{{ paso.elecciones[indiceFragmento] }}</strong>
              </template>
              <span>{{ paso.textoFinal }}</span>
            </p>
            <span v-if="paso.consecuencia" class="step-result">{{ paso.consecuencia }}</span>
          </div>
        </li>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.context {
  display: grid;
  grid-template-columns: 190px 1fr;
  background: linear-gradient(90deg, var(--steel-800) 0%, var(--steel-900) 100%);
  border: 1px solid var(--border-steel);
  border-left: 4px solid var(--gold);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55);
}

.context-label {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.35rem;
  padding: 1rem 1.1rem;
  background: rgba(212, 175, 55, 0.08);
  border-right: 1px solid var(--border-steel);
}

.context-tag {
  align-self: flex-start;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--bg-stadium);
  background: var(--gold);
  padding: 0.25rem 1.2rem 0.25rem 0.6rem;
  clip-path: var(--cut-tag);
}

.context-sub {
  font-family: var(--font-display);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.context-body {
  padding: 1rem 1.25rem;
}

.context-intro {
  font-family: var(--font-read);
  color: #DCE3EC;
  font-size: 1.02rem;
  line-height: 1.7;
}

.timeline {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.step {
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 0.85rem;
  align-items: start;
}

.step + .step {
  padding-top: 0.75rem;
  border-top: 1px dashed var(--border-steel);
}

.step-minute {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--gold);
  text-align: right;
}

.step-text {
  font-family: var(--font-read);
  color: #CDD5E0;
  font-size: 0.95rem;
  line-height: 1.65;
}

.step-choice {
  color: var(--text-main);
  font-weight: 600;
  background: linear-gradient(transparent 62%, rgba(212, 175, 55, 0.3) 62%);
}

.step-result {
  display: inline-block;
  margin-top: 0.4rem;
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  background: var(--brazil);
  color: var(--bg-stadium);
  padding: 0.2rem 1.1rem 0.2rem 0.55rem;
  clip-path: var(--cut-tag);
}

.paso-enter-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.paso-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 720px) {
  .context {
    grid-template-columns: 1fr;
  }

  .context-label {
    flex-direction: row;
    align-items: center;
    border-right: none;
    border-bottom: 1px solid var(--border-steel);
  }

  .step {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }

  .step-minute {
    text-align: left;
  }
}
</style>
