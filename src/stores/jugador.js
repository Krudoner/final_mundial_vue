import { defineStore } from 'pinia';

const CLAVE_NOMBRE = 'nombreJugadorFinalMundial';

export const useJugadorStore = defineStore('jugador', {
  state: () => ({
    nombre: localStorage.getItem(CLAVE_NOMBRE) || ''
  }),

  getters: {
    tieneNombre: (state) => state.nombre.trim() !== '',
    personalizar: (state) => (texto) => {
      if (typeof texto !== 'string') return texto;
      return texto.replaceAll('{jugador}', state.nombre || 'Dorsal 10');
    }
  },

  actions: {
    guardarNombre(nombre) {
      this.nombre = nombre;
      localStorage.setItem(CLAVE_NOMBRE, nombre);
    }
  }
});
