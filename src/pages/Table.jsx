import { useMemo, useEffect, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import {
  HandPalm, Hourglass, Timer, Eye, EyeSlash, Scales, Hash,
  Smiley, Skull, Medal, Trophy, Star, Sword, CaretLeft, CaretRight, Crown
} from '@phosphor-icons/react';
import { getCorCss, getPosicaoOponente } from '../utils/gameUtils';
import { Carta, CartaVerso } from '../components/Carta';
import { EmoteSticker } from '../components/EmoteSticker';
import {
  EQUIPADO_PADRAO,
  obterItemCosmetico,
  gerarUrlAvatar,
  normalizarEmotesEquipados
} from '../data/catalogoCosmeticos';

const BRILHO_MESA = {
  vermelho: 'rgba(230, 57, 70, 0.38)',
  azul: 'rgba(30, 136, 229, 0.38)',
  verde: 'rgba(46, 204, 113, 0.35)',
  amarelo: 'rgba(247, 202, 24, 0.38)',
  preto: 'rgba(155, 89, 182, 0.35)'
};

const getPosicaoOponenteRetrato = (index, total) => {
  const layouts = {
    1: [{ top: '0%', left: '50%' }],
    2: [
      { top: '14%', left: '14%' },
      { top: '14%', left: '86%' }
    ],
    3: [
      { top: '44%', left: '2%' },
      { top: '0%', left: '50%' },
      { top: '44%', left: '98%' }
    ],
    4: [
      { top: '62%', left: '4%' },
      { top: '14%', left: '14%' },
      { top: '14%', left: '86%' },
      { top: '62%', left: '96%' }
    ],
    5: [
      { top: '66%', left: '4%' },
      { top: '24%', left: '4%' },
      { top: '0%', left: '50%' },
      { top: '24%', left: '96%' },
      { top: '66%', left: '96%' }
    ]
  };
  return (layouts[total] && layouts[total][index]) || getPosicaoOponente(index, total);
};

export default function Table(props) {
  const {
    t, socket, minhaSala, tempoPartida, meuJogadorInfo, turnoAtual, eventoNoveAtivo,
    tempoTurnoRestante, oponentesOrdenados, emotesAtivos, menuEmoteAberto, setMenuEmoteAberto,
    enviarEmote, baterNaMesa, euJaBati, posicaoNove, minhaMao, cartasSelecionadas,
    toggleSelecao, tentarJogarSelecionadas, comprasAcumuladas, comprarCarta, jaComprou,
    passarVez, cartaMesa, sentido, filaPassos, resolverPasso, maoEspiadaPrevia,
    setMaoEspiadaPrevia, vencedor, jogadorDaVez,
    jogadaBossAtiva, eventoAleatorioAtivo, invisibilidadeAtiva = false, regrasSelecionadas, tempoEventoRestante,
    modoLiga, nomeLiga, totalPartidas, partidaAtual, emDesempate, campeoesLiga,
    perfilUsuario, xpGanhoPartida,
    modoRanqueada, eloResultadoPartida, voltarAoLobbyPosPartida,
    balanco67 = 0
  } = props;

  const mesaControls = useAnimationControls();
  const [paginaMao, setPaginaMao] = useState(0);

  const temaFrente = perfilUsuario?.equipado?.frente || EQUIPADO_PADRAO.frente;
  const temaVerso = perfilUsuario?.equipado?.verso || EQUIPADO_PADRAO.verso;
  const emotesEquipados = normalizarEmotesEquipados(perfilUsuario?.equipado?.emotes);

  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px) and (orientation: portrait)');
    const atualizar = (e) => setIsPortrait(e.matches);
    mq.addEventListener('change', atualizar);
    return () => mq.removeEventListener('change', atualizar);
  }, []);

  useEffect(() => {
    if (!balanco67) return;
    mesaControls.start({
      rotate: [0, -30, 30, -18, 18, -6, 0],
      transition: { duration: 1.5, ease: 'easeInOut' }
    });
  }, [balanco67, mesaControls]);

  const cartasOrdenadas = useMemo(() => {
    const ordemCores = { vermelho: 1, amarelo: 2, azul: 3, verde: 4, preto: 5 };
    return [...minhaMao].sort((a, b) => {
      if (ordemCores[a.cor] !== ordemCores[b.cor]) return (ordemCores[a.cor] || 99) - (ordemCores[b.cor] || 99);
      return a.valor.toString().localeCompare(b.valor.toString());
    });
  }, [minhaMao]);

  // Paginação da mão exclusiva para o modo vertical no celular
  const paginasMao = useMemo(() => {
    if (!isPortrait) {
      return [cartasOrdenadas];
    }

    const limite = 8;
    if (cartasOrdenadas.length <= limite) {
      return [cartasOrdenadas];
    }

    const paginas = [];
    let i = 0;
    while (i < cartasOrdenadas.length) {
      const ehPrimeira = paginas.length === 0;
      const restantes = cartasOrdenadas.length - i;

      if (ehPrimeira) {
        const qtd = limite - 1;
        paginas.push(cartasOrdenadas.slice(i, i + qtd));
        i += qtd;
      } else if (restantes <= limite - 1) {
        paginas.push(cartasOrdenadas.slice(i));
        break;
      } else {
        const qtd = limite - 2;
        paginas.push(cartasOrdenadas.slice(i, i + qtd));
        i += qtd;
      }
    }
    return paginas;
  }, [cartasOrdenadas, isPortrait]);

  const paginaSegura = Math.min(paginaMao, Math.max(0, paginasMao.length - 1));
  const cartasPaginaAtual = paginasMao[paginaSegura] || [];
  const temPaginaAnterior = isPortrait && paginasMao.length > 1 && paginaSegura > 0;
  const temProximaPagina = isPortrait && paginasMao.length > 1 && paginaSegura < paginasMao.length - 1;

  // Fator de sobreposição dinâmico para o leque caber sempre na tela
  const fatorSobreposicao = useMemo(() => {
    if (!isPortrait) {
      const total = cartasOrdenadas.length;
      if (total <= 6) return 0.08;
      if (total <= 10) return 0.22;
      if (total <= 14) return 0.34;
      return 0.40;
    }

    const totalVisivel = cartasPaginaAtual.length + (temPaginaAnterior ? 1 : 0) + (temProximaPagina ? 1 : 0);
    if (totalVisivel <= 5) return 0.06;
    if (totalVisivel <= 6) return 0.16;
    if (totalVisivel <= 7) return 0.24;
    return 0.34;
  }, [isPortrait, cartasOrdenadas.length, cartasPaginaAtual.length, temPaginaAnterior, temProximaPagina]);

  const getEstiloPatente = (patente) => {
    const estilos = {
      Bronze: { backgroundColor: '#a0522d', color: '#fff' },
      Prata: { backgroundColor: '#bdc3c7', color: '#000' },
      Ouro: { backgroundColor: '#f1c40f', color: '#000' },
      Platina: { backgroundColor: '#3498db', color: '#fff' },
      Diamante: { backgroundColor: '#2ecc71', color: '#fff' },
      Mestre: { backgroundColor: '#e74c3c', color: '#fff' },
      Kaotico: { backgroundColor: '#8e44ad', color: '#fff' },
      'Kaótico': { backgroundColor: '#8e44ad', color: '#fff' }
    };
    return estilos[patente] || estilos.Bronze;
  };

  const renderResumoElo = () => {
    if (!modoRanqueada || !perfilUsuario || !eloResultadoPartida) return null;

    const variacao = eloResultadoPartida.variacao || 0;
    const patenteExibir = eloResultadoPartida.novaPatente || perfilUsuario.patente || 'Bronze';
    const eloExibir = eloResultadoPartida.novoElo ?? perfilUsuario.elo ?? 0;

    return (
      <div style={{ margin: '18px auto', maxWidth: '420px', padding: '14px 18px', borderRadius: '18px', border: '4px solid #000', backgroundColor: '#fff5f5', boxShadow: '4px 4px 0 #000', textAlign: 'left' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontWeight: '900', fontSize: '18px', color: variacao > 0 ? '#27ae60' : variacao < 0 ? '#e74c3c' : '#7f8c8d', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sword size={20} weight="fill" color="#c0392b" />
            {variacao > 0 ? `+${variacao} pts` : `${variacao} pts`}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {eloResultadoPartida.subiuPatente && (
              <span style={{ backgroundColor: '#f1c40f', color: '#000', fontSize: '12px', fontWeight: '900', padding: '3px 8px', borderRadius: '8px', border: '2px solid #000' }}>
                ⬆️ SUBIU DE PATENTE!
              </span>
            )}
            {eloResultadoPartida.caiuPatente && (
              <span style={{ backgroundColor: '#e74c3c', color: '#fff', fontSize: '12px', fontWeight: '900', padding: '3px 8px', borderRadius: '8px', border: '2px solid #000' }}>
                ⬇️ CAIU DE PATENTE
              </span>
            )}
            <span style={{ ...getEstiloPatente(patenteExibir), fontSize: '13px', fontWeight: '900', padding: '3px 10px', borderRadius: '8px', border: '2px solid #000' }}>
              {patenteExibir} ({eloExibir} pts)
            </span>
          </div>
        </div>

        {eloResultadoPartida.aviso && (
          <p style={{ margin: '6px 0 0 0', fontSize: '12px', fontWeight: 'bold', color: '#c0392b', textAlign: 'center' }}>
            ⚠️ {eloResultadoPartida.aviso}
          </p>
        )}
      </div>
    );
  };

  const renderResumoXp = () => {
    if (!perfilUsuario || !xpGanhoPartida) return null;

    const nivelExibir = xpGanhoPartida.nivel || perfilUsuario.nivel || 1;
    const xpAtual = xpGanhoPartida.xpAtualNoNivel ?? perfilUsuario.xpAtualNoNivel ?? 0;
    const xpNec = xpGanhoPartida.xpNecessario || perfilUsuario.xpNecessario || 100;
    const porcentagem = Math.min(100, Math.round((xpAtual / xpNec) * 100));

    return (
      <div style={{ margin: '18px auto', maxWidth: '420px', padding: '14px 18px', borderRadius: '18px', border: '4px solid #000', backgroundColor: '#f4f9ff', boxShadow: '4px 4px 0 #000', textAlign: 'left' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontWeight: '900', fontSize: '18px', color: xpGanhoPartida.xpGanho > 0 ? '#27ae60' : '#7f8c8d', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Star size={20} weight="fill" color="#f1c40f" />
            {xpGanhoPartida.xpGanho > 0 ? `+${xpGanhoPartida.xpGanho} XP` : '+0 XP'}
            {xpGanhoPartida.bonusVip && (
              <span className="badge-vip" style={{ marginLeft: '4px' }}>
                <Crown size={10} weight="fill" /> +50% VIP
              </span>
            )}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {xpGanhoPartida.subiuDeNivel && (
              <span style={{ backgroundColor: '#f1c40f', color: '#000', fontSize: '12px', fontWeight: '900', padding: '3px 8px', borderRadius: '8px', border: '2px solid #000' }}>
                ⬆️ SUBIU DE NÍVEL!
              </span>
            )}
            <span style={{ backgroundColor: '#9b59b6', color: '#fff', fontSize: '13px', fontWeight: '900', padding: '3px 10px', borderRadius: '8px', border: '2px solid #000' }}>
              Nv. {nivelExibir}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '4px' }}>
          <span>Progresso de Nível</span>
          <span>{xpAtual} / {xpNec} XP</span>
        </div>
        <div style={{ width: '100%', height: '14px', backgroundColor: '#dfe6e9', borderRadius: '10px', border: '2px solid #000', overflow: 'hidden' }}>
          <div style={{ width: `${porcentagem}%`, height: '100%', backgroundColor: '#2ecc71', transition: 'width 0.5s ease' }} />
        </div>

        {xpGanhoPartida.aviso && (
          <p style={{ margin: '8px 0 0 0', fontSize: '12px', fontWeight: 'bold', color: '#e67e22', textAlign: 'center' }}>
            ⚠️ {xpGanhoPartida.aviso}
          </p>
        )}
      </div>
    );
  };

  const renderMedalhaPodio = (posicao) => {
    if (!posicao) return null;
    const cores = { 1: '#f1c40f', 2: '#bdc3c7', 3: '#cd7f32' };
    const titulos = { 1: '1º Lugar (Ouro)', 2: '2º Lugar (Prata)', 3: '3º Lugar (Bronze)' };
    return (
      <div
        className="medalha-podio"
        title={titulos[posicao]}
        style={{
          position: 'absolute',
          top: '-6px',
          right: '-6px',
          backgroundColor: cores[posicao] || '#95a5a6',
          border: '3px solid #000',
          borderRadius: '50%',
          width: '28px',
          height: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '2px 2px 0 #000',
          zIndex: 20
        }}
      >
        <Medal size={17} weight="fill" color="#000" />
      </div>
    );
  };

  // TELA ESPECIAL DE VITÓRIA FINAL DA LIGA DO KAOS
  if (campeoesLiga) {
    const textoParabens = campeoesLiga.formato === 'duplas'
      ? `Parabéns à dupla de "${campeoesLiga.campeoes[0]}" e "${campeoesLiga.campeoes[1]}", vocês venceram a "${campeoesLiga.nomeLiga}"!`
      : `Parabéns jogador "${campeoesLiga.campeoes[0]}", você venceu a "${campeoesLiga.nomeLiga}"!`;

    return (
      <div className="container" style={{ marginTop: '30px', maxWidth: '620px', border: '6px solid #000', backgroundColor: '#fffdf0', boxShadow: '10px 10px 0 #000' }}>
        <h1 className="logo-kaos" style={{ marginBottom: '10px', fontSize: '65px' }}><div className="carta-k-logo k-animado">K</div>AOS</h1>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#f1c40f', border: '3px solid #000', borderRadius: '15px', padding: '8px 20px', fontWeight: '900', fontSize: '18px', boxShadow: '4px 4px 0 #000', marginBottom: '15px' }}>
          <Trophy size={24} weight="fill" /> CAMPEÕES DA LIGA <Trophy size={24} weight="fill" />
        </div>

        <h2 style={{ fontSize: '24px', color: '#2c3e50', lineHeight: '1.35', margin: '10px 0 20px 0', padding: '0 10px' }}>
          {textoParabens}
        </h2>

        <div style={{ backgroundColor: '#fff', border: '4px solid #000', borderRadius: '18px', padding: '15px', marginBottom: '20px', textAlign: 'left', boxShadow: '4px 4px 0 #000' }}>
          <h3 style={{ margin: '0 0 12px 0', textAlign: 'center', fontSize: '18px' }}>Classificação Final — {campeoesLiga.nomeLiga}</h3>
          {campeoesLiga.ranking.map((item) => (
            <div key={item.pos} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderBottom: '2px dashed #ecf0f1', fontWeight: item.pos === 1 ? '900' : 'bold', fontSize: item.pos === 1 ? '18px' : '15px', color: item.pos === 1 ? '#d35400' : '#2c3e50' }}>
              <span>{item.pos === 1 ? '🥇' : item.pos === 2 ? '🥈' : item.pos === 3 ? '🥉' : `${item.pos}º`} {item.nome}</span>
              <span>{item.pontos} pts</span>
            </div>
          ))}
        </div>

        {renderResumoXp()}

        <button
          className="btn btn-azul"
          style={{ fontSize: '18px', padding: '12px 28px' }}
          onClick={voltarAoLobbyPosPartida}
        >
          {t.voltarLobby}
        </button>
      </div>
    );
  }

  if (vencedor) {
    return (
      <div className="container" style={{ marginTop: '50px' }}>
        <h1 className="logo-kaos"><div className="carta-k-logo">K</div>AOS</h1>
        <h1 style={{ fontSize: '40px', color: '#f1c40f' }}>
          🏆 {modoRanqueada ? 'FIM DA RANKAOS' : modoLiga ? (emDesempate ? 'EMPATE NA LIGA!' : `FIM DA PARTIDA ${partidaAtual - 1}/${totalPartidas}`) : 'VENCEDOR'} 🏆
        </h1>
        <h2 style={{ fontSize: '26px', lineHeight: '1.3' }}>{vencedor}</h2>

        {renderResumoElo()}
        {renderResumoXp()}

        <button
          className="btn btn-azul"
          onClick={voltarAoLobbyPosPartida}
        >
          {modoRanqueada ? t.voltarPreLobby : t.voltarLobby}
        </button>
      </div>
    );
  }

  const podeInteragir = turnoAtual === socket.id && !eventoNoveAtivo && !eventoAleatorioAtivo;
  const corGlowAtual = BRILHO_MESA[cartaMesa?.cor] || 'rgba(255, 255, 255, 0.15)';

  return (
    <div className="table-screen" style={{ textAlign: 'center', marginTop: '10px' }}>

      {eventoAleatorioAtivo && (
        <div className="modal-overlay" style={{ zIndex: 5000, backgroundColor: 'rgba(0,0,0,0.85)' }}>
          <div className="modal-content pulsar" style={{ border: '8px solid #9b59b6', backgroundColor: '#fffdf0', maxWidth: '500px' }}>
            <h1 style={{ fontSize: '36px', margin: '0 0 15px 0', color: '#9b59b6' }}>{eventoAleatorioAtivo.titulo}</h1>
            <p style={{ fontSize: '22px', fontWeight: 'bold' }}>{eventoAleatorioAtivo.descricao}</p>
            <div style={{ fontSize: '60px', marginTop: '20px' }}>⏳</div>
          </div>
        </div>
      )}

      {/* Container Topo Esquerda */}
      <div className="hud-topo-esquerdo" style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 100, display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="hud-badge" style={{ fontWeight: '900', color: '#fff', backgroundColor: '#2c3e50', padding: '8px 20px', borderRadius: '15px', border: '3px solid #000', boxShadow: '4px 4px 0 #000', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Timer size={20} weight="bold" /> {t.tempo}: {Math.floor(tempoPartida / 60)}:{(tempoPartida % 60).toString().padStart(2, '0')}
        </div>

        {regrasSelecionadas === 'kaos_aleatorio' && (
          <div className="hud-badge" style={{ backgroundColor: '#9b59b6', color: '#fff', padding: '8px 20px', borderRadius: '15px', border: '3px solid #000', fontWeight: 'bold', fontSize: '16px', boxShadow: '4px 4px 0 #000', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {t.proximoKaos}: {eventoAleatorioAtivo ? 'AGORA!' : `${tempoEventoRestante}s`}
          </div>
        )}

        {invisibilidadeAtiva && (
          <div className="hud-badge" style={{ backgroundColor: '#34495e', color: '#fff', padding: '8px 18px', borderRadius: '15px', border: '3px solid #000', fontWeight: '900', fontSize: '15px', boxShadow: '4px 4px 0 #000', display: 'flex', alignItems: 'center', gap: '7px' }}>
            <EyeSlash size={18} weight="bold" /> {t.invisibilidadeAtiva}
          </div>
        )}

        {meuJogadorInfo?.isBoss && (
          <div className="hud-badge" style={{ fontWeight: '900', color: '#fff', backgroundColor: '#e74c3c', padding: '8px 20px', borderRadius: '15px', border: '3px solid #000', boxShadow: '4px 4px 0 #000', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Skull size={20} weight="bold" /> {t.voceChefao}
          </div>
        )}

        {meuJogadorInfo?.posicaoPodio && (
          <div className="hud-badge" style={{ fontWeight: '900', color: '#fff', backgroundColor: '#27ae60', padding: '8px 18px', borderRadius: '15px', border: '3px solid #000', boxShadow: '4px 4px 0 #000', fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Medal size={18} weight="fill" /> {meuJogadorInfo.posicaoPodio}º Lugar! {t.aguardandoPodio}
          </div>
        )}
      </div>

      {/* Container Inferior Esquerda - RanKaos / Liga (acima) e Código da Sala (abaixo) */}
      {(minhaSala || modoLiga || modoRanqueada) && (
        <div className="hud-inferior-esquerdo" style={{ position: 'fixed', bottom: '20px', left: '20px', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '6px' }}>
          {modoRanqueada && (
            <div className="hud-badge" style={{ fontWeight: '900', color: '#fff', backgroundColor: '#c0392b', padding: '7px 16px', borderRadius: '14px', border: '3px solid #000', boxShadow: '4px 4px 0 #000', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sword size={17} weight="fill" color="#f1c40f" /> RANKAOS
            </div>
          )}

          {modoLiga && (
            <div className="hud-badge" style={{ fontWeight: '900', color: '#000', backgroundColor: '#f1c40f', padding: '7px 16px', borderRadius: '14px', border: '3px solid #000', boxShadow: '4px 4px 0 #000', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Trophy size={17} weight="fill" /> {nomeLiga} {emDesempate ? '(Desempate)' : `(${partidaAtual}/${totalPartidas})`}
            </div>
          )}

          {minhaSala && (
            <div className="hud-badge" style={{ fontWeight: '900', color: '#fff', backgroundColor: '#2c3e50', padding: '8px 20px', borderRadius: '15px', border: '3px solid #000', boxShadow: '4px 4px 0 #000', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Sala: <span style={{ color: '#f1c40f' }}>{minhaSala}</span>
            </div>
          )}
        </div>
      )}

      {/* Container Topo Direita - Aviso de Vez */}
      <div className="hud-topo-direito" style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
        <div className={`status-turno status-turno-box ${turnoAtual === socket.id ? 'minha-vez' : ''}`} style={{ margin: 0 }}>
          <div>
            {turnoAtual === socket.id ?
              (meuJogadorInfo?.isBoss ? `SUA VEZ (JOGADA ${jogadaBossAtiva}/2)` : t.suaVez)
              : jogadorDaVez ? `${t.vezDe} ${jogadorDaVez.nome.toUpperCase()} ${jogadorDaVez.isBoss ? `(JOGADA ${jogadaBossAtiva}/2)` : ''}` : t.aguarde}
          </div>
          <div className="tempo" style={{ color: turnoAtual === socket.id ? '#000' : '#ff7675', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
            {eventoNoveAtivo || eventoAleatorioAtivo ? <span style={{ fontWeight: 'bold' }}>{t.pausa}</span> : <><Hourglass size={16} weight="bold" /> {tempoTurnoRestante}s</>}
          </div>
        </div>
      </div>

      {/* MESA PRINCIPAL COM BRILHO DA COR ATUAL E BALANÇO DO 67 */}
      <motion.div
        className="mesa-redonda mesa-popart"
        style={{
          marginTop: '60px',
          '--cor-glow-mesa': corGlowAtual
        }}
        animate={mesaControls}
      >
        {oponentesOrdenados.map((op, index) => {
          const ehVezDele = turnoAtual === op.id;
          const jaBateu = Boolean(op.posicaoPodio);
          const molduraOp = obterItemCosmetico(op.moldura || 'moldura_padrao');
          const posOp = isPortrait
            ? getPosicaoOponenteRetrato(index, oponentesOrdenados.length)
            : getPosicaoOponente(index, oponentesOrdenados.length);
          const temEmote = Boolean(emotesAtivos[op.id]);
          const opNoTopo = isPortrait && posOp.top === '0%';

          return (
            <div
              key={op.id}
              className={`oponente-container${temEmote ? ' com-emote' : ''}`}
              style={posOp}
            >
              {temEmote && (
                <div className={`emote-anim${opNoTopo ? ' emote-topo' : ''}`}>
                  <EmoteSticker id={emotesAtivos[op.id]} size={isPortrait ? 46 : 64} />
                </div>
              )}

              <div style={{ position: 'relative', display: 'inline-flex' }}>
                {renderMedalhaPodio(op.posicaoPodio)}

                <div className={`avatar-moldura-wrap ${molduraOp?.classeCss || 'moldura-padrao'}`}>
                  <div className="oponente-avatar" style={{
                    position: 'relative',
                    borderColor: op.isBoss ? '#e74c3c' : (ehVezDele ? '#2ecc71' : '#000'),
                    boxShadow: ehVezDele ? '0 0 18px #2ecc71, 4px 4px 0 #000' : (op.isBoss ? '0 0 18px #e74c3c, 4px 4px 0 #000' : '4px 4px 0 #000'),
                    borderWidth: '3px', borderStyle: 'solid', borderRadius: '50%',
                    backgroundColor: op.corEquipe || 'transparent', padding: op.corEquipe ? '4px' : '0px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: jaBateu ? 0.45 : 1,
                    filter: jaBateu ? 'grayscale(65%)' : 'none',
                    transition: 'all 0.3s'
                  }}>
                    <img
                      src={gerarUrlAvatar(op.avatar, op.avatarEstilo || 'avatar_padrao')}
                      style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#fff', border: op.corEquipe ? '2px solid #000' : 'none', boxSizing: 'border-box', display: 'block' }}
                      alt="Avatar"
                    />
                  </div>
                </div>
              </div>

              {op.isBoss && (
                <div style={{ backgroundColor: '#e74c3c', color: '#fff', fontWeight: 'bold', fontSize: '10px', padding: '2px 8px', borderRadius: '10px', border: '2px solid #000', marginTop: '-5px', zIndex: 10, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
                  <Skull size={12} weight="bold" /> CHEFÃO
                </div>
              )}

              {!invisibilidadeAtiva && (
                <div className="cartas-oponente">
                  {Array.from({ length: Math.min(op.qtdCartas ?? 0, isPortrait ? 6 : 10) }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`carta-verso ${op.temaVerso || 'verso_padrao'}`}
                    >
                      K
                    </div>
                  ))}
                </div>
              )}

              <div className="oponente-nome-row" style={invisibilidadeAtiva ? { marginTop: '4px' } : undefined}>
                <div
                  className="oponente-nome"
                  style={{
                    color: ehVezDele ? '#27ae60' : '#000',
                    opacity: jaBateu ? 0.65 : 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    marginTop: 0
                  }}
                >
                  {op.ehVip && (
                    <span className="badge-vip" style={{ fontSize: '8.5px', padding: '1px 4px' }}>
                      <Crown size={9} weight="fill" />
                    </span>
                  )}
                  {op.logado && op.nivel && (
                    <span style={{ backgroundColor: '#9b59b6', color: '#fff', fontSize: '10px', fontWeight: '900', padding: '1px 5px', borderRadius: '6px', border: '1.5px solid #000' }}>
                      Nv.{op.nivel}
                    </span>
                  )}
                  {op.nome}
                </div>

                {!op.posicaoPodio && !invisibilidadeAtiva && (
                  <span className="contador-cartas-oponente">
                    {op.qtdCartas}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {/* CENTRO DA MESA: MONTE DE COMPRA | CARTA CENTRAL + SETA GIRANDO AO REDOR | CONTADOR +N */}
        <div className="centro-mesa centro-mesa-popart">
          <div className="coluna-baralho">
            <CartaVerso
              tema={temaVerso}
              onClick={comprarCarta}
              tamanho="mesa"
              ativo={podeInteragir && !jaComprou}
              className="carta-baralho-monte"
            />

            {podeInteragir && !jaComprou && comprasAcumuladas === 0 && cartasSelecionadas.length === 0 && (
              <button className="btn btn-roxo btn-pequeno btn-comprar-monte" onClick={comprarCarta} style={{ margin: 0, marginTop: '6px' }}>
                {t.comprar}
              </button>
            )}
          </div>

          {/* CARTA CENTRAL COM ANEL DE DIREÇÃO GIRANDO AO REDOR */}
          <div className="centro-carta-wrapper">
            <div
              className="direcao-anel-container"
              style={{ transform: sentido === 1 ? 'scaleX(1)' : 'scaleX(-1)' }}
              aria-hidden="true"
            >
              <svg
                className="direcao-anel-svg"
                viewBox="0 0 220 220"
                fill="none"
              >
                <path
                  d="M 48 56 A 84 84 0 0 1 174 58"
                  stroke="rgba(255,255,255,0.68)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <polygon
                  points="182,76 186,44 157,57"
                  fill="rgba(255,255,255,0.85)"
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M 172 164 A 84 84 0 0 1 46 162"
                  stroke="rgba(255,255,255,0.68)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <polygon
                  points="38,144 34,176 63,163"
                  fill="rgba(255,255,255,0.85)"
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="pilha-descarte-slot">
              <AnimatePresence mode="popLayout">
                {cartaMesa && (
                  <Carta
                    key={cartaMesa.id}
                    carta={cartaMesa}
                    tema={cartaMesa.temaFrente || 'frente_padrao'}
                    tamanho="mesa"
                    initial={{ y: 110, scale: 1.25, rotate: -10, opacity: 0 }}
                    animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0.85, opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* CONTADOR VISÍVEL DE CARTAS ACUMULADAS (+2, +4, +6...) */}
            <AnimatePresence>
              {comprasAcumuladas > 0 && (
                <motion.div
                  key={`acumulo-${comprasAcumuladas}`}
                  className="contador-compra-mesa"
                  initial={{ scale: 0.3, rotate: -18, opacity: 0 }}
                  animate={{ scale: [1.3, 1], rotate: [-8, 4, -3], opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 18 }}
                >
                  <span className="contador-compra-numero">+{comprasAcumuladas}</span>
                  <span className="contador-compra-label">{t.acumulado}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* BOTÕES DE AÇÃO NA BORDA INFERIOR DA MESA (DE FRENTE PARA O JOGADOR) */}
        <div className="painel-acoes-mesa">
          {podeInteragir && cartasSelecionadas.length > 0 && (
            <button className="btn btn-verde" onClick={tentarJogarSelecionadas}>
              {t.jogar} ({cartasSelecionadas.length}) {t.cartas}
            </button>
          )}
          {podeInteragir && comprasAcumuladas > 0 && (
            <button className="btn btn-vermelho" onClick={comprarCarta}>
              {t.aceitarPunicao} (+{comprasAcumuladas})
            </button>
          )}
          {podeInteragir && jaComprou && cartasSelecionadas.length === 0 && comprasAcumuladas === 0 && (
            <button className="btn btn-cinza" onClick={passarVez}>{t.passarVez}</button>
          )}
        </div>
      </motion.div>

      {/* Controles Inferiores Direita (Emote e Botão KAOS) */}
      <div
        className="hud-controles-direita"
        style={{
          position: 'fixed',
          bottom: '90px',
          right: '20px',
          zIndex: 6000,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px'
        }}
      >
        <div style={{ position: 'relative' }}>
          {emotesAtivos[socket.id] && (
            <div className="emote-anim" style={{ zIndex: 5000 }}>
              <EmoteSticker id={emotesAtivos[socket.id]} size={isPortrait ? 46 : 64} />
            </div>
          )}
          <button
            className="btn-emote-toggle"
            onClick={() => setMenuEmoteAberto(!menuEmoteAberto)}
            style={{ background: '#fff', border: '3px solid #000', borderRadius: '50%', width: '55px', height: '55px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '3px 3px 0 #000', outline: 'none', transition: 'transform 0.1s' }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          ><Smiley size={36} weight="fill" color="#f1c40f" /></button>
          {menuEmoteAberto && (
            <div className="menu-emote-popup">
              <div className="botoes-emotes-menu">
                {emotesEquipados.map((emoteId, idx) => (
                  <button
                    key={`${emoteId}-${idx}`}
                    type="button"
                    className="btn-emote"
                    title={obterItemCosmetico(emoteId)?.nome || 'Emoji'}
                    onClick={() => enviarEmote(emoteId)}
                  >
                    <EmoteSticker id={emoteId} size={38} animar={false} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        {!meuJogadorInfo?.posicaoPodio && (
          <button className="btn-uno" onClick={() => socket.emit('apertar_uno', minhaSala)} style={{ position: 'static' }}>KAOS!</button>
        )}
      </div>

      {filaPassos[0] === 'zero' && !eventoAleatorioAtivo && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ margin: '0 0 15px 0' }}>{t.regraZero}</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button className="btn btn-cinza" onClick={() => resolverPasso({ alvoTroca: 'ninguem' })}>{t.nada}</button>
              <button className="btn btn-verde" onClick={() => resolverPasso({ alvoTroca: 'todos' })}>{t.rodarTodas}</button>
            </div>
            <h3 style={{ margin: '15px 0 10px 0' }}>{t.ouTrocar}</h3>
            <div className="grid-opcoes-zero">
              {oponentesOrdenados.filter(j => !j.posicaoPodio).map(j => (
                <button key={j.id} className="btn btn-azul" onClick={() => resolverPasso({ alvoTroca: j.id })} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <img src={gerarUrlAvatar(j.avatar, j.avatarEstilo || 'avatar_padrao')} width="30" height="30" style={{ borderRadius: '50%', backgroundColor: '#fff', border: '2px solid #000' }} alt="Avatar" />
                  {invisibilidadeAtiva ? j.nome : `${j.nome} (${j.qtdCartas})`}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {filaPassos[0] === 'espiar' && !maoEspiadaPrevia && !eventoAleatorioAtivo && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ margin: '0 0 15px 0' }}><Eye size={32} style={{ verticalAlign: 'middle' }} /> {t.espiarAlvo}</h2>
            <div className="grid-opcoes-zero">
              {oponentesOrdenados.filter(j => !j.posicaoPodio).map(j => (
                <button key={j.id} className="btn btn-roxo" onClick={() => { socket.emit('espiar_cartas_alvo', { codigoSala: minhaSala, alvoId: j.id }); props.setPayloadJogada(prev => ({ ...prev, alvoTroca: j.id })); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <img src={gerarUrlAvatar(j.avatar, j.avatarEstilo || 'avatar_padrao')} width="30" height="30" style={{ borderRadius: '50%', backgroundColor: '#fff', border: '2px solid #000' }} alt="Avatar" />
                  {invisibilidadeAtiva ? j.nome : `${j.nome} (${j.qtdCartas})`}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {maoEspiadaPrevia && !eventoAleatorioAtivo && (
        <div className="modal-overlay" style={{ zIndex: 1600 }}>
          <div className="modal-content" style={{ maxWidth: '620px', maxHeight: '85vh', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: '15px' }}>Cartas de {maoEspiadaPrevia.nome}:</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
              {maoEspiadaPrevia.cartas.map(c => (
                <Carta
                  key={c.id}
                  carta={{ ...c, cor: c.originalCor || c.cor, valor: c.originalCor ? c.originalValor : c.valor }}
                  tema={temaFrente}
                  tamanho="mini"
                />
              ))}
            </div>
            <button
              className="btn btn-azul"
              style={{ marginTop: '20px' }}
              onClick={() => {
                setMaoEspiadaPrevia(null);
                if (filaPassos.length > 0) resolverPasso({});
              }}
            >
              {t.fechar}
            </button>
          </div>
        </div>
      )}

      {filaPassos[0] === 'igualar' && !eventoAleatorioAtivo && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ margin: '0 0 5px 0' }}><Scales size={32} style={{ verticalAlign: 'middle' }} /> {t.igualarTitulo}</h2>
            <p style={{ marginBottom: '20px' }}>{t.igualarDesc}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              <button className="btn btn-verde" onClick={() => resolverPasso({ alvoOpcao: 'maior' })}>{t.igualarMaior}</button>
              <button className="btn btn-vermelho" onClick={() => resolverPasso({ alvoOpcao: 'menor' })}>{t.igualarMenor}</button>
            </div>
          </div>
        </div>
      )}

      {filaPassos[0] === 'numero' && !eventoAleatorioAtivo && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ margin: '0 0 5px 0' }}><Hash size={32} style={{ verticalAlign: 'middle' }} /> {t.escolherNumTitulo}</h2>
            <p style={{ marginBottom: '15px' }}>{t.escolherNumDesc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', maxWidth: '300px', margin: '0 auto' }}>
              {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
                <button key={num} onClick={() => resolverPasso({ alvoNumero: num })} style={{ width: '50px', height: '50px', fontSize: '24px', fontWeight: 'bold', backgroundColor: '#ecf0f1', border: '3px solid #000', borderRadius: '10px', cursor: 'pointer', boxShadow: '3px 3px 0 #000' }}>
                  {num}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {filaPassos[0] === 'cor' && !eventoAleatorioAtivo && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{t.escolhaCor}</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              {['vermelho', 'azul', 'verde', 'amarelo'].map(cor => (
                <button key={cor} onClick={() => resolverPasso({ novaCor: cor })} style={{ width: '70px', height: '70px', backgroundColor: getCorCss(cor), border: '4px solid #000', borderRadius: '12px', cursor: 'pointer', boxShadow: '4px 4px 0 #000' }}></button>
              ))}
            </div>
          </div>
        </div>
      )}

      {eventoNoveAtivo && !eventoAleatorioAtivo && !meuJogadorInfo?.posicaoPodio && (
        <div style={{ position: 'fixed', top: posicaoNove.top, left: posicaoNove.left, transform: 'translate(-50%, -50%)', textAlign: 'center', zIndex: 2000, pointerEvents: 'none' }}>
          <button
            className="btn-bater-mesa"
            onClick={baterNaMesa}
            disabled={euJaBati}
            style={{ pointerEvents: 'auto', width: '160px', height: '160px', borderRadius: '50%', border: '8px solid #000', backgroundColor: euJaBati ? '#2ed573' : '#ff4757', boxShadow: '6px 6px 0 #000', cursor: euJaBati ? 'default' : 'pointer', transition: 'all 0.1s', transform: euJaBati ? 'scale(0.9)' : 'scale(1.1)' }}
          >
            <HandPalm weight="fill" size={96} color="#000" />
          </button>
        </div>
      )}

      {/* MÃO DO JOGADOR EM LEQUE (COM PAGINAÇÃO APENAS NO VERTICAL) */}
      <div
        className="mao-container mao-leque"
        style={{ '--fator-sobreposicao': fatorSobreposicao }}
      >
        {temPaginaAnterior && (
          <button
            type="button"
            className="carta-kaos carta-paginacao"
            onClick={() => setPaginaMao(Math.max(0, paginaSegura - 1))}
            title="Mão anterior"
            style={{ zIndex: 1 }}
          >
            <div className="carta-kaos-miolo carta-paginacao-miolo">
              <CaretLeft size={28} weight="bold" />
              <span className="carta-paginacao-texto">
                {paginaSegura}/{paginasMao.length}
              </span>
            </div>
          </button>
        )}

        <AnimatePresence initial={false}>
          {cartasPaginaAtual.map((carta, index) => {
            const total = cartasPaginaAtual.length;
            const taSelecionada = Boolean(cartasSelecionadas.find(c => c.id === carta.id));
            const posNorm = total <= 1 ? 0 : (index / (total - 1)) - 0.5;
            const anguloMaximo = isPortrait
              ? (total > 6 ? 6 : Math.min(total * 2, 12))
              : (total > 12 ? 12 : Math.min(total * 3.5, 28));
            const angulo = posNorm * anguloMaximo;
            const arcoY = Math.round(posNorm * posNorm * (isPortrait ? 12 : 28));

            return (
              <Carta
                key={carta.id}
                carta={carta}
                tema={temaFrente}
                tamanho="mao"
                selecionada={taSelecionada}
                desabilitada={!podeInteragir}
                onClick={() => toggleSelecao(carta)}
                initial={{ y: -150, x: -70, scale: 0.45, rotate: -22, opacity: 0 }}
                animate={{
                  y: taSelecionada ? arcoY - 26 : arcoY,
                  x: 0,
                  scale: taSelecionada ? 1.09 : 1,
                  rotate: taSelecionada ? 0 : angulo,
                  opacity: 1
                }}
                exit={{
                  y: -190,
                  scale: 0.65,
                  rotate: 10,
                  opacity: 0,
                  transition: { duration: 0.24, ease: 'easeIn' }
                }}
                whileHover={{
                  y: arcoY - 26,
                  scale: 1.03,
                  rotate: 0,
                  zIndex: 80
                }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                style={{ zIndex: taSelecionada ? 70 + index : index + 2 }}
              />
            );
          })}
        </AnimatePresence>

        {temProximaPagina && (
          <button
            type="button"
            className="carta-kaos carta-paginacao"
            onClick={() => setPaginaMao(Math.min(paginasMao.length - 1, paginaSegura + 1))}
            title="Próxima mão"
            style={{ zIndex: 40 }}
          >
            <div className="carta-kaos-miolo carta-paginacao-miolo">
              <CaretRight size={28} weight="bold" />
              <span className="carta-paginacao-texto">
                {paginaSegura + 2}/{paginasMao.length}
              </span>
            </div>
          </button>
        )}
      </div>

    </div>
  );
}