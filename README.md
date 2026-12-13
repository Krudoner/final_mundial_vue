# Final del Mundo · Brasil vs Francia

Juego narrativo hecho con Vue 3 en el que juegas la final del Mundial con el dorsal 10 de Brasil. La historia avanza en tres actos y en cada uno hay que completar el texto arrastrando fichas (Drag & Drop) a sus huecos. Según lo que elijas, el partido toma un camino distinto y acabas campeón o subcampeón.

## Tecnologías

- Vue 3 + Vite
- Vue Router
- Pinia
- Howler.js para el audio

## Estructura

- `src/views/`: pantallas de la aplicación (inicio, alineaciones, partido, final y ranking).
- `src/components/`: componentes reutilizables (marcador, formulario del nombre, contexto del partido, cartel de gol, pantalla de directo, pizarra de la jugada y tabla de estadísticas).
- `src/stores/`: stores de Pinia para el nombre del jugador y el ranking, que se guardan en `localStorage`.
- `src/data/datosPartido.js`: equipos, actos de la historia, opciones y finales.
- `src/utils/gestorAudio.js`: control de la música y los efectos de sonido.
- `public/img/` y `public/audio/`: imágenes y sonidos.

## Instalación

```sh
npm install
```

## Desarrollo

```sh
npm run dev
```

## Compilar para producción

```sh
npm run build
```
