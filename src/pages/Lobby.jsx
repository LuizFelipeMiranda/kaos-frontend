import { useState } from 'react';
import {
  BookBookmark, Gear, MusicNote, SpeakerHigh, SpeakerSlash,
  Copy, Check, Crown, UserPlus, Skull, Trophy, Lock,
  GoogleLogo, SignOut, Star, Sword, CheckCircle, XCircle, CalendarBlank,
  Cards, Lightning, Heart, Code, ChartBar, Target, GameController, Storefront, Backpack, ShieldCheck
} from '@phosphor-icons/react';
import { Carta } from '../components/Carta';
import { FichaIcon } from '../components/FichaIcon';
import {
  EQUIPADO_PADRAO,
  obterItemCosmetico,
  usuarioEhVip,
  gerarUrlAvatar
} from '../data/catalogoCosmeticos';

export default function Lobby(props) {
  const {
    t, idioma, setIdioma, nome, setNome, meuAvatarSeed, roletarAvatar,
    codigoSalaInput, setCodigoSalaInput, minhaSala, criarSala, criarSalaLiga, entrarSala,
    handleReconectar, jogadores, socket, regrasSelecionadas, setRegrasSelecionadas,
    formatoSelecionado, setFormatoSelecionado, iniciarPartida, adicionarBot,
    sairDaSala, expulsarJogador, handleSort, dragItem, dragOverItem,
    modalRegrasAberto, setModalRegrasAberto, modalConfigAberto, setModalConfigAberto,
    musicaAtiva, setMusicaAtiva, volumeMusica, setVolumeMusica, efeitosAtivos,
    setEfeitosAtivos, volumeEfeitos, setVolumeEfeitos,
    modoLiga, nomeLiga, totalPartidas, alterarTotalPartidas, partidaAtual, emDesempate,
    nomesEmpatados, ligaEmAndamento, ligaFinalizada, setErro,
    perfilUsuario, carregandoAuth, handleLoginGoogle, handleLogoutGoogle, resgatarMissao,
    onAbrirLoja, onAbrirInventario,
    modoRanqueada, emFilaRanqueada, statusFilaRanqueada, criarSalaRanqueada, alternarProntoRanqueada,
    rankingTemporada = { temporada: '', jogadores: [], carregando: true }
  } = props;

  const [linkCopiado, setLinkCopiado] = useState(false);
  const [modalJogarAberto, setModalJogarAberto] = useState(false);
  const [modalCriarLigaAberto, setModalCriarLigaAberto] = useState(false);
  const [inputNomeLiga, setInputNomeLiga] = useState('');

  // Estados do modal de criação do RanKaos
  const [modalRanKaosAberto, setModalRanKaosAberto] = useState(false);
  const [regrasRanKaos, setRegrasRanKaos] = useState('kaos');
  const [formatoRanKaos, setFormatoRanKaos] = useState('pvp');

  // Estados dos modais de Ranking, Missões, Créditos e abas do Livro de Regras
  const [modalRankingAberto, setModalRankingAberto] = useState(false);
  const [modalMissoesAberto, setModalMissoesAberto] = useState(false);
  const [modalCreditosAberto, setModalCreditosAberto] = useState(false);
  const [modalPrivacidadeAberto, setModalPrivacidadeAberto] = useState(false);
  const [abaRegras, setAbaRegras] = useState('basico');

  const ehVip = usuarioEhVip(perfilUsuario);
  const equipado = { ...EQUIPADO_PADRAO, ...(perfilUsuario?.equipado || {}) };
  const molduraEquipada = obterItemCosmetico(equipado.moldura);

  const missoes = perfilUsuario?.missoes || {};
  const temMissaoPronta = Boolean(perfilUsuario) && (
    ([2, 5, 7].some((meta, i) => (missoes.vitoriasDiarias || 0) >= meta && !(missoes.diariasResgatadas || []).includes(`d${i + 1}`))) ||
    (!missoes.semanalResgatada && ((missoes.vitoriasKaosSemanal || 0) >= 15 || (missoes.torneiosVencidosSemanal || 0) >= 3)) ||
    (ehVip && (missoes.vitoriasQualquerDiaria || 0) >= 3 && !(missoes.diariasResgatadas || []).includes('vd1')) ||
    (ehVip && (missoes.vitoriasQualquerSemanal || 0) >= 10 && !missoes.semanalVipResgatada)
  );

  const obterInfoTemporada = () => {
    const agora = new Date();
    const ano = agora.getFullYear();
    const mes = agora.getMonth();
    const trimestre = Math.floor(mes / 3) + 1;
    const fimTrimestre = new Date(ano, trimestre * 3, 0, 23, 59, 59);
    const diasRestantes = Math.max(1, Math.ceil((fimTrimestre - agora) / (1000 * 60 * 60 * 24)));
    return { id: `${ano}-T${trimestre}`, diasRestantes };
  };

  const temporadaInfo = obterInfoTemporada();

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

  const copiarLinkSala = () => {
    const url = `${window.location.origin}/?sala=${minhaSala}`;
    navigator.clipboard.writeText(url);
    setLinkCopiado(true);
    setTimeout(() => setLinkCopiado(false), 2000);
  };

  const getDescricaoFormato = () => {
    if (modoRanqueada) {
      return formatoSelecionado === 'duplas'
        ? 'RANKAOS (DUPLAS 2 vs 2): Convide seu amigo pelo link. Quando os 2 clicarem em Pronto, a dupla entra na fila! Vitória: +100 pts | Derrota: -30 pts (-20 no Bronze) | Abandono: -80 pts.'
        : 'RANKAOS (SOLO - 4 JOGADORES): Clique em Pronto para buscar 3 adversários! Vitória: +100 pts | Derrota: -30 pts (-20 no Bronze) | Abandono: -80 pts.';
    }
    if (modoLiga) {
      if (ligaFinalizada) {
        return `TORNEIO ENCERRADO: Confira a pontuação final nos cards abaixo e clique em Sair da Sala para voltar ao menu.`;
      }
      if (emDesempate) {
        return `MORTE SÚBITA (DESEMPATE): ${nomesEmpatados.join(' vs ')} — Quem bater primeiro dentre os empatados vence a Liga na hora!`;
      }
      if (formatoSelecionado === 'duplas') {
        return `LIGA DO KAOS (DUPLAS - 6 JOGADORES): 1ª dupla ganha 1000 pts cada, 2ª dupla ganha 700 pts cada e 3ª dupla ganha 500 pts cada. Vence a dupla com mais pontos ao fim de ${totalPartidas} partidas!`;
      }
      return `LIGA DO KAOS (SOLO - 6 JOGADORES): 1º ganha 1000 pts, 2º ganha 700 pts e 3º ganha 500 pts. Vence quem somar mais pontos ao fim de ${totalPartidas} partidas!`;
    }
    if (regrasSelecionadas === 'boss') return "MODO CHEFÃO: 1 vs Todos! O Chefão joga com 20 cartas e tem 2 jogadas seguidas por turno. Os outros jogadores se juntam para o derrotar! (Mínimo 3 jogadores, usa cartas Casuais).";
    if (regrasSelecionadas === 'kaos_aleatorio') return "KAOS ALEATÓRIO: Eventos aleatórios disparados a cada 50 segundos! O temporizador para e o caos acontece! (Usa cartas Casuais).";
    if (formatoSelecionado === 'duplas') return t.descDuplasReq;
    return regrasSelecionadas === 'casual' ? t.descCasual : t.descKaos;
  };

  const abrirModalLiga = () => {
    if (!nome || !nome.trim()) {
      setErro('Digite o seu nome antes de criar uma liga!');
      setTimeout(() => setErro(''), 3000);
      return;
    }
    setModalJogarAberto(false);
    setInputNomeLiga('');
    setModalCriarLigaAberto(true);
  };

  const abrirModalRanKaos = () => {
    if (!perfilUsuario) {
      setErro('Faça login com o Google para jogar o RanKaos!');
      setTimeout(() => setErro(''), 4000);
      return;
    }
    setModalJogarAberto(false);
    setRegrasRanKaos('kaos');
    setFormatoRanKaos('pvp');
    setModalRanKaosAberto(true);
  };

  const podeEditarConfig = jogadores[0]?.id === socket.id && !ligaEmAndamento && !modoRanqueada;
  const meuJogadorNoLobby = jogadores.find(j => j.id === socket.id);
  const estouPronto = Boolean(meuJogadorNoLobby?.pronto);

  const xpAtual = perfilUsuario?.xpAtualNoNivel || 0;
  const xpNec = perfilUsuario?.xpNecessario || 100;
  const porcentagemXp = Math.min(100, Math.round((xpAtual / xpNec) * 100));

  const renderPainelConta = () => (
    <div className="home-perfil-card" style={{ backgroundColor: perfilUsuario ? '#f4f9ff' : '#f9f9f9' }}>
      {carregandoAuth ? (
        <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#7f8c8d', padding: '10px 0' }}>
          Verificando conta...
        </div>
      ) : perfilUsuario ? (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', textAlign: 'left' }}>
              {perfilUsuario.foto ? (
                <img src={perfilUsuario.foto} alt="Perfil" referrerPolicy="no-referrer" className="home-perfil-foto" />
              ) : (
                <div className="home-perfil-foto home-perfil-inicial">
                  {(perfilUsuario.nome || 'J')[0].toUpperCase()}
                </div>
              )}
              <div>
                <div style={{ fontWeight: '900', fontSize: '15px', color: '#2c3e50', lineHeight: 1.15, display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap' }}>
                  <span>{perfilUsuario.nome}</span>
                  {ehVip && (
                    <span className="badge-vip">
                      <Crown size={11} weight="fill" /> VIP
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px', flexWrap: 'wrap' }}>
                  <span style={{ backgroundColor: '#9b59b6', color: '#fff', fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '8px', border: '2px solid #000', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <Star size={11} weight="fill" /> Nv. {perfilUsuario.nivel || 1}
                  </span>
                  <span style={{ ...getEstiloPatente(perfilUsuario.patente || 'Bronze'), fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '8px', border: '2px solid #000' }}>
                    {perfilUsuario.patente || 'Bronze'} ({perfilUsuario.elo || 0} pts)
                  </span>
                  <span style={{ backgroundColor: '#fff8db', color: '#000', fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '8px', border: '2px solid #000', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <FichaIcon size={14} /> {(perfilUsuario.fichas || 0).toLocaleString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogoutGoogle}
              className="btn btn-vermelho btn-pequeno"
              style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 11px', fontSize: '13px' }}
              title={t.sairConta}
            >
              <SignOut size={15} weight="bold" /> {t.sairConta}
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '3px' }}>
            <span>{t.progressoNivel}</span>
            <span>{xpAtual} / {xpNec} XP</span>
          </div>
          <div style={{ width: '100%', height: '12px', backgroundColor: '#dfe6e9', borderRadius: '10px', border: '2px solid #000', overflow: 'hidden' }}>
            <div style={{ width: `${porcentagemXp}%`, height: '100%', backgroundColor: '#2ecc71', transition: 'width 0.4s ease' }} />
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <button
            className="btn"
            onClick={handleLoginGoogle}
            style={{ backgroundColor: '#fff', color: '#2c3e50', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '15px', padding: '7px 18px', margin: 0 }}
          >
            <GoogleLogo size={20} weight="bold" color="#e74c3c" /> {t.entrarGoogle}
          </button>
          <span style={{ fontSize: '11.5px', fontWeight: 'bold', color: '#7f8c8d' }}>
            {t.salveProgresso}
          </span>
        </div>
      )}
    </div>
  );

  const renderBotoesTopo = (mostrarExtras = true) => (
    <div className="home-botoes-topo">
      <button
        onClick={() => setModalMissoesAberto(true)}
        className="btn-icone-topo"
        style={{ background: '#2ecc71', position: 'relative' }}
        title="Missões Diárias e Semanais"
      >
        <Target size={26} weight="bold" color="#fff" />
        {temMissaoPronta && <span className="badge-notificacao-missao" />}
      </button>

      {mostrarExtras && (
        <>
          <button
            onClick={() => setModalRankingAberto(true)}
            className="btn-icone-topo"
            style={{ background: '#ff7a1a' }}
            title="Ranking RanKaos"
          >
            <ChartBar size={26} weight="bold" color="#fff" />
          </button>

          <button
            onClick={() => setModalRegrasAberto(true)}
            className="btn-icone-topo"
            style={{ background: '#3498db' }}
            title={t.regrasTitulo}
          >
            <BookBookmark size={26} weight="bold" color="#fff" />
          </button>
        </>
      )}

      <button
        onClick={() => setModalConfigAberto(true)}
        className="btn-icone-topo"
        style={{ background: '#f1c40f' }}
        title={t.config}
      >
        <Gear size={26} weight="bold" color="#000" />
      </button>
    </div>
  );

  return (
    <div
      className={minhaSala ? 'container sala-container' : 'container home-container'}
      style={{ position: 'relative' }}
    >
      {!minhaSala ? (
        <>
          {/* CABEÇALHO DA PÁGINA INICIAL: LOGO | PERFIL | 4 ÍCONES */}
          <div className="home-header">
            <h1 className="logo-kaos home-logo">
              <div className="carta-k-logo k-animado">K</div>AOS
            </h1>

            <div className="home-header-centro">
              {renderPainelConta()}
            </div>

            {renderBotoesTopo()}
          </div>

          {/* CORPO DA PÁGINA INICIAL: AVATAR/NOME/CÓDIGO À ESQUERDA | JOGAR / LOJA / INVENTÁRIO À DIREITA */}
          <div className="home-main">
            <div className="home-col-esquerda">
              <div className="avatar-seletor-container" style={{ marginBottom: '10px' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{t.seuAvatar}</h3>
                <div className={`avatar-moldura-wrap ${molduraEquipada?.classeCss || 'moldura-padrao'}`}>
                  <div className="avatar-display home-avatar" onClick={roletarAvatar}>
                    <img
                      src={gerarUrlAvatar(meuAvatarSeed, equipado.avatar)}
                      width="100%"
                      height="100%"
                      alt="Avatar"
                    />
                  </div>
                </div>
                <p style={{ fontSize: '12px', color: '#7f8c8d', margin: '6px 0 0 0', fontWeight: 'bold' }}>
                  {t.cliqueAlterar}
                </p>
              </div>

              <input
                type="text"
                placeholder={t.seuNome}
                maxLength={12}
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="home-input-nome"
              />

              <div className="home-codigo-row">
                <input
                  type="text"
                  placeholder={t.codigo}
                  value={codigoSalaInput}
                  onChange={(e) => setCodigoSalaInput(e.target.value)}
                  className="home-input-codigo"
                />
                <button className="btn btn-azul home-btn-entrar" onClick={entrarSala}>
                  {t.entrar}
                </button>
              </div>

              {localStorage.getItem('kaos_sala_ativa') && (
                <button
                  className="btn btn-roxo btn-pequeno"
                  onClick={handleReconectar}
                  style={{ width: '100%', maxWidth: '275px', margin: '4px 0 0 0' }}
                >
                  {t.voltarPartida}
                </button>
              )}
            </div>

            <div className="home-col-acoes">
              <button
                className="btn btn-verde home-btn-principal"
                onClick={() => setModalJogarAberto(true)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
              >
                <GameController size={26} weight="fill" /> {t.jogarBtn}
              </button>

              <button
                className="btn btn-vermelho home-btn-secundario"
                onClick={onAbrirLoja}
              >
                <Storefront size={24} weight="fill" /> {t.loja}
              </button>

              <button
                className="btn btn-amarelo home-btn-liga"
                onClick={() => onAbrirInventario('frente')}
              >
                <Backpack size={24} weight="fill" /> {t.inventario}
              </button>
            </div>
          </div>

          {/* RODAPÉ: AJUDE O KAOS NO CENTRO | LINKS À DIREITA */}
          <div className="home-footer">
            <div className="home-footer-spacer" />

            <a
              href="https://livepix.gg/felpz3r4"
              target="_blank"
              rel="noreferrer"
              className="btn btn-amarelo home-btn-ajude"
            >
              {t.ajudeKaos}
            </a>

            <div className="home-footer-links">
              <button
                type="button"
                className="home-footer-link"
                onClick={() => setModalCreditosAberto(true)}
              >
                {t.creditos}
              </button>
              <button
                type="button"
                className="home-footer-link"
                onClick={() => setModalPrivacidadeAberto(true)}
              >
                {t.politicaPrivacidade}
              </button>
              <button
                type="button"
                className="home-footer-link"
                onClick={() => setModalRegrasAberto(true)}
              >
                {t.comoJogar}
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="sala-layout">
          {/* BOTÕES DO TOPO (MISSÕES E CONFIGURAÇÕES NA SALA) */}
          <div className="sala-topo-botoes">
            {renderBotoesTopo(false)}
          </div>

          <div className="sala-grid">
            {/* COLUNA ESQUERDA: LOGO + BANNER (RANKAOS/LIGA) + CÓDIGO + CONFIGURAÇÕES */}
            <div className="sala-col-esquerda">
              <h1 className="logo-kaos sala-logo">
                <div className="carta-k-logo k-animado">K</div>AOS
              </h1>

              {/* BANNER DO RANKAOS */}
              {modoRanqueada && (
                <div
                  className="sala-banner"
                  style={{ backgroundColor: emFilaRanqueada ? '#8e44ad' : '#c0392b' }}
                >
                  <div className="sala-banner-titulo">
                    <Sword size={20} weight="fill" /> RANKAOS — {formatoSelecionado === 'duplas' ? 'DUPLAS (2 vs 2)' : 'SOLO (4 JOG.)'}
                  </div>
                  <div className="sala-banner-sub">
                    {emFilaRanqueada
                      ? `Procurando partida... (${statusFilaRanqueada.naFila}/${statusFilaRanqueada.necessario} jogadores na fila)`
                      : formatoSelecionado === 'duplas'
                      ? 'Convide seu parceiro e cliquem em PRONTO para buscar partida!'
                      : 'Clique em PRONTO para entrar na fila competitiva!'}
                  </div>
                </div>
              )}

              {/* BANNER DA LIGA */}
              {modoLiga && (
                <div
                  className="sala-banner"
                  style={{ backgroundColor: ligaFinalizada ? '#27ae60' : emDesempate ? '#8e44ad' : '#2c3e50' }}
                >
                  <div className="sala-banner-titulo">
                    <Trophy size={20} weight="fill" /> {nomeLiga}
                  </div>
                  <div className="sala-banner-sub">
                    {ligaFinalizada
                      ? 'Torneio Encerrado!'
                      : emDesempate
                      ? `DESEMPATE (MORTE SÚBITA) • ${nomesEmpatados.join(' vs ')}`
                      : `Partida ${partidaAtual} de ${totalPartidas} • Sala Cheia Obrigatória (6 jogadores)`}
                  </div>
                </div>
              )}

              {/* CÓDIGO E LINK DE CONVITE (oculto no RanKaos Solo) */}
              {(!modoRanqueada || formatoSelecionado === 'duplas') && (
                <div className="sala-codigo-box">
                  <h2 className="sala-codigo-label">
                    {t.codigoSala}
                    <span className="sala-codigo-numero">{minhaSala}</span>
                  </h2>

                  {!ligaFinalizada && !emFilaRanqueada && (
                    <button
                      onClick={copiarLinkSala}
                      className={`btn ${linkCopiado ? 'btn-verde' : 'btn-azul'} sala-btn-convite`}
                    >
                      {linkCopiado ? <Check size={18} weight="bold" /> : <Copy size={18} weight="bold" />}
                      {linkCopiado ? t.linkCopiado : (modoRanqueada ? t.convidarParceiro : t.convidarLink)}
                    </button>
                  )}
                </div>
              )}

              {/* CAIXA DE CONFIGURAÇÕES */}
              {podeEditarConfig ? (
                <div className="sala-config-box">
                  <div className="sala-config-colunas">
                    <div style={{ flex: 1 }}>
                      <h3 className="sala-config-titulo">{t.modoJogoLabel}</h3>
                      <div className="modo-seletor-botoes" style={{ marginBottom: '5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button className={`btn btn-modo ${regrasSelecionadas === 'casual' ? 'btn-azul' : 'btn-cinza'}`} onClick={() => setRegrasSelecionadas('casual')}>{t.casual}</button>
                          <button className={`btn btn-modo ${regrasSelecionadas === 'kaos' ? 'btn-roxo' : 'btn-cinza'}`} onClick={() => setRegrasSelecionadas('kaos')}>{t.kaos}</button>
                          <button
                            className={`btn btn-modo ${regrasSelecionadas === 'kaos_aleatorio' ? 'btn-verde' : 'btn-cinza'}`}
                            onClick={() => setRegrasSelecionadas('kaos_aleatorio')}
                            style={{ color: '#fff' }}
                          >
                            {t.kaosAleatorio}
                          </button>
                        </div>

                        {!modoLiga && (
                          <button
                            className={`btn btn-modo ${regrasSelecionadas === 'boss' ? 'btn-vermelho' : 'btn-cinza'}`}
                            onClick={() => setRegrasSelecionadas('boss')}
                            style={{ width: '100%', margin: 0, backgroundColor: regrasSelecionadas === 'boss' ? '#e74c3c' : '', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                          >
                            <Skull size={18} weight="bold" /> {t.chefao}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="sala-config-divisor" />

                    <div style={{ flex: 1 }}>
                      <h3 className="sala-config-titulo">{t.formatoLabel}</h3>
                      <div className="modo-seletor-botoes" style={{ marginBottom: '5px', flexDirection: 'column', gap: '6px' }}>
                        <button
                          disabled={regrasSelecionadas === 'boss'}
                          className={`btn btn-modo ${formatoSelecionado === 'pvp' || regrasSelecionadas === 'boss' ? 'btn-amarelo' : 'btn-cinza'}`}
                          style={{
                            margin: 0,
                            backgroundColor: (formatoSelecionado === 'pvp' || regrasSelecionadas === 'boss') ? '#f1c40f' : '',
                            color: (formatoSelecionado === 'pvp' || regrasSelecionadas === 'boss') ? '#000' : '#fff',
                            opacity: regrasSelecionadas === 'boss' ? 0.6 : 1
                          }}
                          onClick={() => setFormatoSelecionado('pvp')}
                        >
                          {t.pvp}
                        </button>
                        <button
                          disabled={regrasSelecionadas === 'boss'}
                          className={`btn btn-modo ${formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss' ? 'btn-verde' : 'btn-cinza'}`}
                          style={{ margin: 0, opacity: regrasSelecionadas === 'boss' ? 0.6 : 1 }}
                          onClick={() => setFormatoSelecionado('duplas')}
                        >
                          {t.duplas}
                        </button>
                      </div>
                    </div>
                  </div>

                  {modoLiga && (
                    <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '3px dashed #ccc' }}>
                      <h3 className="sala-config-titulo" style={{ fontSize: '15px' }}>Duração do Torneio:</h3>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          className={`btn btn-modo ${totalPartidas === 3 ? 'btn-roxo' : 'btn-cinza'}`}
                          onClick={() => alterarTotalPartidas(3)}
                        >
                          Melhor de 3 Partidas
                        </button>
                        <button
                          className={`btn btn-modo ${totalPartidas === 5 ? 'btn-roxo' : 'btn-cinza'}`}
                          onClick={() => alterarTotalPartidas(5)}
                        >
                          Melhor de 5 Partidas
                        </button>
                      </div>
                    </div>
                  )}

                  <p className="sala-config-desc">
                    {getDescricaoFormato()}
                  </p>
                </div>
              ) : (
                <div className="sala-config-box">
                  {(ligaEmAndamento || modoRanqueada) && (
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#ecf0f1', border: '2px solid #000', borderRadius: '10px', padding: '4px 12px', fontSize: '12px', fontWeight: '900', color: '#2c3e50', marginBottom: '12px' }}>
                      <Lock size={15} weight="bold" /> {modoRanqueada ? 'Regras oficiais do RanKaos' : ligaFinalizada ? 'Torneio encerrado' : 'Configurações bloqueadas durante o torneio'}
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                      <span style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#7f8c8d', display: 'block', marginBottom: '6px' }}>Modo de Jogo:</span>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 14px', borderRadius: '12px', border: '3px solid #000', fontWeight: '900', fontSize: '14px', boxShadow: '2px 2px 0 #000', color: '#fff',
                        backgroundColor: regrasSelecionadas === 'casual' ? '#3498db' : regrasSelecionadas === 'kaos' ? '#9b59b6' : regrasSelecionadas === 'kaos_aleatorio' ? '#2ecc71' : '#e74c3c'
                      }}>
                        {regrasSelecionadas === 'boss' && <Skull size={16} weight="bold" />}
                        {regrasSelecionadas === 'casual' ? t.casual : regrasSelecionadas === 'kaos' ? t.kaos : regrasSelecionadas === 'kaos_aleatorio' ? 'Kaos Aleatório' : 'CHEFÃO (1 vs Todos)'}
                      </span>
                    </div>

                    <div style={{ width: '3px', height: '42px', backgroundColor: '#000', borderRadius: '2px' }} />

                    <div>
                      <span style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#7f8c8d', display: 'block', marginBottom: '6px' }}>Formato:</span>
                      <span style={{
                        display: 'inline-block', padding: '6px 14px', borderRadius: '12px', border: '3px solid #000', fontWeight: '900', fontSize: '14px', boxShadow: '2px 2px 0 #000',
                        backgroundColor: (formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss') ? '#2ecc71' : '#f1c40f',
                        color: (formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss') ? '#fff' : '#000'
                      }}>
                        {(formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss') ? t.duplas : t.pvp}
                      </span>
                    </div>

                    {modoLiga && (
                      <>
                        <div style={{ width: '3px', height: '42px', backgroundColor: '#000', borderRadius: '2px' }} />
                        <div>
                          <span style={{ fontSize: '12.5px', fontWeight: 'bold', color: '#7f8c8d', display: 'block', marginBottom: '6px' }}>Duração:</span>
                          <span style={{
                            display: 'inline-block', padding: '6px 14px', borderRadius: '12px', border: '3px solid #000', fontWeight: '900', fontSize: '14px', boxShadow: '2px 2px 0 #000',
                            backgroundColor: '#9b59b6', color: '#fff'
                          }}>
                            Melhor de {totalPartidas}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="sala-config-desc">
                    {getDescricaoFormato()}
                  </p>
                </div>
              )}
            </div>

            {/* COLUNA DIREITA: HEADER JOGADORES + GRID DE JOGADORES + INICIAR/SAIR */}
            <div className="sala-col-direita">
              <div className="sala-jogadores-header">
                <h3 style={{ margin: 0, fontSize: '19px' }}>
                  {modoRanqueada
                    ? (formatoSelecionado === 'duplas' ? `Sua Dupla (${jogadores.length}/2)` : 'Jogador (1/1)')
                    : `${t.jogadores} (${jogadores.length}/6)`}
                </h3>
              </div>

              <div className="grid-jogadores sala-grid-jogadores">
                {jogadores.map((jogador, index) => {
                  const ehHost = index === 0;
                  const euSouHost = jogadores[0]?.id === socket.id;
                  const podeGerenciarJogador = euSouHost && !ligaEmAndamento && !emFilaRanqueada;
                  let corEquipeLobby = 'transparent';

                  if (!modoRanqueada && formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss' && jogadores.length >= 4) {
                    const deslocamento = Math.floor(jogadores.length / 2);
                    const cores = ['#ff4757', '#f1c40f', '#3498db'];
                    corEquipeLobby = cores[index % deslocamento];
                  }

                  const molduraJog = obterItemCosmetico(jogador.moldura || 'moldura_padrao');

                  return (
                    <div
                      key={jogador.id}
                      className="card-jogador"
                      draggable={!modoRanqueada && podeGerenciarJogador}
                      onDragStart={() => (dragItem.current = index)}
                      onDragEnter={() => (dragOverItem.current = index)}
                      onDragEnd={handleSort}
                      onDragOver={(e) => e.preventDefault()}
                      style={{
                        cursor: (!modoRanqueada && podeGerenciarJogador) ? 'grab' : 'default',
                        backgroundColor: modoRanqueada && jogador.pronto
                          ? '#eafaf1'
                          : (!modoRanqueada && formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss')
                          ? `${corEquipeLobby}22`
                          : '#fff',
                        borderColor: modoRanqueada && jogador.pronto ? '#27ae60' : '#000'
                      }}
                    >
                      {ehHost && (
                        <div className="host-badge" title="Host da Sala">
                          <Crown size={22} weight="fill" color="#fff" />
                        </div>
                      )}

                      <div
                        className={`avatar-moldura-wrap ${molduraJog?.classeCss || 'moldura-padrao'}`}
                        style={{ marginBottom: '8px' }}
                      >
                        <div style={{ padding: corEquipeLobby !== 'transparent' ? '4px' : '0px', borderRadius: '50%', backgroundColor: corEquipeLobby !== 'transparent' ? corEquipeLobby : 'transparent' }}>
                          <img
                            src={gerarUrlAvatar(jogador.avatar, jogador.avatarEstilo || 'avatar_padrao')}
                            width="64"
                            height="64"
                            style={{ borderRadius: '50%', backgroundColor: '#fff', border: '3px solid #000', display: 'block' }}
                            alt="Avatar"
                          />
                        </div>
                      </div>

                      <span style={{ fontSize: '17px', fontWeight: '900', textAlign: 'center', lineHeight: '1.15', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
                          {jogador.nome}
                          {jogador.ehVip && (
                            <span className="badge-vip" style={{ fontSize: '9.5px', padding: '1px 5px' }}>
                              <Crown size={10} weight="fill" /> VIP
                            </span>
                          )}
                        </span>
                        {jogador.id === socket.id && <span style={{ color: '#3498db', fontSize: '13px' }}>{t.voce}</span>}
                      </span>

                      {jogador.logado && (
                        <div style={{ display: 'flex', gap: '4px', marginTop: '5px', flexWrap: 'wrap', justifyContent: 'center' }}>
                          {jogador.nivel && (
                            <span style={{ backgroundColor: '#9b59b6', color: '#fff', fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '7px', border: '2px solid #000' }}>
                              Nv. {jogador.nivel}
                            </span>
                          )}
                          {modoRanqueada && (
                            <span style={{ ...getEstiloPatente(jogador.patente || 'Bronze'), fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '7px', border: '2px solid #000' }}>
                              {jogador.patente || 'Bronze'}
                            </span>
                          )}
                        </div>
                      )}

                      {modoRanqueada ? (
                        <span style={{
                          fontSize: '13px',
                          fontWeight: '900',
                          marginTop: '6px',
                          color: jogador.pronto ? '#27ae60' : '#7f8c8d',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginBottom: (podeGerenciarJogador && !ehHost) ? '15px' : '0'
                        }}>
                          {jogador.pronto ? <><CheckCircle size={16} weight="fill" /> PRONTO</> : 'Aguardando'}
                        </span>
                      ) : (
                        <span style={{ fontSize: '14px', color: modoLiga ? '#8e44ad' : '#f39c12', fontWeight: '900', marginTop: '5px', marginBottom: (podeGerenciarJogador && !ehHost) ? '15px' : '0', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          {modoLiga ? <><Star size={14} weight="fill" /> {jogador.pontos || 0} pts</> : <><Trophy size={14} weight="fill" /> {jogador.vitorias || 0}</>}
                        </span>
                      )}

                      {podeGerenciarJogador && !ehHost && (
                        <button onClick={() => expulsarJogador(jogador.id)} style={{ position: 'absolute', bottom: '-10px', background: '#e74c3c', border: '3px solid #000', borderRadius: '10px', color: '#fff', padding: '2px 15px', cursor: 'pointer', fontWeight: '900', boxShadow: '2px 2px 0 #000' }} title="Expulsar">
                          X
                        </button>
                      )}
                    </div>
                  );
                })}

                {/* CARD DE ADICIONAR BOT */}
                {!modoRanqueada && jogadores[0]?.id === socket.id && jogadores.length < 6 && !ligaFinalizada && (
                  <button
                    type="button"
                    className="card-jogador card-adicionar-bot"
                    onClick={adicionarBot}
                    title="Adicionar Bot"
                  >
                    <div className="card-adicionar-bot-icone">
                      <UserPlus size={32} weight="bold" />
                    </div>
                    <span className="card-adicionar-bot-texto">Adicionar Bot</span>
                  </button>
                )}
              </div>

              <div className="sala-acoes">
                {modoRanqueada ? (
                  <button
                    className={`btn ${estouPronto ? 'btn-amarelo' : 'btn-verde'} sala-btn-iniciar`}
                    onClick={alternarProntoRanqueada}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  >
                    {estouPronto ? (
                      <><XCircle size={22} weight="fill" /> {emFilaRanqueada ? 'Cancelar Busca' : 'Cancelar'}</>
                    ) : (
                      <><CheckCircle size={22} weight="fill" /> Pronto</>
                    )}
                  </button>
                ) : !ligaFinalizada && (
                  jogadores[0]?.id === socket.id ? (
                    <button
                      className="btn btn-verde sala-btn-iniciar"
                      onClick={iniciarPartida}
                      style={{ opacity: (modoLiga && jogadores.length !== 6) ? 0.65 : 1 }}
                    >
                      {modoLiga && jogadores.length !== 6
                        ? `Aguardando 6/6 (${jogadores.length}/6)`
                        : emDesempate
                        ? 'Iniciar Desempate!'
                        : t.iniciarPartida}
                    </button>
                  ) : (
                    <div className="sala-aguardando-host">
                      {t.aguardandoHost}
                    </div>
                  )
                )}
                <button className="btn btn-vermelho sala-btn-sair" onClick={sairDaSala}>
                  {t.sairSala}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE ESCOLHA DO MODO DE JOGO (BOTÃO JOGAR) */}
      {modalJogarAberto && (
        <div className="modal-overlay" style={{ zIndex: 1270, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '90%', maxWidth: '420px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000', padding: '24px' }}>
            <h2 style={{ marginTop: 0, marginBottom: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#27ae60' }}>
              <GameController size={28} weight="fill" /> Escolha o Modo
            </h2>
            <p style={{ fontSize: '13px', fontWeight: 'bold', color: '#7f8c8d', margin: '0 0 18px 0' }}>
              Como você quer jogar hoje?
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button
                className="btn btn-verde"
                style={{ width: '100%', margin: 0, padding: '14px 18px', fontSize: '18px' }}
                onClick={() => {
                  setModalJogarAberto(false);
                  criarSala();
                }}
              >
                {t.criarSala}
              </button>

              <button
                className="btn btn-vermelho"
                style={{ width: '100%', margin: 0, padding: '14px 18px', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                onClick={abrirModalRanKaos}
              >
                <Sword size={22} weight="fill" /> RanKaos (Ranqueada)
              </button>

              <button
                className="btn btn-amarelo"
                style={{ width: '100%', margin: 0, padding: '14px 18px', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                onClick={abrirModalLiga}
              >
                <Trophy size={22} weight="fill" /> Liga do Kaos (Torneio)
              </button>
            </div>

            <button
              className="btn btn-cinza"
              onClick={() => setModalJogarAberto(false)}
              style={{ marginTop: '16px', width: '100%', marginLeft: 0, marginRight: 0 }}
            >
              {t.fechar}
            </button>
          </div>
        </div>
      )}

      {/* MODAL DE MISSÕES DIÁRIAS E SEMANAIS (+ EXTRAS VIP) */}
      {modalMissoesAberto && (
        <div className="modal-overlay" style={{ zIndex: 1260, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '92%', maxWidth: '520px', maxHeight: '85vh', overflowY: 'auto', padding: '24px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000', textAlign: 'left' }}>
            <h2 style={{ marginTop: 0, marginBottom: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#27ae60' }}>
              <Target size={28} weight="bold" /> Missões
            </h2>

            {!perfilUsuario ? (
              <p style={{ textAlign: 'center', fontWeight: 'bold', color: '#7f8c8d', margin: '20px 0' }}>
                Faça login com o Google para acompanhar e resgatar suas missões diárias e semanais!
              </p>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '16px', fontSize: '14px', fontWeight: '900' }}>
                  <span>Seu saldo:</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: '#fff8db', border: '2.5px solid #000', borderRadius: '10px', padding: '3px 10px', boxShadow: '2px 2px 0 #000' }}>
                    <FichaIcon size={18} /> {(perfilUsuario.fichas || 0).toLocaleString('pt-BR')} Fichas
                  </span>
                </div>

                <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', color: '#2980b9' }}>Missões Diárias (50 fichas cada)</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                  {[
                    { id: 'd1', meta: 2, titulo: 'Vença 2 partidas (qualquer modo)', fichas: 50, xp: 30 },
                    { id: 'd2', meta: 5, titulo: 'Vença 5 partidas (qualquer modo)', fichas: 50, xp: 40 },
                    { id: 'd3', meta: 7, titulo: 'Vença 7 partidas (qualquer modo)', fichas: 50, xp: 50 }
                  ].map((m) => {
                    const atual = Math.min(missoes.vitoriasDiarias || 0, m.meta);
                    const resgatada = (missoes.diariasResgatadas || []).includes(m.id);
                    const pronta = atual >= m.meta && !resgatada;
                    const pct = Math.round((atual / m.meta) * 100);

                    return (
                      <div key={m.id} className="missao-card">
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '900', fontSize: '13.5px', color: '#2c3e50' }}>{m.titulo}</div>
                          <div style={{ fontSize: '11.5px', fontWeight: 'bold', color: '#7f8c8d', margin: '3px 0' }}>
                            Progresso: {atual}/{m.meta} • +{m.xp} XP
                          </div>
                          <div className="missao-barra-bg">
                            <div className="missao-barra-fill" style={{ width: `${pct}%`, backgroundColor: resgatada ? '#95a5a6' : '#2ecc71' }} />
                          </div>
                        </div>

                        <button
                          className={`btn btn-pequeno ${resgatada ? 'btn-cinza' : pronta ? 'btn-verde' : 'btn-amarelo'}`}
                          disabled={!pronta}
                          onClick={() => resgatarMissao(m.id)}
                          style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '4px', opacity: (!pronta && !resgatada) ? 0.65 : 1 }}
                        >
                          {resgatada ? 'Resgatada' : (<><FichaIcon size={15} /> {pronta ? 'Resgatar' : `+${m.fichas}`}</>)}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', color: '#8e44ad' }}>Missão Semanal (500 fichas)</h3>
                {(() => {
                  const atualKaos = Math.min(missoes.vitoriasKaosSemanal || 0, 15);
                  const atualTorneios = Math.min(missoes.torneiosVencidosSemanal || 0, 3);
                  const resgatada = Boolean(missoes.semanalResgatada);
                  const pronta = !resgatada && (atualKaos >= 15 || atualTorneios >= 3);
                  const pct = Math.max(Math.round((atualKaos / 15) * 100), Math.round((atualTorneios / 3) * 100));

                  return (
                    <div className="missao-card" style={{ backgroundColor: '#faf5ff', borderColor: '#8e44ad', marginBottom: '16px' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '900', fontSize: '13.5px', color: '#2c3e50' }}>
                          Vença 15 partidas (Kaos / Aleatório) OU 3 Torneios
                        </div>
                        <div style={{ fontSize: '11.5px', fontWeight: 'bold', color: '#7f8c8d', margin: '3px 0' }}>
                          Kaos: {atualKaos}/15 • Torneios: {atualTorneios}/3 • +150 XP
                        </div>
                        <div className="missao-barra-bg">
                          <div className="missao-barra-fill" style={{ width: `${pct}%`, backgroundColor: resgatada ? '#95a5a6' : '#9b59b6' }} />
                        </div>
                      </div>

                      <button
                        className={`btn btn-pequeno ${resgatada ? 'btn-cinza' : pronta ? 'btn-roxo' : 'btn-amarelo'}`}
                        disabled={!pronta}
                        onClick={() => resgatarMissao('s1')}
                        style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '4px', opacity: (!pronta && !resgatada) ? 0.65 : 1 }}
                      >
                        {resgatada ? 'Resgatada' : (<><FichaIcon size={15} /> {pronta ? 'Resgatar' : '+500'}</>)}
                      </button>
                    </div>
                  );
                })()}

                <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', color: '#d35400', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Crown size={18} weight="fill" color="#f39c12" /> Missões Extras VIP
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    {
                      id: 'vd1',
                      meta: 3,
                      atual: Math.min(missoes.vitoriasQualquerDiaria || 0, 3),
                      resgatada: (missoes.diariasResgatadas || []).includes('vd1'),
                      titulo: 'Diária VIP: Vença 3 partidas em qualquer modo',
                      fichas: 100,
                      xp: 50
                    },
                    {
                      id: 'vs1',
                      meta: 10,
                      atual: Math.min(missoes.vitoriasQualquerSemanal || 0, 10),
                      resgatada: Boolean(missoes.semanalVipResgatada),
                      titulo: 'Semanal VIP: Vença 10 partidas em qualquer modo',
                      fichas: 500,
                      xp: 200
                    }
                  ].map((m) => {
                    const pronta = ehVip && m.atual >= m.meta && !m.resgatada;
                    const pct = Math.round((m.atual / m.meta) * 100);
                    return (
                      <div key={m.id} className="missao-card" style={{ backgroundColor: '#fffdf0', borderColor: '#f39c12', opacity: ehVip ? 1 : 0.78 }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '900', fontSize: '13.5px', color: '#2c3e50' }}>{m.titulo}</div>
                          <div style={{ fontSize: '11.5px', fontWeight: 'bold', color: '#7f8c8d', margin: '3px 0' }}>
                            {ehVip ? `Progresso: ${m.atual}/${m.meta} • +${m.xp} XP` : 'Exclusivo para assinantes do Passe VIP'}
                          </div>
                          <div className="missao-barra-bg">
                            <div className="missao-barra-fill" style={{ width: `${ehVip ? pct : 0}%`, backgroundColor: m.resgatada ? '#95a5a6' : '#f39c12' }} />
                          </div>
                        </div>

                        {!ehVip ? (
                          <button
                            className="btn btn-pequeno btn-amarelo"
                            onClick={() => {
                              setModalMissoesAberto(false);
                              onAbrirLoja();
                            }}
                            style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            <Lock size={14} weight="bold" /> VIP
                          </button>
                        ) : (
                          <button
                            className={`btn btn-pequeno ${m.resgatada ? 'btn-cinza' : pronta ? 'btn-verde' : 'btn-amarelo'}`}
                            disabled={!pronta}
                            onClick={() => resgatarMissao(m.id)}
                            style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '4px', opacity: (!pronta && !m.resgatada) ? 0.65 : 1 }}
                          >
                            {m.resgatada ? 'Resgatada' : (<><FichaIcon size={15} /> {pronta ? 'Resgatar' : `+${m.fichas}`}</>)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            <button
              className="btn btn-azul"
              onClick={() => setModalMissoesAberto(false)}
              style={{ marginTop: '18px', width: '100%', marginLeft: 0, marginRight: 0 }}
            >
              {t.fechar}
            </button>
          </div>
        </div>
      )}

      {/* MODAL DO RANKING RANKAOS */}
      {modalRankingAberto && (
        <div className="modal-overlay" style={{ zIndex: 1250, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '90%', maxWidth: '460px', maxHeight: '85vh', overflowY: 'auto', padding: '26px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2 style={{ marginTop: 0, marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#e67e22' }}>
              <Trophy size={28} weight="fill" color="#f39c12" /> Ranking RanKaos
            </h2>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#fff5eb', border: '2.5px solid #000', borderRadius: '10px', padding: '5px 12px', fontSize: '12px', fontWeight: '900', color: '#d35400', marginBottom: '18px', boxShadow: '2px 2px 0 #000' }}>
              <CalendarBlank size={16} weight="bold" />
              Temporada {rankingTemporada.temporada || temporadaInfo.id} • Termina em {temporadaInfo.diasRestantes}d
            </div>

            <div className="home-ranking-lista" style={{ textAlign: 'left' }}>
              {rankingTemporada.carregando ? (
                <div className="home-ranking-vazio">Carregando ranking...</div>
              ) : rankingTemporada.jogadores.length === 0 ? (
                <div className="home-ranking-vazio">
                  Nenhum jogador pontuou ainda nesta temporada. Seja o 1º no RanKaos!
                </div>
              ) : (
                rankingTemporada.jogadores.map((jog, idx) => {
                  const ehVoce = perfilUsuario && jog.uid === perfilUsuario.uid;
                  const coresPosicao = ['#f1c40f', '#bdc3c7', '#cd7f32'];
                  const corPos = coresPosicao[idx] || '#ecf0f1';

                  return (
                    <div
                      key={jog.uid || idx}
                      className={`home-ranking-item ${ehVoce ? 'eh-voce' : ''}`}
                    >
                      <div className="home-ranking-esq">
                        <span
                          className="home-ranking-pos"
                          style={{ backgroundColor: corPos, color: idx === 2 ? '#fff' : '#000' }}
                        >
                          {idx + 1}º
                        </span>
                        <span className="home-ranking-nome" title={jog.nome} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          {jog.nome}
                          {jog.ehVip && (
                            <span className="badge-vip" style={{ fontSize: '9px', padding: '1px 5px' }}>
                              <Crown size={9} weight="fill" /> VIP
                            </span>
                          )}
                        </span>
                      </div>

                      <div className="home-ranking-dir">
                        <span
                          style={{
                            ...getEstiloPatente(jog.patente || 'Bronze'),
                            fontSize: '11px',
                            fontWeight: '900',
                            padding: '2px 7px',
                            borderRadius: '7px',
                            border: '2px solid #000'
                          }}
                        >
                          {jog.patente || 'Bronze'}
                        </span>
                        <span className="home-ranking-elo">{jog.elo} pts</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <button
              className="btn btn-azul"
              onClick={() => setModalRankingAberto(false)}
              style={{ marginTop: '20px', width: '100%', marginLeft: 0, marginRight: 0 }}
            >
              {t.fechar}
            </button>
          </div>
        </div>
      )}

      {/* MODAL DE ESCOLHA DO RANKAOS */}
      {modalRanKaosAberto && (
        <div className="modal-overlay" style={{ zIndex: 1300, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '90%', maxWidth: '420px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2 style={{ marginTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#c0392b' }}>
              <Sword size={28} weight="fill" /> RanKaos
            </h2>
            <p style={{ fontSize: '13px', color: '#7f8c8d', fontWeight: 'bold', margin: '0 0 12px 0' }}>
              Partidas competitivas de 4 jogadores valendo pontos de Patente!
            </p>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#fff5f5', border: '2.5px solid #000', borderRadius: '10px', padding: '5px 12px', fontSize: '12px', fontWeight: '900', color: '#c0392b', marginBottom: '16px', boxShadow: '2px 2px 0 #000' }}>
              <CalendarBlank size={16} weight="bold" />
              Temporada {temporadaInfo.id} • Termina em {temporadaInfo.diasRestantes}d (Soft Reset)
            </div>

            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '15px' }}>Escolha o Modo:</h3>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                <button
                  className={`btn btn-modo ${regrasRanKaos === 'kaos' ? 'btn-roxo' : 'btn-cinza'}`}
                  onClick={() => setRegrasRanKaos('kaos')}
                >
                  Kaos
                </button>
                <button
                  className={`btn btn-modo ${regrasRanKaos === 'kaos_aleatorio' ? 'btn-verde' : 'btn-cinza'}`}
                  onClick={() => setRegrasRanKaos('kaos_aleatorio')}
                >
                  Kaos Aleatório
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '15px' }}>Escolha o Formato:</h3>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                <button
                  className={`btn btn-modo ${formatoRanKaos === 'pvp' ? 'btn-amarelo' : 'btn-cinza'}`}
                  style={{
                    backgroundColor: formatoRanKaos === 'pvp' ? '#f1c40f' : '',
                    color: formatoRanKaos === 'pvp' ? '#000' : '#fff'
                  }}
                  onClick={() => setFormatoRanKaos('pvp')}
                >
                  Solo (4 Jog.)
                </button>
                <button
                  className={`btn btn-modo ${formatoRanKaos === 'duplas' ? 'btn-azul' : 'btn-cinza'}`}
                  style={{
                    backgroundColor: formatoRanKaos === 'duplas' ? '#3498db' : '',
                    color: formatoRanKaos === 'duplas' ? '#fff' : '#fff'
                  }}
                  onClick={() => setFormatoRanKaos('duplas')}
                >
                  Duplas (2 vs 2)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button className="btn btn-cinza" onClick={() => setModalRanKaosAberto(false)}>Cancelar</button>
              <button
                className="btn btn-vermelho"
                onClick={() => {
                  criarSalaRanqueada(regrasRanKaos, formatoRanKaos);
                  setModalRanKaosAberto(false);
                }}
              >
                Ir para o Pré-Lobby
              </button>
            </div>
          </div>
        </div>
      )}

      {modalCriarLigaAberto && (
        <div className="modal-overlay" style={{ zIndex: 1300, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '90%', maxWidth: '400px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2 style={{ marginTop: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Trophy size={28} weight="fill" color="#f1c40f" /> Liga do Kaos
            </h2>
            <p style={{ fontSize: '14px', color: '#7f8c8d', fontWeight: 'bold', margin: '0 0 15px 0' }}>
              Torneio exclusivo para 6 jogadores (Solo ou Duplas) com pontuação por pódio!
            </p>
            <input
              type="text"
              placeholder="Nome da Liga (máx. 12)"
              maxLength={12}
              value={inputNomeLiga}
              onChange={(e) => setInputNomeLiga(e.target.value.slice(0, 12))}
              style={{ width: '85%', fontSize: '16px', textAlign: 'center', margin: '0 0 6px 0' }}
            />
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#7f8c8d', marginBottom: '15px' }}>
              {inputNomeLiga.length}/12 caracteres
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button className="btn btn-cinza" onClick={() => setModalCriarLigaAberto(false)}>Cancelar</button>
              <button
                className="btn btn-verde"
                onClick={() => {
                  if (!inputNomeLiga.trim()) {
                    setErro('Digite o nome da Liga!');
                    setTimeout(() => setErro(''), 3000);
                    return;
                  }
                  criarSalaLiga(inputNomeLiga);
                  setModalCriarLigaAberto(false);
                }}
              >
                Criar Liga
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIVRO DE REGRAS ILUSTRADO */}
      {modalRegrasAberto && (
        <div className="modal-overlay" style={{ zIndex: 1200, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '92%', maxWidth: '640px', maxHeight: '85vh', overflowY: 'auto', textAlign: 'left', padding: '24px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2 style={{ textAlign: 'center', marginTop: 0, marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <BookBookmark size={28} weight="bold" color="#3498db" /> {t.guiaRapido}
            </h2>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
              <button
                className={`btn btn-pequeno ${abaRegras === 'basico' ? 'btn-azul' : 'btn-cinza'}`}
                onClick={() => setAbaRegras('basico')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}
              >
                <Cards size={16} weight="bold" /> {t.abaBasico}
              </button>
              <button
                className={`btn btn-pequeno ${abaRegras === 'cartas' ? 'btn-roxo' : 'btn-cinza'}`}
                onClick={() => setAbaRegras('cartas')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}
              >
                <Lightning size={16} weight="bold" /> {t.abaCartas}
              </button>
              <button
                className={`btn btn-pequeno ${abaRegras === 'modos' ? 'btn-verde' : 'btn-cinza'}`}
                onClick={() => setAbaRegras('modos')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}
              >
                <Trophy size={16} weight="bold" /> {t.abaModos}
              </button>
            </div>

            {abaRegras === 'basico' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ backgroundColor: '#f4f9ff', border: '3px solid #000', borderRadius: '15px', padding: '12px 15px' }}>
                  <h3 style={{ margin: '0 0 6px 0', color: '#2980b9', fontSize: '16px' }}>Objetivo</h3>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.45' }}>
                    Seja o primeiro a <strong>zerar as cartas da mão</strong>. Combine a <strong>cor</strong> ou o <strong>número/símbolo</strong> da carta no centro da mesa. Se não tiver jogada, compre 1 carta.
                  </p>
                </div>

                <div style={{ backgroundColor: '#fffdf0', border: '3px solid #000', borderRadius: '15px', padding: '12px 15px' }}>
                  <h3 style={{ margin: '0 0 10px 0', color: '#d35400', fontSize: '16px' }}>Combos Permitidos</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <Carta carta={{ cor: 'vermelho', valor: '5' }} tamanho="mini" />
                      <Carta carta={{ cor: 'azul', valor: '5' }} tamanho="mini" />
                    </div>
                    <div style={{ flex: 1, minWidth: '180px', fontSize: '13.5px' }}>
                      <strong>Mesmo Número ou Ação:</strong> Jogue várias cartas iguais de uma vez (ex: dois 5 ou dois +2).
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <Carta carta={{ cor: 'verde', valor: '6' }} tamanho="mini" />
                      <Carta carta={{ cor: 'verde', valor: '7' }} tamanho="mini" />
                      <Carta carta={{ cor: 'verde', valor: '8' }} tamanho="mini" />
                    </div>
                    <div style={{ flex: 1, minWidth: '180px', fontSize: '13.5px' }}>
                      <strong>Sequência da Mesma Cor:</strong> Combine números em ordem crescente ou decrescente da mesma cor. Apenas o efeito da <strong>última carta</strong> da sequência é ativado!
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: '#fff5f5', border: '3px solid #000', borderRadius: '15px', padding: '12px 15px' }}>
                  <h3 style={{ margin: '0 0 6px 0', color: '#c0392b', fontSize: '16px' }}>Botão KAOS! e Tempo</h3>
                  <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.45' }}>
                    Ao ficar com <strong>1 carta</strong>, aperte o botão vermelho <strong>KAOS!</strong> antes que alguém clique para denunciar você (punição: +1 carta). Cada turno dura <strong>25 segundos</strong>.
                  </p>
                </div>
              </div>
            )}

            {abaRegras === 'cartas' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                {[
                  { carta: { cor: 'azul', valor: '0' }, titulo: 'Zero (Troca de Mãos)', desc: 'Troque sua mão com um jogador, gire todas as mãos ou mantenha a sua.' },
                  { carta: { cor: 'vermelho', valor: '9' }, titulo: 'Nove (Bate-Mesa)', desc: 'Todos precisam clicar na mão vermelha! O último a clicar compra cartas.' },
                  { carta: { cor: 'verde', valor: '+2' }, titulo: 'Compras (+2, +3, +4, +6)', desc: 'Acumulam entre si! Jogue outra carta de compra para repassar o total.' },
                  { carta: { cor: 'amarelo', valor: 'bloqueio' }, titulo: 'Bloqueio & Inverter', desc: 'Pula o próximo jogador ou inverte o sentido da mesa.' },
                  { carta: { cor: 'preto', valor: 'espiar' }, titulo: 'Espiar (Modo Kaos)', desc: 'Revela todas as cartas da mão de um adversário à sua escolha.' },
                  { carta: { cor: 'preto', valor: 'igualar' }, titulo: 'Igualar (Modo Kaos)', desc: 'Iguala a quantidade de cartas de todos pela maior ou menor mão da mesa.' },
                  { carta: { cor: 'preto', valor: 'reinicio' }, titulo: 'Reinício (Modo Kaos)', desc: 'Recolhe todas as mãos, embaralha e distribui 7 cartas novas para todos.' },
                  { carta: { cor: 'preto', valor: 'escolher_numero' }, titulo: 'Escolher Número (Kaos)', desc: 'Define um número de 0 a 9 que o próximo jogador deverá combinar.' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#f8f9fa', border: '3px solid #000', borderRadius: '14px', padding: '10px' }}>
                    <Carta carta={item.carta} tamanho="mini" />
                    <div>
                      <div style={{ fontWeight: '900', fontSize: '14px', color: '#2c3e50', marginBottom: '3px' }}>{item.titulo}</div>
                      <div style={{ fontSize: '12.5px', color: '#555', lineHeight: '1.35' }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {abaRegras === 'modos' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ backgroundColor: '#f4f9ff', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Casual & Kaos:</strong> O modo <strong>Casual</strong> usa apenas cartas clássicas. O modo <strong>Kaos</strong> libera +3, +6, Espiar, Igualar, Reinício e Escolher Número.
                </div>
                <div style={{ backgroundColor: '#eafaf1', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Kaos Aleatório:</strong> A cada <strong>50 segundos</strong> um de <strong>8 eventos globais</strong> pausa a mesa: Mundo Invertido, Troca-Troca, Chuva de Cartas (+4), Balanceamento, Fique de Olho, Presente Kaótico (+2/+4), Queima de Estoque e <strong>Invisibilidade</strong> (ninguém vê as cartas nem a quantidade dos outros até o próximo evento).
                </div>
                <div style={{ backgroundColor: '#fff5f5', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Chefão (1 vs Todos):</strong> Um jogador sorteado começa com 20 cartas e faz 2 jogadas por turno contra todos os outros.
                </div>
                <div style={{ backgroundColor: '#fffdf0', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Liga do Kaos:</strong> Torneio de 6 jogadores (Melhor de 3 ou 5) com pontuação de pódio (<strong>1000 / 700 / 500 pts</strong> no Solo e em Duplas) e Morte Súbita em caso de empate.
                </div>
                <div style={{ backgroundColor: '#f9f0ff', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>RanKaos (Temporadas Trimestrais):</strong> Fila competitiva de 4 jogadores (Solo ou Duplas). Vitória <strong>+100 pts</strong>, derrota <strong>-30 pts</strong> (-20 no Bronze) e abandono <strong>-80 pts</strong>. A cada 3 meses ocorre um <strong>Soft Reset</strong> (mantém 40% do Elo, até 1000 pts) preservando seu XP e Nível.
                </div>
                <div style={{ backgroundColor: '#f8f9fa', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Emojis & Cosméticos:</strong> Personalize cartas (frente e verso), moldura, avatar e <strong>6 slots de emojis Pop Art</strong> no Inventário usando fichas ganhas nas missões diárias (qualquer modo) e semanais.
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button className="btn btn-vermelho" onClick={() => setModalRegrasAberto(false)} style={{ width: '100%', margin: 0 }}>{t.fechar}</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE POLÍTICA DE PRIVACIDADE (LGPD) */}
      {modalPrivacidadeAberto && (
        <div className="modal-overlay" style={{ zIndex: 1250, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '92%', maxWidth: '640px', maxHeight: '85vh', overflowY: 'auto', textAlign: 'left', padding: '24px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2 style={{ textAlign: 'center', marginTop: 0, marginBottom: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#2980b9' }}>
              <ShieldCheck size={28} weight="fill" color="#2980b9" /> {t.privacidadeTitulo}
            </h2>
            <p style={{ textAlign: 'center', fontSize: '12px', fontWeight: 'bold', color: '#7f8c8d', margin: '0 0 16px 0' }}>
              {t.privacidadeAtualizacao}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', lineHeight: '1.48', color: '#2c3e50' }}>
              <div style={{ backgroundColor: '#f4f9ff', border: '3px solid #000', borderRadius: '14px', padding: '12px 14px' }}>
                <strong>1. Controlador e Base Legal:</strong> O <strong>KAOS</strong> é um jogo online independente, operado por <strong>Luiz Felipe Miranda Freitas</strong>, em conformidade com a <strong>LGPD (Lei nº 13.709/2018)</strong> e o <strong>Marco Civil da Internet (Lei nº 12.965/2014)</strong>. Não exibimos anúncios nem utilizamos cookies de rastreamento ou marketing.
              </div>

              <div style={{ backgroundColor: '#fffdf0', border: '3px solid #000', borderRadius: '14px', padding: '12px 14px' }}>
                <strong>2. Dados coletados e finalidade:</strong>
                <div style={{ marginTop: '4px' }}>• <strong>Convidados:</strong> apenas apelido temporário e seed de avatar em memória durante a sala.</div>
                <div>• <strong>Login com Google (Firebase Auth):</strong> UID, nome exibido (até 12 caracteres) e foto de perfil. <strong>Não armazenamos sua senha nem seu e-mail no banco do jogo.</strong></div>
                <div>• <strong>Progresso no Firestore:</strong> XP, nível, fichas, inventário, itens/emojis equipados, missões, vitórias, partidas jogadas, Elo, patente e histórico de temporadas.</div>
                <div>• <strong>Ranking público:</strong> nome, foto, nível, patente, Elo e status VIP podem ser exibidos no Ranking da temporada.</div>
                <div>• <strong>Endereço IP (somente em memória RAM):</strong> usado temporariamente durante a partida para prevenção anti-farm e integridade do RanKaos; não é salvo no banco de dados.</div>
                <div>• <strong>Armazenamento local (<code>localStorage</code>):</strong> apenas a chave <code>kaos_sala_ativa</code> para permitir reconexão em caso de queda.</div>
              </div>

              <div style={{ backgroundColor: '#f8f9fa', border: '3px solid #000', borderRadius: '14px', padding: '12px 14px' }}>
                <strong>3. Serviços de terceiros:</strong> Utilizamos <strong>Google Firebase</strong> (autenticação e banco de dados), <strong>Render</strong> (servidor em tempo real), <strong>Vercel</strong> (hospedagem da interface), <strong>DiceBear</strong> (geração de avatares SVG a partir de seed), <strong>Google Fonts</strong> e link externo para <strong>LivePix</strong> (doações voluntárias — não coletamos dados financeiros ou bancários).
              </div>

              <div style={{ backgroundColor: '#eafaf1', border: '3px solid #000', borderRadius: '14px', padding: '12px 14px' }}>
                <strong>4. Direitos do titular (Art. 18 da LGPD):</strong> Você pode solicitar confirmação de tratamento, acesso, correção ou <strong>exclusão da sua conta e dados</strong> a qualquer momento pelo canal de contato do responsável: <strong>[INSIRA SEU E-MAIL DE CONTATO]</strong>. Ao sair da conta, o token local é revogado imediatamente.
              </div>

              <div style={{ backgroundColor: '#fff5f5', border: '3px solid #000', borderRadius: '14px', padding: '12px 14px' }}>
                <strong>5. Público e conduta:</strong> Recomendado para maiores de <strong>12 anos</strong> (menores devem utilizar com ciência dos pais ou responsáveis — Art. 14 da LGPD e ECA). O jogo contém emojis humorísticos/irreverentes (ex.: dedo do meio). Não são permitidos nomes ofensivos, abuso ou trapaça.
              </div>

              <div style={{ backgroundColor: '#f9f0ff', border: '3px solid #000', borderRadius: '14px', padding: '12px 14px' }}>
                <strong>6. Doações, Passe VIP e Propriedade Intelectual:</strong> Doações via <strong>LivePix</strong> são voluntárias e destinadas a manter o jogo online. Quando pagamentos do Passe VIP forem liberados, os termos de assinatura, cancelamento e direito de arrependimento (Art. 49 do CDC) serão exibidos antes da contratação. O KAOS é um projeto independente e não possui vínculo ou afiliação com marcas de terceiros.
              </div>
            </div>

            <button
              className="btn btn-azul"
              onClick={() => setModalPrivacidadeAberto(false)}
              style={{ marginTop: '18px', width: '100%', marginLeft: 0, marginRight: 0 }}
            >
              {t.fechar}
            </button>
          </div>
        </div>
      )}

      {/* MODAL DE CRÉDITOS */}
      {modalCreditosAberto && (
        <div className="modal-overlay" style={{ zIndex: 1200, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '90%', maxWidth: '460px', maxHeight: '85vh', overflowY: 'auto', textAlign: 'left', padding: '26px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2 style={{ textAlign: 'center', marginTop: 0, marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#8e44ad' }}>
              <Heart size={26} weight="fill" color="#e74c3c" /> Créditos
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', lineHeight: '1.45' }}>
              <div style={{ backgroundColor: '#f4f9ff', border: '3px solid #000', borderRadius: '14px', padding: '12px' }}>
                <div style={{ fontWeight: '900', fontSize: '15px', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Code size={18} weight="bold" color="#3498db" /> Criação e Desenvolvimento
                </div>
                <div>
                  <strong>Luiz Felipe Miranda Freitas</strong> (felpz3r4)
                </div>
              </div>

              <div style={{ backgroundColor: '#fffdf0', border: '3px solid #000', borderRadius: '14px', padding: '12px' }}>
                <div style={{ fontWeight: '900', fontSize: '15px', marginBottom: '4px' }}>
                  Avatares (DiceBear)
                </div>
                <div>
                  Estilos gerados via{' '}
                  <a href="https://www.dicebear.com" target="_blank" rel="noreferrer" style={{ color: '#2980b9', fontWeight: 'bold' }}>DiceBear</a>:
                  <div style={{ marginTop: '4px', fontSize: '12.5px' }}>
                    • <strong>Adventurer Neutral</strong> e <strong>Lorelei Neutral:</strong> Lisa Wischofsky (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" style={{ color: '#2980b9' }}>CC BY 4.0</a> / CC0 1.0)
                  </div>
                  <div style={{ fontSize: '12.5px' }}>
                    • <strong>Big Ears Neutral:</strong> The Visual Team (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" style={{ color: '#2980b9' }}>CC BY 4.0</a>)
                  </div>
                  <div style={{ fontSize: '12.5px' }}>
                    • <strong>Bottts Neutral:</strong> Pablo Stanley (uso pessoal e comercial gratuito)
                  </div>
                  <div style={{ fontSize: '12.5px' }}>
                    • <strong>Pixel Art Neutral:</strong> DiceBear (CC0 1.0)
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: '#f8f9fa', border: '3px solid #000', borderRadius: '14px', padding: '12px' }}>
                <div style={{ fontWeight: '900', fontSize: '15px', marginBottom: '4px' }}>
                  Ícones e Tipografia
                </div>
                <div style={{ marginBottom: '4px' }}>
                  • <strong>Ícones:</strong>{' '}
                  <a href="https://phosphoricons.com" target="_blank" rel="noreferrer" style={{ color: '#2980b9', fontWeight: 'bold' }}>Phosphor Icons</a> (Licença MIT)
                </div>
                <div>
                  • <strong>Fontes:</strong> <strong>Fredoka</strong> via{' '}
                  <a href="https://fonts.google.com" target="_blank" rel="noreferrer" style={{ color: '#2980b9', fontWeight: 'bold' }}>Google Fonts</a> (SIL Open Font License)
                </div>
              </div>
            </div>

            <button
              className="btn btn-azul"
              onClick={() => setModalCreditosAberto(false)}
              style={{ marginTop: '18px', width: '100%', marginLeft: 0, marginRight: 0 }}
            >
              {t.fechar}
            </button>
          </div>
        </div>
      )}

      {modalConfigAberto && (
        <div className="modal-overlay" style={{ zIndex: 1200, backdropFilter: 'blur(5px)' }}>
          <div className="modal-content" style={{ width: '320px', border: '6px solid #000', borderRadius: '25px', boxShadow: '8px 8px 0 #000' }}>
            <h2>{t.config}</h2>
            <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 'bold' }}><span style={{ fontSize: '24px' }}>{idioma === 'pt' ? '🇧🇷' : '🇺🇸'}</span> {t.idioma}</div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className={`btn btn-pequeno ${idioma === 'pt' ? 'btn-azul' : 'btn-cinza'}`} onClick={() => setIdioma('pt')}>Português</button>
                <button className={`btn btn-pequeno ${idioma === 'en' ? 'btn-azul' : 'btn-cinza'}`} onClick={() => setIdioma('en')}>English</button>
              </div>
            </div>
            <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 'bold' }}><MusicNote size={24} /> {t.musica}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
                <button className="btn btn-pequeno" onClick={() => setMusicaAtiva(!musicaAtiva)} style={{ backgroundColor: musicaAtiva ? '#2ecc71' : '#e74c3c' }}>{musicaAtiva ? <SpeakerHigh size={20} /> : <SpeakerSlash size={20} />}</button>
                <input type="range" min="0" max="1" step="0.05" value={volumeMusica} onChange={(e) => setVolumeMusica(parseFloat(e.target.value))} style={{ width: '100%', cursor: 'pointer', margin: 0, padding: 0 }} />
              </div>
            </div>
            <div style={{ margin: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 'bold' }}><SpeakerHigh size={24} /> {t.efeitos}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
                <button className="btn btn-pequeno" onClick={() => setEfeitosAtivos(!efeitosAtivos)} style={{ backgroundColor: efeitosAtivos ? '#2ecc71' : '#e74c3c' }}>{efeitosAtivos ? <SpeakerHigh size={20} /> : <SpeakerSlash size={20} />}</button>
                <input type="range" min="0" max="1" step="0.05" value={volumeEfeitos} onChange={(e) => setVolumeEfeitos(parseFloat(e.target.value))} style={{ width: '100%', cursor: 'pointer', margin: 0, padding: 0 }} />
              </div>
            </div>
            <button className="btn btn-azul" onClick={() => setModalConfigAberto(false)} style={{ marginTop: '10px', width: '100%' }}>{t.fechar}</button>
          </div>
        </div>
      )}
    </div>
  );
}