<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  esBrasil: { type: Boolean, default: true },
  distintivo: { type: String, default: '' },
  titulo: { type: String, default: '' },
  marcador: { type: String, default: '' }
});
</script>

<template>
  <Teleport to="body">
    <Transition name="goal">
      <div v-if="visible" class="goal-overlay" :class="esBrasil ? 'side-brazil' : 'side-france'" role="alert">
        <div class="goal-sweep"></div>
        <div class="goal-card">
          <span class="goal-badge">{{ distintivo }}</span>
          <h1 class="goal-title">{{ titulo }}</h1>
          <div class="goal-score">{{ marcador }}</div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.goal-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(3, 5, 10, 0.94);
  backdrop-filter: blur(6px);
  overflow: hidden;
}

.goal-sweep {
  position: absolute;
  inset: 38% -20%;
  transform: skewY(-6deg);
  animation: sweep 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.side-brazil .goal-sweep {
  background: linear-gradient(90deg, var(--brazil-green) 0%, var(--brazil) 50%, var(--brazil-green) 100%);
  box-shadow: 0 0 120px rgba(250, 204, 21, 0.45);
}

.side-france .goal-sweep {
  background: linear-gradient(90deg, var(--france) 0%, #1E3A8A 50%, var(--france-red) 100%);
  box-shadow: 0 0 120px rgba(37, 99, 235, 0.5);
}

.goal-card {
  position: relative;
  width: 100%;
  max-width: 900px;
  text-align: center;
  padding: 2.75rem 2rem;
  background: rgba(5, 7, 12, 0.9);
  border-top: 4px solid var(--gold);
  border-bottom: 4px solid var(--gold);
  clip-path: polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px);
  animation: pop 0.5s 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
}

.goal-badge {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 0.4rem 1.6rem 0.4rem 1rem;
  margin-bottom: 1.1rem;
  clip-path: var(--cut-tag);
}

.side-brazil .goal-badge {
  background: var(--pitch);
  color: #02140A;
}

.side-france .goal-badge {
  background: var(--france);
  color: #FFFFFF;
}

.goal-title {
  font-size: clamp(2.2rem, 7vw, 5rem);
  line-height: 1;
  margin-bottom: 1.25rem;
}

.side-brazil .goal-title {
  color: var(--brazil);
  text-shadow: 0 6px 30px rgba(250, 204, 21, 0.55);
}

.side-france .goal-title {
  color: var(--france-light);
  text-shadow: 0 6px 30px rgba(37, 99, 235, 0.6);
}

.goal-score {
  display: inline-block;
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 4vw, 2.2rem);
  font-weight: 700;
  letter-spacing: 0.18em;
  padding: 0.35rem 1.5rem;
  background: var(--text-main);
  color: var(--bg-stadium);
}

.goal-enter-active,
.goal-leave-active {
  transition: opacity 0.3s ease;
}

.goal-enter-from,
.goal-leave-to {
  opacity: 0;
}

@keyframes sweep {
  from { transform: skewY(-6deg) translateX(-110%); }
  to { transform: skewY(-6deg) translateX(0); }
}

@keyframes pop {
  from { transform: scale(0.6); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
