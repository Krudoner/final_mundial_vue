import { defineStore } from 'pinia';

const CLAVE_RANKING = 'rankingFinalMundial';

function ordenar(a, b) {
  if (a.puntos !== b.puntos) return b.puntos - a.puntos;
  if (a.duracion !== b.duracion) return a.duracion - b.duracion;
  return a.fecha - b.fecha;
}

function leerRanking() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_RANKING)) || [];
  } catch {
    return [];
  }
}

export const useRankingStore = defineStore('ranking', {
  state: () => ({
    puntuaciones: leerRanking(),
    ultimaPartidaId: null
  }),

  getters: {
    ordenadas: (state) => [...state.puntuaciones].sort(ordenar),
    top10() {
      return this.ordenadas.slice(0, 10);
    },
    posicionUltima() {
      return this.posicionDe(this.ultimaPartidaId);
    },
    estaEnTop10() {
      return this.posicionUltima !== null && this.posicionUltima <= 10;
    }
  },

  actions: {
    guardarPuntuacion(datos) {
      const nueva = { id: Date.now(), fecha: Date.now(), ...datos };
      this.puntuaciones.push(nueva);
      this.ultimaPartidaId = nueva.id;
      localStorage.setItem(CLAVE_RANKING, JSON.stringify(this.puntuaciones));
      return nueva.id;
    },
    posicionDe(id) {
      if (!id) return null;
      const indice = this.ordenadas.findIndex((partida) => partida.id === id);
      return indice === -1 ? null : indice + 1;
    }
  }
});
