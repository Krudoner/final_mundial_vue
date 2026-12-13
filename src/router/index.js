import { createRouter, createWebHistory } from 'vue-router';
import InicioView from '../views/InicioView.vue';
import AlineacionesView from '../views/AlineacionesView.vue';
import PartidoView from '../views/PartidoView.vue';
import FinalView from '../views/FinalView.vue';
import RankingView from '../views/RankingView.vue';
import { useJugadorStore } from '../stores/jugador';

const enrutador = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: InicioView },
    { path: '/alineaciones', name: 'alineaciones', component: AlineacionesView, meta: { necesitaNombre: true } },
    { path: '/partido', name: 'partido', component: PartidoView, meta: { necesitaNombre: true } },
    {
      path: '/final',
      name: 'final',
      component: FinalView,
      beforeEnter: () => {
        if (!sessionStorage.getItem('resultadoFinal')) return '/';
      }
    },
    { path: '/ranking', name: 'ranking', component: RankingView }
  ]
});

enrutador.beforeEach((destino) => {
  if (destino.meta.necesitaNombre && !useJugadorStore().tieneNombre) return '/';
});

export default enrutador;
