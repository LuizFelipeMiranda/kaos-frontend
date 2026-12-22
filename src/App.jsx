import { useEffect, useState, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, loginComGoogle, logoutGoogle } from './firebase';
import { dic } from './utils/dictionary';
import { gerarSeedAleatoria } from './utils/gameUtils';
import { gerarUrlAvatar } from './data/catalogoCosmeticos';
import { DeviceMobile, Skull, Trophy } from '@phosphor-icons/react';

import Lobby from './pages/Lobby';
import Table from './pages/Table';
import Loja from './pages/Loja';
import Inventario from './pages/Inventario';

import musicaTema from './assets/tema.mp3';
import musicaJogo from './assets/jogo.mp3';
import somCarta from './assets/carta.mp3';
import somAlarme from './assets/alarme.mp3';
import somVitoria from './assets/vitoria.mp3';
import somKaosAleatorio from './assets/kaos_evento.mp3';

const socket = io('https://kaos-backend-83du.onrender.com', {
  transports: ['websocket'],
  reconnectionAttempts: 5,
  reconnectionDelay: 2000
});

function App() {
  const [idioma, setIdioma] = useState('pt');
  const t = dic[idioma];

  const [nome, setNome] = useState('');
  const [meuAvatarSeed, setMeuAvatarSeed] = useState(() => gerarSeedAleatoria());

  // NAVEGAÇÃO ENTRE LOBBY, LOJA E INVENTÁRIO
  const [telaAtiva, setTelaAtiva] = useState('lobby'); // 'lobby' | 'loja' | 'inventario'
  const [categoriaInventario, setCategoriaInventario] = useState('frente');
  const [comprandoId, setComprandoId] = useState(null);
  const [equipandoId, setEquipandoId] = useState(null);

  // ESTADOS DE CONTA E PROGRESSÃO (FIREBASE)
  const [perfilUsuario, setPerfilUsuario] = useState(null);
  const [carregandoAuth, setCarregandoAuth] = useState(true);
  const [xpGanhoPartida, setXpGanhoPartida] = useState(null);
  const [eloResultadoPartida, setEloResultadoPartida] = useState(null);

  const [rankingTemporada, setRankingTemporada] = useState({
    temporada: '',
    jogadores: [],
    carregando: true
  });

  const [codigoSalaInput, setCodigoSalaInput] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('sala') || '';
  });

  const [minhaSala, setMinhaSala] = useState(null);

  const [jogadores, setJogadores] = useState([]);
  const [infoJogadores, setInfoJogadores] = useState([]);

  const [regrasSelecionadas, setRegrasSelecionadas] = useState('kaos');
  const [formatoSelecionado, setFormatoSelecionado] = useState('pvp');

  // ESTADOS DA LIGA DO KAOS
  const [modoLiga, setModoLiga] = useState(false);
  const [nomeLiga, setNomeLiga] = useState('');
  const [totalPartidas, setTotalPartidas] = useState(3);
  const [partidaAtual, setPartidaAtual] = useState(1);
  const [emDesempate, setEmDesempate] = useState(false);
  const [nomesEmpatados, setNomesEmpatados] = useState([]);
  const [ligaFinalizada, setLigaFinalizada] = useState(false);
  const [campeoesLiga, setCampeoesLiga] = useState(null);

  // ESTADOS DO RANKAOS (RANQUEADA)
  const [modoRanqueada, setModoRanqueada] = useState(false);
  const [emFilaRanqueada, setEmFilaRanqueada] = useState(false);
  const [statusFilaRanqueada, setStatusFilaRanqueada] = useState({ naFila: 0, necessario: 4 });
  const [partidaEncontrada, setPartidaEncontrada] = useState(null);

  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const [mostrandoSorteio, setMostrandoSorteio] = useState(false);
  const [jogadorSorteado, setJogadorSorteado] = useState(null);
  const [roletaIndex, setRoletaIndex] = useState(0);

  const [erro, setErro] = useState('');
  const [jogoIniciado, setJogoIniciado] = useState(false);
  const [minhaMao, setMinhaMao] = useState([]);
  const [cartaMesa, setCartaMesa] = useState(null);
  const [turnoAtual, setTurnoAtual] = useState('');
  const [sentido, setSentido] = useState(1);
  const [jaComprou, setJaComprou] = useState(false);
  const [comprasAcumuladas, setComprasAcumuladas] = useState(0);
  const [cartasSelecionadas, setCartasSelecionadas] = useState([]);

  const [eventoNoveAtivo, setEventoNoveAtivo] = useState(false);
  const [euJaBati, setEuJaBati] = useState(false);
  const [posicaoNove, setPosicaoNove] = useState({ top: '50%', left: '50%' });

  const [eventoAleatorioAtivo, setEventoAleatorioAtivo] = useState(null);
  const [invisibilidadeAtiva, setInvisibilidadeAtiva] = useState(false);

  const [balanco67, setBalanco67] = useState(0);

  const [tempoEventoRestante, setTempoEventoRestante] = useState(50);
  const [tempoRefEvento, setTempoRefEvento] = useState(() => Date.now());

  const [filaPassos, setFilaPassos] = useState([]);
  const [payloadJogada, setPayloadJogada] = useState(null);

  const [maoEspiadaPrevia, setMaoEspiadaPrevia] = useState(null);

  const [emotesAtivos, setEmotesAtivos] = useState({});
  const [menuEmoteAberto, setMenuEmoteAberto] = useState(false);

  const [vencedor, setVencedor] = useState(null);
  const [jogadaBossAtiva, setJogadaBossAtiva] = useState(1);

  const [modalConfigAberto, setModalConfigAberto] = useState(false);
  const [modalRegrasAberto, setModalRegrasAberto] = useState(false);
  const [musicaAtiva, setMusicaAtiva] = useState(true);
  const [volumeMusica, setVolumeMusica] = useState(0.4);
  const [efeitosAtivos, setEfeitosAtivos] = useState(true);
  const [volumeEfeitos, setVolumeEfeitos] = useState(0.7);

  const [tempoPartida, setTempoPartida] = useState(0);
  const [tempoTurnoRestante, setTempoTurnoRestante] = useState(25);
  const [tempoReferencia, setTempoReferencia] = useState(() => Date.now());

  const audioMusicaRef = useRef(null);
  const audioJogoRef = useRef(null);
  const audioEfeitoRef = useRef(null);
  const audioAlarmeRef = useRef(null);
  const audioVitoriaRef = useRef(null);
  const audioKaosAleatorioRef = useRef(null);

  // Sincronização automática de login com o Firebase Auth + Socket.IO
  useEffect(() => {
    const autenticarNoServidor = async (user) => {
      if (!user) {
        setPerfilUsuario(null);
        setCarregandoAuth(false);
        return;
      }
      try {
        const idToken = await user.getIdToken();
        socket.emit('autenticar_usuario', {
          idToken,
          nomeFallback: (user.displayName || 'Jogador').slice(0, 12),
          avatarFallback: meuAvatarSeed
        });
      } catch {
        setCarregandoAuth(false);
      }
    };

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      autenticarNoServidor(user);
    });

    const handleReconnectAuth = () => {
      if (auth.currentUser) {
        autenticarNoServidor(auth.currentUser);
      }
    };

    const buscarRanking = () => {
      socket.emit('obter_ranking_temporada');
    };
    buscarRanking();
    socket.on('connect', buscarRanking);
    socket.on('connect', handleReconnectAuth);

    return () => {
      unsubscribe();
      socket.off('connect', handleReconnectAuth);
      socket.off('connect', buscarRanking);
    };
  }, [meuAvatarSeed]);

  const handleLoginGoogle = async () => {
    try {
      setCarregandoAuth(true);
      const { user, token } = await loginComGoogle();
      socket.emit('autenticar_usuario', {
        idToken: token,
        nomeFallback: (user.displayName || nome || 'Jogador').slice(0, 12),
        avatarFallback: meuAvatarSeed
      });
    } catch (err) {
      console.error('Erro no login Google:', err?.code, err?.message);
      setCarregandoAuth(false);
      if (err?.code !== 'auth/popup-closed-by-user') {
        setErro('Não foi possível entrar com o Google.');
        setTimeout(() => setErro(''), 4000);
      }
    }
  };

  const handleLogoutGoogle = async () => {
    try {
      await logoutGoogle();
      socket.emit('deslogar_usuario');
      setPerfilUsuario(null);
      setXpGanhoPartida(null);
      setEloResultadoPartida(null);
      setTelaAtiva('lobby');
    } catch {
      setErro('Erro ao sair da conta.');
      setTimeout(() => setErro(''), 3000);
    }
  };

  const resgatarMissao = (missaoId) => {
    if (!perfilUsuario?.uid) return;
    socket.emit('resgatar_missao', { uid: perfilUsuario.uid, missaoId });
  };

  const comprarCosmetico = (itemId) => {
    if (!perfilUsuario?.uid) {
      setErro('Faça login com o Google para comprar itens na Loja!');
      setTimeout(() => setErro(''), 3500);
      return;
    }
    setComprandoId(itemId);
    socket.emit('comprar_cosmetico', { itemId });
  };

  const equiparCosmetico = (categoria, itemId, slotIndex = null) => {
    if (!perfilUsuario?.uid) return;
    setEquipandoId(itemId);
    socket.emit('equipar_cosmetico', { categoria, itemId, slotIndex });
  };

  const handleAssinarVip = () => {
    if (!perfilUsuario?.uid) {
      setErro('Faça login com o Google para assinar o Passe VIP!');
      setTimeout(() => setErro(''), 3500);
      return;
    }
    setErro('O pagamento automático via PIX para o Passe VIP será liberado em breve!');
    setTimeout(() => setErro(''), 4500);
  };

  const abrirLoja = () => setTelaAtiva('loja');
  const abrirInventario = (categoria = 'frente') => {
    setCategoriaInventario(categoria);
    setTelaAtiva('inventario');
  };

  useEffect(() => {
    let interval;
    if (jogoIniciado && !vencedor && !campeoesLiga) {
      interval = setInterval(() => setTempoPartida(prev => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [jogoIniciado, vencedor, campeoesLiga]);

  useEffect(() => {
    let interval;
    if (jogoIniciado && !vencedor && !campeoesLiga && !eventoNoveAtivo && !eventoAleatorioAtivo) {
      interval = setInterval(() => {
        const passado = Math.floor((Date.now() - tempoReferencia) / 1000);
        setTempoTurnoRestante(Math.max(25 - passado, 0));

        if (regrasSelecionadas === 'kaos_aleatorio') {
          const passadoEvento = Math.floor((Date.now() - tempoRefEvento) / 1000);
          setTempoEventoRestante(Math.max(50 - passadoEvento, 0));
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [jogoIniciado, vencedor, campeoesLiga, eventoNoveAtivo, eventoAleatorioAtivo, tempoReferencia, tempoRefEvento, regrasSelecionadas]);

  useEffect(() => {
    if (audioMusicaRef.current) audioMusicaRef.current.pause();
    if (audioJogoRef.current) audioJogoRef.current.pause();
    if (audioVitoriaRef.current) audioVitoriaRef.current.pause();

    if (vencedor || campeoesLiga) {
      if (audioVitoriaRef.current && efeitosAtivos) {
        audioVitoriaRef.current.volume = volumeEfeitos;
        audioVitoriaRef.current.currentTime = 0;
        audioVitoriaRef.current.play().catch(() => {});
      }
    } else {
      const audioAtivo = jogoIniciado ? audioJogoRef.current : audioMusicaRef.current;

      if (audioAtivo) {
        audioAtivo.volume = volumeMusica;
        if (musicaAtiva) {
          audioAtivo.play().catch(() => {});
        }
      }
    }
  }, [musicaAtiva, volumeMusica, vencedor, campeoesLiga, jogoIniciado, efeitosAtivos, volumeEfeitos]);

  const tocarEfeito = useCallback((tipo = 'carta') => {
    if (!efeitosAtivos) return;
    if (tipo === 'carta' && audioEfeitoRef.current) {
      audioEfeitoRef.current.volume = volumeEfeitos;
      audioEfeitoRef.current.currentTime = 0;
      audioEfeitoRef.current.play().catch(() => {});
    } else if (tipo === 'alarme' && audioAlarmeRef.current) {
      audioAlarmeRef.current.volume = volumeEfeitos;
      audioAlarmeRef.current.currentTime = 0;
      audioAlarmeRef.current.play().catch(() => {});
    } else if (tipo === 'kaos_aleatorio' && audioKaosAleatorioRef.current) {
      audioKaosAleatorioRef.current.volume = volumeEfeitos;
      audioKaosAleatorioRef.current.currentTime = 0;
      audioKaosAleatorioRef.current.play().catch(() => {});
    }
  }, [efeitosAtivos, volumeEfeitos]);

  useEffect(() => {
    if (mostrandoSorteio && jogadorSorteado && jogadores.length > 0) {
      let tick = 0;
      const interval = setInterval(() => {
        setRoletaIndex(Math.floor(Math.random() * jogadores.length));
        tick++;
        if (tick > 25) {
          clearInterval(interval);
          const finalIndex = jogadores.findIndex(j => j.id === jogadorSorteado);
          setRoletaIndex(finalIndex !== -1 ? finalIndex : 0);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [mostrandoSorteio, jogadorSorteado, jogadores]);

  useEffect(() => {
    socket.on('perfil_atualizado', (perfil) => {
      setPerfilUsuario(perfil);
      setCarregandoAuth(false);
      setNome((nomeAtual) => nomeAtual || perfil?.nome || '');
    });

    socket.on('missoes_atualizadas', (missoes) => {
      setPerfilUsuario((prev) => (prev ? { ...prev, missoes } : prev));
    });

    socket.on('missao_resgatada', (res) => {
      if (res.perfilAtualizado) {
        setPerfilUsuario((prev) => ({ ...prev, ...res.perfilAtualizado }));
      }
      setErro(`+${res.fichasGanhas} Fichas e +${res.xpGanho} XP resgatados!`);
      setTimeout(() => setErro(''), 3500);
    });

    socket.on('cosmetico_comprado', (res) => {
      setComprandoId(null);
      if (res.perfilAtualizado) {
        setPerfilUsuario((prev) => ({ ...prev, ...res.perfilAtualizado }));
      }
      setErro(`Item "${res.nomeItem}" comprado com sucesso!`);
      setTimeout(() => setErro(''), 3500);
    });

    socket.on('cosmetico_equipado', (res) => {
      setEquipandoId(null);
      if (res.equipado) {
        setPerfilUsuario((prev) => (prev ? { ...prev, equipado: res.equipado } : prev));
      }
      setErro('Cosmético equipado!');
      setTimeout(() => setErro(''), 2500);
    });

    socket.on('xp_ganho', (dadosXp) => {
      setXpGanhoPartida(dadosXp);
    });

    socket.on('elo_atualizado', (dadosElo) => {
      setEloResultadoPartida(dadosElo);
    });

    socket.on('ranking_temporada_atualizado', (dados) => {
      setRankingTemporada({
        temporada: dados?.temporada || '',
        jogadores: dados?.jogadores || [],
        carregando: false
      });
    });

    socket.on('status_fila_ranqueada', (dados) => {
      setEmFilaRanqueada(Boolean(dados.emFila));
      setStatusFilaRanqueada({
        naFila: dados.naFila || 0,
        necessario: dados.necessario || 4
      });
    });

    socket.on('partida_ranqueada_encontrada', (dados) => {
      setTelaAtiva('lobby');
      setPartidaEncontrada(dados);
      setMinhaSala(dados.codigoSala);
      setEmFilaRanqueada(false);
      setStatusFilaRanqueada({ naFila: 0, necessario: 4 });
      setJogadores(dados.jogadores || []);
      setInfoJogadores(dados.jogadores || []);
      setRegrasSelecionadas(dados.regras || 'kaos');
      setFormatoSelecionado(dados.formato || 'pvp');
      setModoRanqueada(true);
      localStorage.setItem('kaos_sala_ativa', dados.codigoSala);
      tocarEfeito('alarme');
    });

    socket.on('retornou_pre_lobby_ranqueada', (dados) => {
      setVencedor(null);
      setCampeoesLiga(null);
      setXpGanhoPartida(null);
      setEloResultadoPartida(null);
      setJogoIniciado(false);
      setInvisibilidadeAtiva(false);
      setTempoPartida(0);
      setBalanco67(0);
      setPartidaEncontrada(null);
      setEmFilaRanqueada(false);
      setStatusFilaRanqueada({ naFila: 0, necessario: 4 });

      if (dados && dados.codigo) {
        setMinhaSala(dados.codigo);
        setModoRanqueada(true);
        setRegrasSelecionadas(dados.regras || 'kaos');
        setFormatoSelecionado(dados.formato || 'pvp');
        setJogadores(dados.jogadores || []);
        setInfoJogadores(dados.jogadores || []);
        localStorage.setItem('kaos_sala_ativa', dados.codigo);
      } else {
        setMinhaSala(null);
        setModoRanqueada(false);
        setJogadores([]);
        setInfoJogadores([]);
        localStorage.removeItem('kaos_sala_ativa');
      }
    });

    socket.on('sala_criada', (dados) => {
      const codigo = typeof dados === 'string' ? dados : dados.codigo;
      setTelaAtiva('lobby');
      setMinhaSala(codigo);
      setJogadores([{
        id: socket.id,
        nome: nome || perfilUsuario?.nome || 'Jogador',
        avatar: meuAvatarSeed,
        avatarEstilo: perfilUsuario?.equipado?.avatar || 'avatar_padrao',
        moldura: perfilUsuario?.equipado?.moldura || 'moldura_padrao',
        ehVip: Boolean(perfilUsuario?.vipAte && Number(perfilUsuario.vipAte) > Date.now()),
        vitorias: 0,
        pontos: 0,
        posicaoPodio: null,
        nivel: perfilUsuario?.nivel || null,
        patente: perfilUsuario?.patente || null,
        elo: perfilUsuario?.elo || 0,
        pronto: false,
        logado: Boolean(perfilUsuario)
      }]);
      if (typeof dados === 'object') {
        setRegrasSelecionadas(dados.regras || 'kaos');
        setFormatoSelecionado(dados.formato || 'pvp');
        setModoLiga(dados.modoLiga || false);
        setNomeLiga(dados.nomeLiga || '');
        setTotalPartidas(dados.totalPartidas || 3);
        setPartidaAtual(dados.partidaAtual || 1);
        setEmDesempate(dados.emDesempate || false);
        setLigaFinalizada(dados.ligaFinalizada || false);
        setModoRanqueada(dados.modoRanqueada || false);
        setEmFilaRanqueada(dados.emFila || false);
      } else {
        setRegrasSelecionadas('kaos');
        setFormatoSelecionado('pvp');
        setModoLiga(false);
        setNomeLiga('');
        setEmDesempate(false);
        setLigaFinalizada(false);
        setModoRanqueada(false);
        setEmFilaRanqueada(false);
      }
      setStatusFilaRanqueada({ naFila: 0, necessario: 4 });
      setNomesEmpatados([]);
      setCampeoesLiga(null);
      setXpGanhoPartida(null);
      setEloResultadoPartida(null);
      setPartidaEncontrada(null);
      localStorage.setItem('kaos_sala_ativa', codigo);
    });

    socket.on('entrou_na_sala', (codigo) => {
      setTelaAtiva('lobby');
      setMinhaSala(codigo);
      localStorage.setItem('kaos_sala_ativa', codigo);
    });

    socket.on('config_sala_atualizada', (cfg) => {
      if (cfg.regras) setRegrasSelecionadas(cfg.regras);
      if (cfg.formato) setFormatoSelecionado(cfg.formato);
      if (cfg.totalPartidas) setTotalPartidas(cfg.totalPartidas);
      if (cfg.partidaAtual) setPartidaAtual(cfg.partidaAtual);
      if (cfg.modoLiga !== undefined) setModoLiga(cfg.modoLiga);
      if (cfg.nomeLiga !== undefined) setNomeLiga(cfg.nomeLiga);
      if (cfg.emDesempate !== undefined) setEmDesempate(cfg.emDesempate);
      if (cfg.nomesEmpatados !== undefined) setNomesEmpatados(cfg.nomesEmpatados);
      if (cfg.ligaFinalizada !== undefined) setLigaFinalizada(cfg.ligaFinalizada);
      if (cfg.modoRanqueada !== undefined) setModoRanqueada(cfg.modoRanqueada);
      if (cfg.emFila !== undefined) setEmFilaRanqueada(cfg.emFila);
    });

    socket.on('atualizar_jogadores', (lista) => {
      setJogadores(lista);
      setInfoJogadores(lista);
    });

    socket.on('sorteando_primeiro_jogador', (idSorteado) => {
      setPartidaEncontrada(null);
      setJogadorSorteado(idSorteado);
      setMostrandoSorteio(true);
    });

    socket.on('partida_iniciada', (dados) => {
      setPartidaEncontrada(null);
      setMostrandoSorteio(false);
      setJogadorSorteado(null);
      setJogoIniciado(true);
      setMinhaMao(dados.minhaMao);
      setCartaMesa(dados.cartaMesa);
      setTurnoAtual(dados.turnoAtual);
      setJaComprou(dados.comprouNestaRodada);
      setComprasAcumuladas(dados.comprasAcumuladas);
      setSentido(dados.sentido || 1);
      setInfoJogadores(dados.infoJogadores || []);
      setJogadaBossAtiva(dados.jogadaBossAtiva || 1);
      setCartasSelecionadas([]);
      setFilaPassos([]);
      setPayloadJogada(null);
      setMaoEspiadaPrevia(null);
      setVencedor(null);
      setCampeoesLiga(null);
      setXpGanhoPartida(null);
      setEloResultadoPartida(null);
      setLigaFinalizada(false);
      setTempoPartida(0);
      setEventoAleatorioAtivo(null);
      setInvisibilidadeAtiva(Boolean(dados.invisibilidadeAtiva));
      setBalanco67(0);
      setTempoReferencia(Date.now());
      setTempoTurnoRestante(25);
      setTempoRefEvento(Date.now());
      setTempoEventoRestante(50);

      tocarEfeito('carta');
    });

    socket.on('estado_atualizado', (dados) => {
      setMinhaMao(dados.minhaMao);
      setCartaMesa(dados.cartaMesa);
      setTurnoAtual(dados.turnoAtual);
      setJaComprou(dados.comprouNestaRodada);
      setComprasAcumuladas(dados.comprasAcumuladas);
      setSentido(dados.sentido || 1);
      setInfoJogadores(dados.infoJogadores || []);
      if (dados.jogadaBossAtiva) setJogadaBossAtiva(dados.jogadaBossAtiva);
      if (dados.invisibilidadeAtiva !== undefined) setInvisibilidadeAtiva(Boolean(dados.invisibilidadeAtiva));
      setCartasSelecionadas([]);

      if (dados.turnoAtual !== socket.id) {
        setFilaPassos([]);
        setPayloadJogada(null);
      }

      if (dados.resetarTempo) {
        setTempoReferencia(Date.now());
        setTempoTurnoRestante(25);
      }
      tocarEfeito('carta');
    });

    socket.on('cancelar_modal_efeito', () => {
      setFilaPassos([]);
      setPayloadJogada(null);
      setMaoEspiadaPrevia(null);
      setCartasSelecionadas([]);
    });

    socket.on('evento_aleatorio_iniciado', (evento) => {
      setEventoAleatorioAtivo(evento);
      tocarEfeito('kaos_aleatorio');
    });

    socket.on('evento_aleatorio_concluido', () => {
      setEventoAleatorioAtivo(null);
      setTempoRefEvento(Date.now());
      setTempoEventoRestante(50);
    });

    socket.on('efeito_67', () => {
      setBalanco67(prev => prev + 1);
    });

    socket.on('olhar_cartas_lado', (dados) => {
      setMaoEspiadaPrevia(dados);
    });

    socket.on('mao_espiao_previa', (dados) => { setMaoEspiadaPrevia(dados); });

    socket.on('emote_recebido', ({ id, emote }) => {
      setEmotesAtivos(prev => ({ ...prev, [id]: emote }));
      setTimeout(() => {
        setEmotesAtivos(prev => {
          if (prev[id] !== emote) return prev;
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }, 2600);
    });

    socket.on('iniciar_evento_nove', () => {
      setEventoNoveAtivo(true); setEuJaBati(false);
      setPosicaoNove({ top: `${Math.floor(Math.random() * 50) + 25}%`, left: `${Math.floor(Math.random() * 70) + 15}%` });
      tocarEfeito('alarme');
    });

    socket.on('fim_evento_nove', (dados) => {
      setEventoNoveAtivo(false);
      setErro(`${dados.perdedor} comprou ${dados.cartasCompradas} cartas no evento do 9!`);
      setTimeout(() => setErro(''), 6000);
    });

    socket.on('fim_de_jogo', (nomeGanhador) => { setVencedor(nomeGanhador); setInvisibilidadeAtiva(false); });
    socket.on('fim_da_liga', (dadosCampeao) => {
      setLigaFinalizada(true);
      setInvisibilidadeAtiva(false);
      setCampeoesLiga(dadosCampeao);
    });

    socket.on('voce_foi_removido', () => {
      setErro(idioma === 'pt' ? 'Você foi expulso da sala pelo anfitrião.' : 'You were kicked from the room.');
      setTimeout(() => setErro(''), 4000);

      socket.emit('sair_sala', minhaSala);
      setMinhaSala(null); setJogadores([]); setInfoJogadores([]);
      setJogoIniciado(false); setVencedor(null); setCampeoesLiga(null); setXpGanhoPartida(null); setEloResultadoPartida(null);
      setModoLiga(false); setNomeLiga(''); setEmDesempate(false); setNomesEmpatados([]); setLigaFinalizada(false);
      setModoRanqueada(false); setEmFilaRanqueada(false); setStatusFilaRanqueada({ naFila: 0, necessario: 4 }); setPartidaEncontrada(null);
      setTempoPartida(0); setMostrandoSorteio(false);
      setInvisibilidadeAtiva(false);
      localStorage.removeItem('kaos_sala_ativa');
    });

    socket.on('erro', (mensagem) => {
      setComprandoId(null);
      setEquipandoId(null);
      setErro(mensagem);
      setTimeout(() => setErro(''), 4000);
    });

    socket.on('disconnect', () => {
      setErro('Aviso: Conexão perdida! O ecrã será atualizado em instantes...');
      setTimeout(() => window.location.reload(), 5000);
    });

    return () => {
      socket.off('perfil_atualizado'); socket.off('missoes_atualizadas'); socket.off('missao_resgatada');
      socket.off('cosmetico_comprado'); socket.off('cosmetico_equipado');
      socket.off('xp_ganho'); socket.off('elo_atualizado');
      socket.off('ranking_temporada_atualizado');
      socket.off('status_fila_ranqueada'); socket.off('partida_ranqueada_encontrada'); socket.off('retornou_pre_lobby_ranqueada');
      socket.off('sala_criada'); socket.off('entrou_na_sala'); socket.off('config_sala_atualizada'); socket.off('atualizar_jogadores');
      socket.off('sorteando_primeiro_jogador'); socket.off('partida_iniciada'); socket.off('estado_atualizado'); socket.off('cancelar_modal_efeito');
      socket.off('mao_espiao_previa'); socket.off('emote_recebido'); socket.off('erro');
      socket.off('iniciar_evento_nove'); socket.off('fim_evento_nove'); socket.off('fim_de_jogo'); socket.off('fim_da_liga');
      socket.off('evento_aleatorio_iniciado'); socket.off('evento_aleatorio_concluido'); socket.off('olhar_cartas_lado');
      socket.off('efeito_67');
      socket.off('voce_foi_removido'); socket.off('disconnect');
    };
  }, [nome, meuAvatarSeed, tocarEfeito, idioma, minhaSala, perfilUsuario]);

  const roletarAvatar = () => { setMeuAvatarSeed(gerarSeedAleatoria()); };
  const criarSala = () => { if (!nome) return setErro('Digite o seu nome!'); socket.emit('criar_sala', { nomeJogador: nome, avatar: meuAvatarSeed, modoLiga: false }); };

  const criarSalaLiga = (nomeDaLiga) => {
    if (!nome) return setErro('Digite o seu nome antes de criar a liga!');
    if (!nomeDaLiga || !nomeDaLiga.trim()) return setErro('Digite o nome da Liga!');
    socket.emit('criar_sala', { nomeJogador: nome, avatar: meuAvatarSeed, modoLiga: true, nomeLiga: nomeDaLiga.trim().slice(0, 12) });
  };

  const criarSalaRanqueada = (regras = 'kaos', formato = 'pvp') => {
    if (!perfilUsuario) {
      setErro('Faça login com o Google para jogar o RanKaos!');
      setTimeout(() => setErro(''), 4000);
      return;
    }
    const nomeFinal = (nome || perfilUsuario.nome || '').trim().slice(0, 12);
    if (!nomeFinal) {
      setErro('Digite o seu nome antes de entrar no RanKaos!');
      setTimeout(() => setErro(''), 3000);
      return;
    }
    socket.emit('criar_sala_ranqueada', {
      nomeJogador: nomeFinal,
      avatar: meuAvatarSeed,
      regras,
      formato
    });
  };

  const alternarProntoRanqueada = () => {
    if (!minhaSala || !modoRanqueada) return;
    socket.emit('alternar_pronto_ranqueada', minhaSala);
  };

  const voltarAoLobbyPosPartida = () => {
    if (modoRanqueada && minhaSala) {
      socket.emit('voltar_pre_lobby_ranqueada', minhaSala);
      return;
    }
    setCampeoesLiga(null);
    setVencedor(null);
    setXpGanhoPartida(null);
    setEloResultadoPartida(null);
    setJogoIniciado(false);
    setTempoPartida(0);
    setBalanco67(0);
  };

  const entrarSala = () => { if (!nome || !codigoSalaInput) return setErro('Preencha os campos!'); socket.emit('entrar_sala', { codigoSala: codigoSalaInput, nomeJogador: nome, avatar: meuAvatarSeed }); };

  const ligaEmAndamento = modoLiga && (partidaAtual > 1 || emDesempate || ligaFinalizada);

  const alterarRegras = (novaRegra) => {
    if (ligaEmAndamento || modoRanqueada) return;
    setRegrasSelecionadas(novaRegra);
    const novoFormato = novaRegra === 'boss' ? 'pvp' : formatoSelecionado;
    if (novaRegra === 'boss') setFormatoSelecionado('pvp');
    if (minhaSala && jogadores[0]?.id === socket.id) {
      socket.emit('alterar_config_sala', { codigoSala: minhaSala, regras: novaRegra, formato: novoFormato });
    }
  };

  const alterarFormato = (novoFormato) => {
    if (ligaEmAndamento || modoRanqueada) return;
    setFormatoSelecionado(novoFormato);
    if (minhaSala && jogadores[0]?.id === socket.id) {
      socket.emit('alterar_config_sala', { codigoSala: minhaSala, regras: regrasSelecionadas, formato: novoFormato });
    }
  };

  const alterarTotalPartidas = (qtd) => {
    if (ligaEmAndamento || modoRanqueada) return;
    setTotalPartidas(qtd);
    if (minhaSala && jogadores[0]?.id === socket.id) {
      socket.emit('alterar_config_sala', { codigoSala: minhaSala, totalPartidas: qtd });
    }
  };

  const iniciarPartida = () => {
    if (ligaFinalizada || modoRanqueada) return;
    if (modoLiga && jogadores.length !== 6) {
      setErro('A Liga do Kaos requer sala cheia (6 jogadores)!'); setTimeout(() => setErro(''), 4000); return;
    }
    if (formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss' && (jogadores.length !== 4 && jogadores.length !== 6)) {
      setErro('O modo Duplas requer exatamente 4 ou 6 jogadores!'); setTimeout(() => setErro(''), 4000); return;
    }
    if (regrasSelecionadas === 'boss' && jogadores.length < 3) {
      setErro('O modo Boss requer no mínimo 3 jogadores!'); setTimeout(() => setErro(''), 4000); return;
    }
    socket.emit('iniciar_partida', { codigoSala: minhaSala, regras: regrasSelecionadas, formato: regrasSelecionadas === 'boss' ? 'pvp' : formatoSelecionado });
  };

  const adicionarBot = () => {
    if (ligaFinalizada || modoRanqueada) return;
    const nomesDeBots = ['ALGA', 'BOTAS', 'VITE', 'LUNA', 'RYSER'];
    const nomesDisponiveis = nomesDeBots.filter((nomeBot) => !jogadores.some((jogador) => jogador.nome === `[BOT] ${nomeBot}`));
    if (nomesDisponiveis.length > 0) {
      const nomeSorteado = nomesDisponiveis[Math.floor(Math.random() * nomesDisponiveis.length)];
      socket.emit('adicionar_bot', { codigoSala: minhaSala, nomeBot: `[BOT] ${nomeSorteado}` });
    } else {
      setErro('Limite de bots únicos atingido!'); setTimeout(() => setErro(''), 3000);
    }
  };

  const expulsarJogador = (idAlvo) => {
    if (ligaEmAndamento) return;
    socket.emit('remover_jogador', { codigoSala: minhaSala, alvoId: idAlvo });
  };

  const handleSort = () => {
    if (ligaEmAndamento || modoRanqueada) return;
    let _jogadores = [...jogadores];
    const draggedItemContent = _jogadores.splice(dragItem.current, 1)[0];
    _jogadores.splice(dragOverItem.current, 0, draggedItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    setJogadores(_jogadores);
    socket.emit('reordenar_jogadores', { codigoSala: minhaSala, novaOrdem: _jogadores.map(j => j.id) });
  };

  const handleReconectar = () => {
    const salaSalva = localStorage.getItem('kaos_sala_ativa');
    if (salaSalva && nome) socket.emit('entrar_sala', { codigoSala: salaSalva, nomeJogador: nome, avatar: meuAvatarSeed });
    else if (!nome) { setErro('Digite o seu nome antes de reconectar!'); setTimeout(() => setErro(''), 3000); }
    else { setErro('Nenhuma sessão anterior encontrada!'); setTimeout(() => setErro(''), 3000); }
  };

  const comprarCarta = () => { if (turnoAtual === socket.id && !eventoNoveAtivo && !eventoAleatorioAtivo) socket.emit('comprar_carta', minhaSala); };
  const passarVez = () => { if (turnoAtual === socket.id && !eventoNoveAtivo && !eventoAleatorioAtivo) socket.emit('passar_vez', minhaSala); };
  const baterNaMesa = () => { if (euJaBati) return; setEuJaBati(true); socket.emit('bater_mesa', minhaSala); };
  const enviarEmote = (emote) => { socket.emit('enviar_emote', { codigoSala: minhaSala, emote }); setMenuEmoteAberto(false); };

  const sairDaSala = () => {
    socket.emit('sair_sala', minhaSala); setMinhaSala(null); setJogadores([]); setInfoJogadores([]);
    setJogoIniciado(false); setVencedor(null); setCampeoesLiga(null); setXpGanhoPartida(null); setEloResultadoPartida(null);
    setModoLiga(false); setNomeLiga(''); setEmDesempate(false); setNomesEmpatados([]); setLigaFinalizada(false);
    setModoRanqueada(false); setEmFilaRanqueada(false); setStatusFilaRanqueada({ naFila: 0, necessario: 4 }); setPartidaEncontrada(null);
    setTempoPartida(0); setMostrandoSorteio(false); setBalanco67(0); setInvisibilidadeAtiva(false); localStorage.removeItem('kaos_sala_ativa');
  };

  const toggleSelecao = (cartaClicada) => {
    if (turnoAtual !== socket.id || eventoNoveAtivo || eventoAleatorioAtivo) return;
    tocarEfeito('carta');
    setCartasSelecionadas((ant) => ant.find(c => c.id === cartaClicada.id) ? ant.filter(c => c.id !== cartaClicada.id) : [...ant, cartaClicada]);
  };

  const tentarJogarSelecionadas = () => {
    if (cartasSelecionadas.length === 0 || eventoNoveAtivo || eventoAleatorioAtivo) return;
    const ultimaCarta = cartasSelecionadas[cartasSelecionadas.length - 1];
    let passosMapeados = [];
    if (ultimaCarta.valor === '0' && regrasSelecionadas !== 'boss') passosMapeados.push('zero');
    if (cartasSelecionadas.some(c => c.valor === 'espiar')) passosMapeados.push('espiar');
    if (cartasSelecionadas.some(c => c.valor === 'igualar')) passosMapeados.push('igualar');
    if (cartasSelecionadas.some(c => c.valor === 'escolher_numero')) passosMapeados.push('numero');
    if (ultimaCarta.cor === 'preto' && ultimaCarta.valor !== 'escolher_numero') passosMapeados.push('cor');

    if (passosMapeados.length > 0) {
      socket.emit('iniciando_efeito_carta', minhaSala);
      setTempoReferencia(Date.now());
      setTempoTurnoRestante(25);
      setFilaPassos(passosMapeados);
      setPayloadJogada({ codigoSala: minhaSala, cartas: cartasSelecionadas });
    } else {
      socket.emit('jogar_cartas', { codigoSala: minhaSala, cartas: cartasSelecionadas });
      setCartasSelecionadas([]);
    }
  };

  const resolverPasso = (dadosExtras) => {
    const payloadAtualizado = { ...payloadJogada, ...dadosExtras };
    const novaFila = [...filaPassos];
    novaFila.shift();
    if (novaFila.length === 0) {
      socket.emit('jogar_cartas', payloadAtualizado); setPayloadJogada(null); setCartasSelecionadas([]); setFilaPassos([]);
    } else {
      setPayloadJogada(payloadAtualizado); setFilaPassos(novaFila);
    }
  };

  const meuIndexNaSala = infoJogadores.findIndex(j => j.id === socket.id);
  const meuJogadorInfo = infoJogadores[meuIndexNaSala];
  const oponentesOrdenados = [];

  if (meuIndexNaSala !== -1) {
    for (let i = 1; i < infoJogadores.length; i++) {
      oponentesOrdenados.push(infoJogadores[(meuIndexNaSala + i) % infoJogadores.length]);
    }
  }

  const jogadorDaVez = infoJogadores.find(j => j.id === turnoAtual);

  const lobbyProps = {
    t, idioma, setIdioma, nome, setNome, meuAvatarSeed, roletarAvatar, codigoSalaInput, setCodigoSalaInput, minhaSala, criarSala, criarSalaLiga, entrarSala,
    handleReconectar, jogadores, socket, regrasSelecionadas, setRegrasSelecionadas: alterarRegras, formatoSelecionado, setFormatoSelecionado: alterarFormato, iniciarPartida,
    adicionarBot, sairDaSala, expulsarJogador, handleSort, dragItem, dragOverItem, modalRegrasAberto, setModalRegrasAberto, modalConfigAberto,
    setModalConfigAberto, musicaAtiva, setMusicaAtiva, volumeMusica, setVolumeMusica, efeitosAtivos, setEfeitosAtivos, volumeEfeitos, setVolumeEfeitos,
    modoLiga, nomeLiga, totalPartidas, alterarTotalPartidas, partidaAtual, emDesempate, nomesEmpatados, ligaEmAndamento, ligaFinalizada, setErro,
    perfilUsuario, carregandoAuth, handleLoginGoogle, handleLogoutGoogle, resgatarMissao,
    onAbrirLoja: abrirLoja, onAbrirInventario: abrirInventario,
    modoRanqueada, emFilaRanqueada, statusFilaRanqueada, criarSalaRanqueada, alternarProntoRanqueada, rankingTemporada
  };

  const tableProps = {
    t, idioma, socket, tempoPartida, meuJogadorInfo, turnoAtual, eventoNoveAtivo, tempoTurnoRestante, oponentesOrdenados, emotesAtivos, menuEmoteAberto,
    setMenuEmoteAberto, enviarEmote, minhaSala, baterNaMesa, euJaBati, posicaoNove, minhaMao, cartasSelecionadas, toggleSelecao, tentarJogarSelecionadas,
    comprasAcumuladas, comprarCarta, jaComprou, passarVez, cartaMesa, sentido, filaPassos, resolverPasso, maoEspiadaPrevia, setMaoEspiadaPrevia,
    setPayloadJogada, vencedor, setVencedor, setJogoIniciado, setTempoPartida, jogadorDaVez, jogadaBossAtiva, eventoAleatorioAtivo, invisibilidadeAtiva, regrasSelecionadas, tempoEventoRestante,
    modoLiga, nomeLiga, totalPartidas, partidaAtual, emDesempate, campeoesLiga, setCampeoesLiga,
    perfilUsuario, xpGanhoPartida, setXpGanhoPartida,
    modoRanqueada, eloResultadoPartida, setEloResultadoPartida, voltarAoLobbyPosPartida, balanco67
  };

  const mostrarMesa = Boolean(vencedor || campeoesLiga || jogoIniciado);

  return (
    <div>
      <style>{`
        @keyframes flutuarEmote { 0% { opacity: 0; transform: translate(-50%, -12px) scale(0.45); } 14% { opacity: 1; transform: translate(-50%, -22px) scale(1.16); } 26% { opacity: 1; transform: translate(-50%, -24px) scale(1); } 80% { opacity: 1; transform: translate(-50%, -56px) scale(1); } 100% { opacity: 0; transform: translate(-50%, -86px) scale(1.12); } }
        @keyframes flutuarEmoteMobile { 0% { opacity: 0; transform: translate(-50%, -2px) scale(0.5); } 15% { opacity: 1; transform: translate(-50%, -10px) scale(1.12); } 28% { opacity: 1; transform: translate(-50%, -14px) scale(1); } 80% { opacity: 1; transform: translate(-50%, -32px) scale(1); } 100% { opacity: 0; transform: translate(-50%, -44px) scale(1.08); } }
        .emote-anim { position: absolute; top: -6px; left: 50%; display: flex; align-items: center; justify-content: center; overflow: visible; animation: flutuarEmote 2.6s ease-out forwards; will-change: transform, opacity; z-index: 5000; pointer-events: none; }
        .botoes-emotes-menu { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .btn-emote { padding: 6px; margin: 0; min-height: 48px; min-width: 48px; display: flex; align-items: center; justify-content: center; overflow: visible; -webkit-appearance: none; appearance: none; background: #fffdf0; border: 2.5px solid #000; border-radius: 12px; box-shadow: 2px 2px 0 #000; cursor: pointer; transition: transform 0.12s, background-color 0.12s; }
        .btn-emote:hover { transform: scale(1.1) translateY(-2px); background: #fff3b0; }
        .btn-emote:active { transform: scale(0.95); }
        .status-turno-box { padding: 10px 30px; border-radius: 20px; font-size: 16px; }
        .status-turno-box .tempo { font-size: 15px; margin-top: 4px; }
        @media (max-width: 600px) { .status-turno-box { min-width: 140px !important; padding: 5px 15px !important; font-size: 13px !important; } .status-turno-box .tempo { font-size: 12px !important; margin-top: 2px !important; } }
        .modo-seletor-botoes { display: flex; gap: 10px; justify-content: center; margin-top: 10px; }
        .btn-modo { flex: 1; padding: 8px !important; font-size: 14px !important; }
        @keyframes pulso-evento { 0% { transform: scale(1); } 50% { transform: scale(1.05); } 100% { transform: scale(1); } }
        .pulsar { animation: pulso-evento 1s infinite; }
      `}</style>

      <div className="aviso-rotacao">
        <DeviceMobile size={100} color="#f1c40f" />
        <h1 style={{ fontFamily: 'Fredoka', marginTop: '20px' }}>{idioma === 'pt' ? 'Gire seu Telefone!' : 'Rotate your phone!'}</h1>
      </div>

      <audio ref={audioMusicaRef} src={musicaTema} loop />
      <audio ref={audioJogoRef} src={musicaJogo} loop />
      <audio ref={audioEfeitoRef} src={somCarta} />
      <audio ref={audioAlarmeRef} src={somAlarme} />
      <audio ref={audioVitoriaRef} src={somVitoria} />
      <audio ref={audioKaosAleatorioRef} src={somKaosAleatorio} />

      {partidaEncontrada && (
        <div className="modal-overlay" style={{ zIndex: 3500, backgroundColor: 'rgba(0,0,0,0.88)' }}>
          <div className="modal-content pulsar" style={{ border: '6px solid #000', backgroundColor: '#fffdf0', maxWidth: '480px', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#e74c3c', color: '#fff', padding: '6px 18px', borderRadius: '14px', border: '3px solid #000', fontWeight: '900', fontSize: '15px', marginBottom: '12px' }}>
              <Trophy size={20} weight="fill" color="#f1c40f" /> RANKAOS
            </div>
            <h1 style={{ fontSize: '30px', margin: '0 0 8px 0', color: '#2c3e50' }}>🔥 PARTIDA ENCONTRADA!</h1>
            <p style={{ fontSize: '15px', fontWeight: 'bold', color: '#7f8c8d', margin: '0 0 18px 0' }}>
              {partidaEncontrada.regras === 'kaos_aleatorio' ? 'Kaos Aleatório' : 'Modo Kaos'} • {partidaEncontrada.formato === 'duplas' ? 'Duplas (2 vs 2)' : 'Solo (4 Jogadores)'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '15px' }}>
              {(partidaEncontrada.jogadores || []).map(j => (
                <div key={j.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '90px' }}>
                  <div style={{ padding: '3px', borderRadius: '50%', backgroundColor: j.corEquipe || '#2c3e50' }}>
                    <img src={gerarUrlAvatar(j.avatar, j.avatarEstilo || 'avatar_padrao')} width="56" height="56" style={{ borderRadius: '50%', backgroundColor: '#fff', border: '3px solid #000', display: 'block' }} alt="Avatar" />
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: '900', marginTop: '5px', color: '#2c3e50' }}>{j.nome}</span>
                </div>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: '900', color: '#27ae60' }}>Preparando mesa...</p>
          </div>
        </div>
      )}

      {mostrandoSorteio && (
        <div className="modal-overlay" style={{ zIndex: 3000, flexDirection: 'column', backgroundColor: 'rgba(0,0,0,0.85)' }}>
          <h1 style={{ color: '#fff', fontSize: '30px', marginBottom: '30px', textAlign: 'center' }}>{t.sorteando}</h1>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {jogadores.map((j, i) => (
              <div key={j.id} style={{ transform: roletaIndex === i ? 'scale(1.3)' : 'scale(1)', opacity: roletaIndex === i ? 1 : 0.4, transition: 'all 0.1s', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <img src={gerarUrlAvatar(j.avatar, j.avatarEstilo || 'avatar_padrao')} width="80" height="80" style={{ borderRadius: '50%', border: j.isBoss ? '4px solid #e74c3c' : '4px solid #000', backgroundColor: '#fff', boxShadow: roletaIndex === i ? '0 0 20px #f1c40f' : 'none' }} alt="Avatar" />
                <span style={{ color: '#fff', fontWeight: 'bold', marginTop: '10px', textShadow: '2px 2px 0 #000', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {j.isBoss && <Skull size={16} weight="bold" color="#e74c3c" />} {j.nome}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="ocultar-no-retrato">
        {erro && <div className="notificacao-topo-esquerdo" style={{ top: jogoIniciado ? '75px' : '20px' }}>{erro}</div>}

        {mostrarMesa ? (
          <Table {...tableProps} />
        ) : !minhaSala && telaAtiva === 'loja' ? (
          <Loja
            perfilUsuario={perfilUsuario}
            meuAvatarSeed={meuAvatarSeed}
            comprarCosmetico={comprarCosmetico}
            onVoltar={() => setTelaAtiva('lobby')}
            onAbrirInventario={abrirInventario}
            onAssinarVip={handleAssinarVip}
            comprandoId={comprandoId}
          />
        ) : !minhaSala && telaAtiva === 'inventario' ? (
          <Inventario
            perfilUsuario={perfilUsuario}
            meuAvatarSeed={meuAvatarSeed}
            categoriaInicial={categoriaInventario}
            equiparCosmetico={equiparCosmetico}
            onVoltar={() => setTelaAtiva('lobby')}
            equipandoId={equipandoId}
          />
        ) : (
          <Lobby {...lobbyProps} />
        )}
      </div>
    </div>
  );
}

export default App;