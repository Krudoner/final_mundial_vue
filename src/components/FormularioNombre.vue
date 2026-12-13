<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  nombreInicial: { type: String, default: '' }
});

const emit = defineEmits(['empezar']);

const nombre = ref(props.nombreInicial);
const error = ref('');

const nombreCamiseta = computed(() => nombre.value.trim().toUpperCase() || 'TU NOMBRE');

const enviar = () => {
  const nombreLimpio = nombre.value.trim();

  if (nombreLimpio === '') {
    error.value = 'Escribe el nombre de tu jugador para saltar al campo.';
    return;
  }

  if (nombreLimpio.length < 2) {
    error.value = 'El nombre tiene que tener al menos 2 letras.';
    return;
  }

  error.value = '';
  emit('empezar', nombreLimpio);
};
</script>

<template>
  <form class="name-form" novalidate @submit.prevent="enviar">
    <div class="shirt" aria-hidden="true">
      <span class="shirt-name">{{ nombreCamiseta }}</span>
      <span class="shirt-number">10</span>
    </div>

    <div class="name-fields">
      <label class="name-label" for="nombre-jugador">Nombre del protagonista</label>
      <div class="name-row">
        <input
          id="nombre-jugador"
          v-model="nombre"
          class="name-input"
          :class="{ 'name-input-error': error }"
          type="text"
          maxlength="16"
          autocomplete="off"
          placeholder="Escribe tu nombre"
          @input="error = ''"
        />
        <button type="submit" class="btn btn-gold">Saltar al estadio</button>
      </div>
      <p v-if="error" class="name-error animate-shake" role="alert">{{ error }}</p>
      <p v-else class="name-help">Llevarás el dorsal 10 de Brasil y tu nombre aparecerá en el ranking.</p>
    </div>
  </form>
</template>

<style scoped>
.name-form {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.1rem;
  background: var(--bg-stadium);
  border: 1px solid var(--border-steel);
  border-left: 4px solid var(--brazil);
}

.shirt {
  flex-shrink: 0;
  width: 92px;
  height: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.1rem;
  padding: 0.6rem 0.4rem 0.3rem;
  background: linear-gradient(180deg, var(--brazil) 0%, #EAB308 100%);
  color: #14532D;
  font-family: var(--font-display);
  clip-path: polygon(22% 0, 78% 0, 100% 16%, 90% 34%, 82% 30%, 82% 100%, 18% 100%, 18% 30%, 10% 34%, 0 16%);
}

.shirt-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.shirt-number {
  font-size: 2.4rem;
  font-weight: 700;
  line-height: 1;
}

.name-fields {
  flex: 1;
  min-width: 0;
}

.name-label {
  display: block;
  font-family: var(--font-display);
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.5rem;
}

.name-row {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.name-input {
  flex: 1;
  min-width: 180px;
  padding: 0.8rem 1rem;
  font-family: var(--font-display);
  font-size: 1.1rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-main);
  background: var(--steel-700);
  border: 1px solid var(--border-steel);
  border-bottom: 2px solid var(--gold);
  outline: none;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.name-input::placeholder {
  color: var(--text-muted);
  text-transform: none;
  letter-spacing: 0;
}

.name-input:focus {
  background: var(--steel-600);
  border-bottom-color: var(--brazil);
}

.name-input-error {
  border-bottom-color: var(--alert);
}

.name-help {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.name-error {
  margin-top: 0.5rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: #FCA5A5;
}

@media (max-width: 560px) {
  .name-form {
    flex-direction: column;
    align-items: stretch;
  }

  .shirt {
    align-self: center;
  }
}
</style>
