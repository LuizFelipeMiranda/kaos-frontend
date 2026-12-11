import { useState } from 'react';
import {
  BookBookmark, Gear, MusicNote, SpeakerHigh, SpeakerSlash,
  Copy, Check, Crown, UserPlus, Skull, Trophy, Lock,
  GoogleLogo, SignOut, Star, Sword, CheckCircle, XCircle,
  Info, CalendarBlank, Cards, Lightning, Heart, Code, ChartBar
} from '@phosphor-icons/react';
import { Carta } from '../components/Carta';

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
    perfilUsuario, carregandoAuth, handleLoginGoogle, handleLogoutGoogle,
    modoRanqueada, emFilaRanqueada, statusFilaRanqueada, criarSalaRanqueada, alternarProntoRanqueada,
    rankingTemporada = { temporada: '', jogadores: [], carregando: true }
  } = props;

  const [linkCopiado, setLinkCopiado] = useState(false);
  const [modalCriarLigaAberto, setModalCriarLigaAberto] = useState(false);
  const [inputNomeLiga, setInputNomeLiga] = useState('');

  // Estados do modal de criação do RanKaos
  const [modalRanKaosAberto, setModalRanKaosAberto] = useState(false);
  const [regrasRanKaos, setRegrasRanKaos] = useState('kaos');
  const [formatoRanKaos, setFormatoRanKaos] = useState('pvp');

  // Estados dos modais de Ranking, Créditos e abas do Livro de Regras
  const [modalRankingAberto, setModalRankingAberto] = useState(false);
  const [modalCreditosAberto, setModalCreditosAberto] = useState(false);
  const [abaRegras, setAbaRegras] = useState('basico');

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
        return `LIGA DO KAOS (DUPLAS - 6 JOGADORES): 1ª dupla a bater ganha 1000 pts cada e 2ª dupla ganha 700 pts cada. Vence a dupla com mais pontos ao fim de ${totalPartidas} partidas!`;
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
    setInputNomeLiga('');
    setModalCriarLigaAberto(true);
  };

  const abrirModalRanKaos = () => {
    if (!perfilUsuario) {
      setErro('Faça login com o Google para jogar o RanKaos!');
      setTimeout(() => setErro(''), 4000);
      return;
    }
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
                <div style={{ fontWeight: '900', fontSize: '15px', color: '#2c3e50', lineHeight: 1.15 }}>
                  {perfilUsuario.nome}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px', flexWrap: 'wrap' }}>
                  <span style={{ backgroundColor: '#9b59b6', color: '#fff', fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '8px', border: '2px solid #000', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <Star size={11} weight="fill" /> Nv. {perfilUsuario.nivel || 1}
                  </span>
                  <span style={{ ...getEstiloPatente(perfilUsuario.patente || 'Bronze'), fontSize: '11px', fontWeight: '900', padding: '2px 7px', borderRadius: '8px', border: '2px solid #000' }}>
                    {perfilUsuario.patente || 'Bronze'} ({perfilUsuario.elo || 0} pts)
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogoutGoogle}
              className="btn btn-vermelho btn-pequeno"
              style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '5px', padding: '5px 11px', fontSize: '13px' }}
              title="Sair da conta Google"
            >
              <SignOut size={15} weight="bold" /> Sair
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '3px' }}>
            <span>Progresso de Nível</span>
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
            <GoogleLogo size={20} weight="bold" color="#e74c3c" /> Entrar com Google
          </button>
          <span style={{ fontSize: '11.5px', fontWeight: 'bold', color: '#7f8c8d' }}>
            Salve seu XP, Nível e jogue o RanKaos — ou jogue como Convidado
          </span>
        </div>
      )}
    </div>
  );

  const renderBotoesTopo = () => (
    <div className="home-botoes-topo">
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

      <button
        onClick={() => setModalCreditosAberto(true)}
        className="btn-icone-topo"
        style={{ background: '#9b59b6' }}
        title="Créditos"
      >
        <Info size={26} weight="bold" color="#fff" />
      </button>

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

          {/* CORPO DA PÁGINA INICIAL: PERFIL/SALA À ESQUERDA | MODOS À DIREITA */}
          <div className="home-main">
            <div className="home-col-esquerda">
              <div className="avatar-seletor-container" style={{ marginBottom: '10px' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{t.seuAvatar}</h3>
                <div className="avatar-display home-avatar" onClick={roletarAvatar}>
                  <img
                    src={`https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${meuAvatarSeed}`}
                    width="100%"
                    height="100%"
                    alt="Avatar"
                  />
                </div>
                <p style={{ fontSize: '12px', color: '#7f8c8d', margin: '6px 0 0 0', fontWeight: 'bold' }}>
                  Clique para alterar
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
                  Voltar para partida em andamento
                </button>
              )}
            </div>

            <div className="home-col-acoes">
              <button className="btn btn-verde home-btn-principal" onClick={criarSala}>
                {t.criarSala}
              </button>

              <button className="btn btn-vermelho home-btn-secundario" onClick={abrirModalRanKaos}>
                <Sword size={24} weight="fill" /> RanKaos
              </button>

              <button className="btn btn-amarelo home-btn-liga" onClick={abrirModalLiga}>
                <Trophy size={24} weight="fill" /> Liga do Kaos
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
              Ajude o KAOS
            </a>

            <div className="home-footer-links">
              <button
                type="button"
                className="home-footer-link"
                onClick={() => {}}
              >
                Política de privacidade
              </button>
              <button
                type="button"
                className="home-footer-link"
                onClick={() => {}}
              >
                Como jogar?
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* BOTÕES DO TOPO NA TELA DE SALA */}
          <button
            onClick={() => setModalRegrasAberto(true)}
            style={{ position: 'absolute', top: '15px', left: '15px', background: '#3498db', border: '3px solid #000', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '3px 3px 0 #000', zIndex: 10 }}
            title={t.regrasTitulo}
          ><BookBookmark size={28} weight="bold" color="#fff" /></button>

          <button
            onClick={() => setModalRankingAberto(true)}
            style={{ position: 'absolute', top: '15px', left: '75px', background: '#ff7a1a', border: '3px solid #000', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '3px 3px 0 #000', zIndex: 10 }}
            title="Ranking RanKaos"
          ><ChartBar size={28} weight="bold" color="#fff" /></button>

          <button
            onClick={() => setModalCreditosAberto(true)}
            style={{ position: 'absolute', top: '15px', right: '75px', background: '#9b59b6', border: '3px solid #000', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '3px 3px 0 #000', zIndex: 10 }}
            title="Créditos"
          ><Info size={28} weight="bold" color="#fff" /></button>

          <button
            onClick={() => setModalConfigAberto(true)}
            style={{ position: 'absolute', top: '15px', right: '15px', background: '#f1c40f', border: '3px solid #000', borderRadius: '50%', width: '50px', height: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', boxShadow: '3px 3px 0 #000', zIndex: 10 }}
            title={t.config}
          ><Gear size={28} weight="bold" color="#000" /></button>

          <h1 className="logo-kaos" style={{ marginTop: '20px' }}>
            <div className="carta-k-logo k-animado">K</div>AOS
          </h1>

          {/* BANNER DO RANKAOS */}
          {modoRanqueada && (
            <div style={{ backgroundColor: emFilaRanqueada ? '#8e44ad' : '#c0392b', color: '#fff', padding: '14px 20px', borderRadius: '18px', border: '4px solid #000', boxShadow: '4px 4px 0 #000', marginBottom: '20px' }}>
              <div style={{ fontSize: '22px', fontWeight: '900', color: '#f1c40f', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Sword size={24} weight="fill" /> RANKAOS — {formatoSelecionado === 'duplas' ? 'DUPLAS (2 vs 2)' : 'SOLO (4 JOGADORES)'}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '5px' }}>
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
            <div style={{ backgroundColor: ligaFinalizada ? '#27ae60' : emDesempate ? '#8e44ad' : '#2c3e50', color: '#fff', padding: '12px 20px', borderRadius: '18px', border: '4px solid #000', boxShadow: '4px 4px 0 #000', marginBottom: '20px' }}>
              <div style={{ fontSize: '22px', fontWeight: '900', color: '#f1c40f', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Trophy size={24} weight="fill" /> {nomeLiga}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '4px' }}>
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
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '25px' }}>
              <h2 style={{ margin: '0 0 10px 0' }}>{t.codigoSala} <span style={{ fontSize: '45px', color: '#ff4757', display: 'block' }}>{minhaSala}</span></h2>

              {!ligaFinalizada && !emFilaRanqueada && (
                <button
                  onClick={copiarLinkSala}
                  className={`btn ${linkCopiado ? 'btn-verde' : 'btn-azul'}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 20px', fontSize: '16px' }}
                >
                  {linkCopiado ? <Check size={20} weight="bold" /> : <Copy size={20} weight="bold" />}
                  {linkCopiado ? 'Link Copiado!' : (modoRanqueada ? 'Convidar Parceiro via Link' : 'Convidar via Link')}
                </button>
              )}
            </div>
          )}

          {podeEditarConfig ? (
            <div style={{ padding: '20px', border: '4px dashed #000', borderRadius: '20px', margin: '0 auto 25px auto', backgroundColor: '#f9f9f9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 10px 0' }}>Modo de Jogo:</h3>
                  <div className="modo-seletor-botoes" style={{ marginBottom: '5px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button className={`btn btn-modo ${regrasSelecionadas === 'casual' ? 'btn-azul' : 'btn-cinza'}`} onClick={() => setRegrasSelecionadas('casual')}>{t.casual}</button>
                      <button className={`btn btn-modo ${regrasSelecionadas === 'kaos' ? 'btn-roxo' : 'btn-cinza'}`} onClick={() => setRegrasSelecionadas('kaos')}>{t.kaos}</button>

                      <button
                        className={`btn btn-modo ${regrasSelecionadas === 'kaos_aleatorio' ? 'btn-verde' : 'btn-cinza'}`}
                        onClick={() => setRegrasSelecionadas('kaos_aleatorio')}
                        style={{ color: '#fff' }}
                      >
                        Kaos Aleatório
                      </button>
                    </div>

                    {!modoLiga && (
                      <button
                        className={`btn btn-modo ${regrasSelecionadas === 'boss' ? 'btn-vermelho' : 'btn-cinza'}`}
                        onClick={() => setRegrasSelecionadas('boss')}
                        style={{ width: '100%', marginTop: '5px', backgroundColor: regrasSelecionadas === 'boss' ? '#e74c3c' : '', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                      >
                        <Skull size={20} weight="bold" /> CHEFÃO (1 vs Todos)
                      </button>
                    )}
                  </div>
                </div>
                <div style={{ width: '4px', height: '90px', backgroundColor: '#000', margin: '0 15px', borderRadius: '2px' }}></div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 10px 0' }}>Formato:</h3>
                  <div className="modo-seletor-botoes" style={{ marginBottom: '5px', flexDirection: 'column', gap: '5px' }}>
                    <button disabled={regrasSelecionadas === 'boss'} className={`btn btn-modo ${formatoSelecionado === 'pvp' || regrasSelecionadas === 'boss' ? 'btn-amarelo' : 'btn-cinza'}`} style={{ backgroundColor: (formatoSelecionado === 'pvp' || regrasSelecionadas === 'boss') ? '#f1c40f' : '', color: (formatoSelecionado === 'pvp' || regrasSelecionadas === 'boss') ? '#000' : '#fff', opacity: regrasSelecionadas === 'boss' ? 0.6 : 1 }} onClick={() => setFormatoSelecionado('pvp')}>{t.pvp}</button>
                    <button disabled={regrasSelecionadas === 'boss'} className={`btn btn-modo ${formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss' ? 'btn-verde' : 'btn-cinza'}`} style={{ opacity: regrasSelecionadas === 'boss' ? 0.6 : 1 }} onClick={() => setFormatoSelecionado('duplas')}>{t.duplas}</button>
                  </div>
                </div>
              </div>

              {modoLiga && (
                <div style={{ marginTop: '15px', paddingTop: '12px', borderTop: '3px dashed #ccc' }}>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>Duração do Torneio:</h3>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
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

              <p style={{ fontSize: '13px', margin: '15px 0 0 0', fontWeight: 'bold', color: '#7f8c8d' }}>
                {getDescricaoFormato()}
              </p>
            </div>
          ) : (
            <div style={{ padding: '18px 20px', border: '4px dashed #000', borderRadius: '20px', margin: '0 auto 25px auto', backgroundColor: '#f9f9f9' }}>
              {(ligaEmAndamento || modoRanqueada) && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#ecf0f1', border: '2px solid #000', borderRadius: '10px', padding: '4px 12px', fontSize: '12px', fontWeight: '900', color: '#2c3e50', marginBottom: '12px' }}>
                  <Lock size={15} weight="bold" /> {modoRanqueada ? 'Regras oficiais do RanKaos' : ligaFinalizada ? 'Torneio encerrado' : 'Configurações bloqueadas durante o torneio'}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <div>
                  <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#7f8c8d', display: 'block', marginBottom: '6px' }}>Modo de Jogo:</span>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 16px', borderRadius: '12px', border: '3px solid #000', fontWeight: '900', fontSize: '15px', boxShadow: '2px 2px 0 #000', color: '#fff',
                    backgroundColor: regrasSelecionadas === 'casual' ? '#3498db' : regrasSelecionadas === 'kaos' ? '#9b59b6' : regrasSelecionadas === 'kaos_aleatorio' ? '#2ecc71' : '#e74c3c'
                  }}>
                    {regrasSelecionadas === 'boss' && <Skull size={18} weight="bold" />}
                    {regrasSelecionadas === 'casual' ? t.casual : regrasSelecionadas === 'kaos' ? t.kaos : regrasSelecionadas === 'kaos_aleatorio' ? 'Kaos Aleatório' : 'CHEFÃO (1 vs Todos)'}
                  </span>
                </div>

                <div style={{ width: '3px', height: '45px', backgroundColor: '#000', borderRadius: '2px' }}></div>

                <div>
                  <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#7f8c8d', display: 'block', marginBottom: '6px' }}>Formato:</span>
                  <span style={{
                    display: 'inline-block', padding: '6px 16px', borderRadius: '12px', border: '3px solid #000', fontWeight: '900', fontSize: '15px', boxShadow: '2px 2px 0 #000',
                    backgroundColor: (formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss') ? '#2ecc71' : '#f1c40f',
                    color: (formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss') ? '#fff' : '#000'
                  }}>
                    {(formatoSelecionado === 'duplas' && regrasSelecionadas !== 'boss') ? t.duplas : t.pvp}
                  </span>
                </div>

                {modoLiga && (
                  <>
                    <div style={{ width: '3px', height: '45px', backgroundColor: '#000', borderRadius: '2px' }}></div>
                    <div>
                      <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#7f8c8d', display: 'block', marginBottom: '6px' }}>Duração:</span>
                      <span style={{
                        display: 'inline-block', padding: '6px 16px', borderRadius: '12px', border: '3px solid #000', fontWeight: '900', fontSize: '15px', boxShadow: '2px 2px 0 #000',
                        backgroundColor: '#9b59b6', color: '#fff'
                      }}>
                        Melhor de {totalPartidas}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <p style={{ fontSize: '13px', margin: '15px 0 0 0', fontWeight: 'bold', color: '#7f8c8d' }}>
                {getDescricaoFormato()}
              </p>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '10px' }}>
            <h3 style={{ margin: 0 }}>
              {modoRanqueada
                ? (formatoSelecionado === 'duplas' ? `Sua Dupla (${jogadores.length}/2)` : 'Jogador (1/1)')
                : `${t.jogadores} (${jogadores.length}/6)`}
            </h3>
            {!modoRanqueada && jogadores[0]?.id === socket.id && jogadores.length < 6 && !ligaFinalizada && (
              <button className="btn btn-roxo btn-pequeno" onClick={adicionarBot} style={{ margin: 0, display: 'flex', gap: '5px', alignItems: 'center' }}>
                <UserPlus size={18} weight="bold" /> Adicionar Bot
              </button>
            )}
          </div>

          <div className="grid-jogadores">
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
                      <Crown size={24} weight="fill" color="#fff" />
                    </div>
                  )}

                  <div style={{ padding: '4px', borderRadius: '50%', backgroundColor: corEquipeLobby !== 'transparent' ? corEquipeLobby : '#ecf0f1', marginBottom: '10px' }}>
                    <img src={`https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${jogador.avatar}`} width="70" height="70" style={{ borderRadius: '50%', backgroundColor: '#fff', border: '3px solid #000', display: 'block' }} alt="Avatar" />
                  </div>

                  <span style={{ fontSize: '18px', fontWeight: '900', textAlign: 'center', lineHeight: '1.1' }}>
                    {jogador.nome} {jogador.id === socket.id && <span style={{ color: '#3498db', display: 'block', fontSize: '14px' }}>{t.voce}</span>}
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
                      EXPULSAR
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '35px', alignItems: 'center' }}>
            {modoRanqueada ? (
              <button
                className={`btn ${estouPronto ? 'btn-vermelho' : 'btn-verde'}`}
                onClick={alternarProntoRanqueada}
                style={{
                  fontSize: '24px',
                  padding: '14px 40px',
                  width: '100%',
                  maxWidth: '350px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                {estouPronto ? (
                  <><XCircle size={26} weight="fill" /> {emFilaRanqueada ? 'Cancelar Busca' : 'Cancelar'}</>
                ) : (
                  <><CheckCircle size={26} weight="fill" /> Pronto</>
                )}
              </button>
            ) : !ligaFinalizada && (
              jogadores[0]?.id === socket.id ? (
                <button
                  className="btn btn-vermelho"
                  onClick={iniciarPartida}
                  style={{
                    fontSize: '26px',
                    padding: '15px 40px',
                    width: '100%',
                    maxWidth: '350px',
                    opacity: (modoLiga && jogadores.length !== 6) ? 0.65 : 1
                  }}
                >
                  {modoLiga && jogadores.length !== 6
                    ? `Aguardando 6/6 (${jogadores.length}/6)`
                    : emDesempate
                    ? 'Iniciar Desempate!'
                    : t.iniciarPartida}
                </button>
              ) : (
                <div style={{ padding: '15px', border: '4px solid #000', borderRadius: '15px', backgroundColor: '#ecf0f1', width: '100%', maxWidth: '350px', fontWeight: 'bold' }}>
                  {t.aguardandoHost}
                </div>
              )
            )}
            <button className="btn btn-cinza" onClick={sairDaSala} style={{ marginTop: '10px' }}>{t.sairSala}</button>
          </div>
        </>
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
                        <span className="home-ranking-nome" title={jog.nome}>
                          {jog.nome}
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
              <BookBookmark size={28} weight="bold" color="#3498db" /> Guia Rápido do KAOS
            </h2>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
              <button
                className={`btn btn-pequeno ${abaRegras === 'basico' ? 'btn-azul' : 'btn-cinza'}`}
                onClick={() => setAbaRegras('basico')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}
              >
                <Cards size={16} weight="bold" /> Básico & Combos
              </button>
              <button
                className={`btn btn-pequeno ${abaRegras === 'cartas' ? 'btn-roxo' : 'btn-cinza'}`}
                onClick={() => setAbaRegras('cartas')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}
              >
                <Lightning size={16} weight="bold" /> Cartas Especiais
              </button>
              <button
                className={`btn btn-pequeno ${abaRegras === 'modos' ? 'btn-verde' : 'btn-cinza'}`}
                onClick={() => setAbaRegras('modos')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}
              >
                <Trophy size={16} weight="bold" /> Modos & Ranks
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
                  <strong>Kaos Aleatório:</strong> A cada <strong>50 segundos</strong> um evento global pausa a mesa (Chuva de Cartas, Troca-Troca, Queima de Estoque, etc.).
                </div>
                <div style={{ backgroundColor: '#fff5f5', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Chefão (1 vs Todos):</strong> Um jogador sorteado começa com 20 cartas e faz 2 jogadas por turno contra todos os outros.
                </div>
                <div style={{ backgroundColor: '#fffdf0', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>Liga do Kaos:</strong> Torneio de 6 jogadores (Melhor de 3 ou 5) com pontuação de pódio (1000 / 700 / 500 pts) e Morte Súbita em caso de empate.
                </div>
                <div style={{ backgroundColor: '#f9f0ff', border: '3px solid #000', borderRadius: '14px', padding: '11px 14px' }}>
                  <strong>RanKaos (Temporadas Trimestrais):</strong> Fila competitiva de 4 jogadores (Solo ou Duplas). Vitória <strong>+100 pts</strong>, derrota <strong>-30 pts</strong> (-20 no Bronze) e abandono <strong>-80 pts</strong>. A cada 3 meses ocorre um <strong>Soft Reset</strong> (mantém 40% do Elo, até 1000 pts) preservando seu XP e Nível.
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button className="btn btn-vermelho" onClick={() => setModalRegrasAberto(false)} style={{ width: '100%', margin: 0 }}>{t.fechar}</button>
            </div>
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
                  Avatares (CC BY 4.0)
                </div>
                <div>
                  Estilo <strong>Adventurer Neutral</strong> criado por <strong>Lisa Wischofsky</strong>, gerado via{' '}
                  <a href="https://www.dicebear.com" target="_blank" rel="noreferrer" style={{ color: '#2980b9', fontWeight: 'bold' }}>DiceBear</a>.
                  Licenciado sob{' '}
                  <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" style={{ color: '#2980b9', fontWeight: 'bold' }}>CC BY 4.0</a>.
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