import { Howl, Howler } from 'howler';

class GestorAudio {
  constructor() {
    this.sonidos = {};
    this.silenciado = false;
    this.musicaActual = null;
    this.iniciado = false;
  }

  iniciar() {
    if (this.iniciado) return;
    this.iniciado = true;

    const archivosAudio = {
      inicio: '/audio/inicio_fifa.mp3',
      himnoFrancia: '/audio/himno_francia.mp3',
      himnoBrasil: '/audio/himno_brasil.mp3',
      ambiente: '/audio/ambiente_partido.mp3',
      epica: '/audio/epica.mp3',
      gol: '/audio/gol.mp3',
      pitidoGol: '/audio/pitido_gol.mp3',
      fallo: '/audio/fallo.mp3',
      silbatoInicial: '/audio/silbato_inicial.mp3',
      silbatoFinal: '/audio/silbato_final.mp3',
      campeones: '/audio/champions.mp3',
      derrota: '/audio/loser.mp3'
    };

    try {
      for (const [nombre, ruta] of Object.entries(archivosAudio)) {
        const avisarErrorCarga = (id, error) => {
          console.warn(`[GestorAudio] No se pudo cargar ${ruta}:`, error);
        };
        const avisarErrorReproduccion = (id, error) => {
          console.warn(`[GestorAudio] Error al reproducir ${ruta}:`, error);
        };

        if (nombre === 'gol') {
          this.sonidos[nombre] = new Howl({
            src: [ruta],
            volume: 0.30,
            sprite: {
              grito: [4000, 7500]
            },
            onloaderror: avisarErrorCarga,
            onplayerror: avisarErrorReproduccion
          });
        } else if (nombre === 'fallo') {
          this.sonidos[nombre] = new Howl({
            src: [ruta],
            loop: false,
            volume: 1,
            sprite: {
              corte: [5000, 4800, false]
            },
            onloaderror: avisarErrorCarga,
            onplayerror: avisarErrorReproduccion
          });
        } else {
          this.sonidos[nombre] = new Howl({
            src: [ruta],
            loop: nombre === 'inicio' || nombre === 'ambiente' || nombre === 'epica',
            volume: nombre === 'ambiente' ? 0.35 : 0.75,
            onloaderror: avisarErrorCarga,
            onplayerror: avisarErrorReproduccion
          });
        }
      }

      this.sonidos.inicio.on('play', () => {
        if (this.musicaActual !== 'inicio') this.sonidos.inicio.stop();
      });
    } catch (error) {
      console.error('[GestorAudio] Error al iniciar Howler:', error);
    }
  }

  reproducirEfecto(nombre) {
    try {
      if (this.sonidos[nombre]) {
        if (nombre === 'gol') {
          this.sonidos[nombre].play('grito');
          this.reproducirPitidoGol();
        } else if (nombre === 'fallo') {
          this.sonidos[nombre].stop();
          this.sonidos[nombre].play('corte');
        } else {
          this.sonidos[nombre].play();
        }
      }
    } catch (error) {
      console.error(`[GestorAudio] Error reproduciendo el efecto ${nombre}:`, error);
    }
  }

  reproducirPitidoGol() {
    if (this.sonidos.pitidoGol) {
      this.sonidos.pitidoGol.stop();
      this.sonidos.pitidoGol.volume(1);
      this.sonidos.pitidoGol.play();
    }
  }

  reproducirEfectoYDespues(nombre, alTerminar, esperaMaxima = 6000) {
    let terminado = false;
    const terminar = () => {
      if (terminado) return;
      terminado = true;
      if (alTerminar) alTerminar();
    };

    try {
      const sonido = this.sonidos[nombre];
      if (!sonido || sonido.state() !== 'loaded') {
        this.reproducirEfecto(nombre);
        setTimeout(terminar, 2500);
        return;
      }

      sonido.once('end', terminar);
      sonido.play();
      const duracion = Math.min((sonido.duration() || 2.5) * 1000, esperaMaxima);
      setTimeout(terminar, duracion + 150);
    } catch (error) {
      console.error(`[GestorAudio] Error reproduciendo ${nombre}:`, error);
      terminar();
    }
  }

  pararMusica(duracionFundido = 800) {
    try {
      if (this.musicaActual && this.sonidos[this.musicaActual]) {
        const musicaAnterior = this.sonidos[this.musicaActual];
        musicaAnterior.fade(musicaAnterior.volume(), 0, duracionFundido);
        setTimeout(() => musicaAnterior.stop(), duracionFundido);
      }
      this.musicaActual = null;
    } catch (error) {
      console.error('[GestorAudio] Error parando la música:', error);
    }
  }

  reproducirEventoSincronizado(nombreSonido, alEmpezar, alTerminar, prolongacion = 1500) {
    try {
      const sonido = this.sonidos[nombreSonido];

      if (this.musicaActual && this.sonidos[this.musicaActual]) {
        this.sonidos[this.musicaActual].volume(0.12);
      }

      if (!sonido || sonido.state() !== 'loaded') {
        if (alEmpezar) alEmpezar();
        setTimeout(() => {
          this.restaurarVolumenMusica();
          if (alTerminar) alTerminar();
        }, 4000 + prolongacion);
        return;
      }

      let terminado = false;
      const terminar = () => {
        if (terminado) return;
        terminado = true;
        this.restaurarVolumenMusica();
        setTimeout(() => {
          if (alTerminar) alTerminar();
        }, prolongacion);
      };

      sonido.once('play', () => {
        if (alEmpezar) alEmpezar();
      });

      sonido.once('end', terminar);

      if (nombreSonido === 'gol') {
        sonido.play('grito');
        this.reproducirPitidoGol();
        setTimeout(terminar, 7600);
      } else if (nombreSonido === 'fallo') {
        sonido.stop();
        sonido.play('corte');
        setTimeout(terminar, 4900);
      } else {
        sonido.play();
        const duracion = Math.min((sonido.duration() || 3.5) * 1000, 5000);
        setTimeout(terminar, duracion);
      }
    } catch (error) {
      console.error(`[GestorAudio] Error en el evento ${nombreSonido}:`, error);
      if (alTerminar) alTerminar();
    }
  }

  restaurarVolumenMusica() {
    if (this.musicaActual && this.sonidos[this.musicaActual]) {
      const volumen = this.musicaActual === 'ambiente' ? 0.35 : 0.65;
      this.sonidos[this.musicaActual].volume(volumen);
    }
  }

  reproducirMusicaInicio() {
    try {
      const musicaInicio = this.sonidos.inicio;
      if (!musicaInicio || this.musicaActual === 'inicio') return;
      if (this.musicaActual) this.pararMusica(500);
      musicaInicio.volume(0.6);
      musicaInicio.play();
      this.musicaActual = 'inicio';
    } catch (error) {
      console.error('[GestorAudio] Error reproduciendo la música de inicio:', error);
    }
  }

  reproducirMusica(nombre, duracionFundido = 1000) {
    try {
      if (this.musicaActual && this.sonidos[this.musicaActual]) {
        const musicaAnterior = this.sonidos[this.musicaActual];
        musicaAnterior.fade(musicaAnterior.volume(), 0, duracionFundido);
        setTimeout(() => musicaAnterior.stop(), duracionFundido);
      }

      if (nombre !== 'inicio' && this.sonidos.inicio) this.sonidos.inicio.stop();

      if (this.sonidos[nombre]) {
        const musicaNueva = this.sonidos[nombre];
        const volumen = nombre === 'ambiente' ? 0.35 : 0.65;
        musicaNueva.volume(0);
        musicaNueva.play();
        musicaNueva.fade(0, volumen, duracionFundido);
        this.musicaActual = nombre;
      }
    } catch (error) {
      console.error(`[GestorAudio] Error cambiando la música a ${nombre}:`, error);
    }
  }

  pararTodo() {
    try {
      Howler.stop();
      this.musicaActual = null;
    } catch (error) {
      console.error('[GestorAudio] Error parando los audios:', error);
    }
  }

  alternarSilencio() {
    this.silenciado = !this.silenciado;
    Howler.mute(this.silenciado);
    return this.silenciado;
  }
}

export const gestorAudio = new GestorAudio();
