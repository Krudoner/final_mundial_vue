<script setup>
import { computed } from 'vue';

const props = defineProps({
  imagen: { type: String, required: true },
  textoAlternativo: { type: String, default: '' },
  rotulo: { type: String, default: '' },
  altura: { type: [String, Number], default: 440 },
  enDirecto: { type: Boolean, default: true }
});

const alturaPantalla = computed(() => (typeof props.altura === 'number' ? `${props.altura}px` : props.altura));
</script>

<template>
  <figure class="monitor">
    <div class="monitor-screen" :style="{ height: alturaPantalla }">
      <img :key="imagen" :src="imagen" :alt="textoAlternativo" class="monitor-img" />
      <span class="corner corner-tl"></span>
      <span class="corner corner-br"></span>
    </div>
    <figcaption class="monitor-lower">
      <span v-if="enDirecto" class="live-tag"><span class="live-dot"></span>En vivo</span>
      <span class="lower-text">{{ rotulo }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.monitor {
  position: relative;
  background: var(--bg-stadium);
  border: 1px solid var(--border-gold);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.7);
}

.monitor-screen {
  position: relative;
  overflow: hidden;
}

.monitor-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.12) 0 1px, transparent 1px 3px),
    linear-gradient(180deg, transparent 60%, rgba(5, 7, 12, 0.85) 100%);
  pointer-events: none;
}

.monitor-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: fadeIn 0.6s ease;
}

.corner {
  position: absolute;
  width: 22px;
  height: 22px;
  border-color: var(--gold);
  border-style: solid;
  z-index: 1;
}

.corner-tl {
  top: 10px;
  left: 10px;
  border-width: 2px 0 0 2px;
}

.corner-br {
  right: 10px;
  bottom: 10px;
  border-width: 0 2px 2px 0;
}

.monitor-lower {
  display: flex;
  align-items: stretch;
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.8rem;
  border-top: 2px solid var(--gold);
}

.live-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1.4rem 0.55rem 0.85rem;
  background: var(--alert);
  color: #FFFFFF;
  font-weight: 700;
  clip-path: var(--cut-tag);
}

.live-dot {
  width: 8px;
  height: 8px;
  background: #FFFFFF;
  animation: blink 1.2s steps(2, start) infinite;
}

.lower-text {
  display: flex;
  align-items: center;
  padding: 0 1rem;
  color: var(--gold-bright);
  font-weight: 500;
}

@keyframes blink {
  to { visibility: hidden; }
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(1.04); }
  to { opacity: 1; transform: scale(1); }
}
</style>
