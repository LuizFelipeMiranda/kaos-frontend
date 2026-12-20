import { useState } from 'react';
import {
  ArrowLeft, Crown, Check, Sparkle, Storefront, Lock, Backpack
} from '@phosphor-icons/react';
import { Carta, CartaVerso } from '../components/Carta';
import { EmoteSticker } from '../components/EmoteSticker';
import { FichaIcon } from '../components/FichaIcon';
import {
  VIP_CONFIG,
  RARIDADES,
  CATEGORIAS_COSMETICOS,
  CATALOGO_COSMETICOS,
  usuarioEhVip,
  jogadorPossuiItem,
  gerarUrlAvatar
} from '../data/catalogoCosmeticos';

export default function Loja({
  perfilUsuario,
  meuAvatarSeed,
  comprarCosmetico,
  onVoltar,
  onAbrirInventario,
  onAssinarVip,
  comprandoId = null
}) {
const [categoriaAtiva, setCategoriaAtiva] = useState('todos');
  const [agora] = useState(() => Date.now());

  const ehVip = usuarioEhVip(perfilUsuario);
  const fichasAtuais = perfilUsuario?.fichas || 0;
  const diasRestantesVip = ehVip
    ? Math.max(1, Math.ceil((Number(perfilUsuario.vipAte) - agora) / (1000 * 60 * 60 * 24)))
    : 0;
  // Itens da vitrine (exclui os padrões gratuitos e os exclusivos que vêm no VIP)
  const itensLoja = CATALOGO_COSMETICOS.filter((item) => {
    if (item.padrao || item.exclusivoVip) return false;
    if (categoriaAtiva === 'todos') return true;
    return item.categoria === categoriaAtiva;
  });

  const renderPreviaItem = (item) => {
    if (item.categoria === 'frente') {
      return (
        <div className="loja-previa-cartas">
          <Carta
            carta={{ cor: 'vermelho', valor: '+2' }}
            tema={item.id}
            tamanho="mini"
            style={{ transform: 'rotate(-8deg)', marginRight: '-16px' }}
          />
          <Carta
            carta={{ cor: 'azul', valor: '7' }}
            tema={item.id}
            tamanho="mini"
            style={{ transform: 'rotate(7deg)', zIndex: 2 }}
          />
        </div>
      );
    }

    if (item.categoria === 'verso') {
      return (
        <div className="loja-previa-cartas">
          <CartaVerso tema={item.id} tamanho="mini" />
        </div>
      );
    }

    if (item.categoria === 'moldura') {
      return (
        <div className={`avatar-moldura-wrap ${item.classeCss}`}>
          <img
            src={gerarUrlAvatar(meuAvatarSeed, perfilUsuario?.equipado?.avatar || 'avatar_padrao')}
            alt={item.nome}
            className="loja-previa-avatar-img"
          />
        </div>
      );
    }

    if (item.categoria === 'avatar') {
      return (
        <div className="avatar-moldura-wrap moldura-padrao">
          <img
            src={gerarUrlAvatar(meuAvatarSeed, item.id)}
            alt={item.nome}
            className="loja-previa-avatar-img"
          />
        </div>
      );
    }

    if (item.categoria === 'emote') {
      return (
        <div className="loja-previa-emote">
          <EmoteSticker id={item.id} size={72} />
        </div>
      );
    }

    return null;
  };

  return (
    <div className="container loja-container">
      {/* BARRA SUPERIOR */}
      <div className="loja-header">
        <button type="button" className="btn btn-cinza btn-pequeno loja-btn-voltar" onClick={onVoltar}>
          <ArrowLeft size={18} weight="bold" /> Voltar
        </button>

        <h2 className="loja-titulo">
          <Storefront size={28} weight="fill" color="#e74c3c" /> Loja do KAOS
        </h2>

        <div className="loja-saldo-pill" title="Seu saldo de Fichas">
          <FichaIcon size={20} />
          <span>{fichasAtuais.toLocaleString('pt-BR')}</span>
        </div>
      </div>

      {/* BANNER VIP EM DESTAQUE NO TOPO */}
      <div className="loja-vip-banner">
        <div className="loja-vip-info">
          <div className="loja-vip-topo-row">
            <span className="badge-vip" style={{ fontSize: '12px', padding: '4px 10px' }}>
              <Crown size={14} weight="fill" /> {VIP_CONFIG.titulo}
            </span>
            {ehVip ? (
              <span className="loja-vip-status-ativo">
                <Check size={14} weight="bold" /> VIP Ativo • Restam {diasRestantesVip}d
              </span>
            ) : (
              <span className="loja-vip-preco-tag">{VIP_CONFIG.precoExibicao}</span>
            )}
          </div>

          <h3 className="loja-vip-subtitulo">
            Destaque-se na mesa e acelere seu progresso!
          </h3>

          <ul className="loja-vip-beneficios">
            {VIP_CONFIG.beneficios.map((b, idx) => (
              <li key={idx}>
                <Sparkle size={14} weight="fill" color="#ffd700" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="loja-vip-direita">
          <div className="loja-vip-previa">
            <CartaVerso
              tema="verso_vip_imperial"
              tamanho="mini"
              style={{ transform: 'rotate(-10deg)', marginRight: '-18px' }}
            />
            <Carta
              carta={{ cor: 'preto', valor: '+6' }}
              tema="frente_vip_imperial"
              tamanho="mini"
              style={{ transform: 'rotate(8deg)', zIndex: 2 }}
            />
          </div>

          <button
            type="button"
            className="btn btn-amarelo loja-vip-btn"
            onClick={onAssinarVip}
          >
            <Crown size={18} weight="fill" />
            {ehVip ? 'Renovar VIP' : 'Assinar VIP'}
          </button>
        </div>
      </div>

      {/* ABAS DE CATEGORIA */}
      <div className="loja-abas">
        <button
          type="button"
          className={`btn btn-pequeno ${categoriaAtiva === 'todos' ? 'btn-azul' : 'btn-cinza'}`}
          onClick={() => setCategoriaAtiva('todos')}
        >
          Todos
        </button>
        {CATEGORIAS_COSMETICOS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`btn btn-pequeno ${categoriaAtiva === cat.id ? 'btn-azul' : 'btn-cinza'}`}
            onClick={() => setCategoriaAtiva(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* AVISO PARA CONVIDADOS */}
      {!perfilUsuario && (
        <div className="loja-aviso-login">
          <Lock size={16} weight="bold" /> Faça login com o Google na tela inicial para comprar e salvar seus cosméticos.
        </div>
      )}

      {/* VITRINE DE ITENS */}
      <div className="loja-grid">
        {itensLoja.map((item) => {
          const raridade = RARIDADES[item.raridade] || RARIDADES.raro;
          const possui = jogadorPossuiItem(perfilUsuario, item);
          const podeComprar = Boolean(perfilUsuario) && !possui && fichasAtuais >= item.preco;
          const estaComprando = comprandoId === item.id;

          return (
            <div key={item.id} className={`loja-card ${possui ? 'possuido' : ''}`}>
              <span
                className="loja-raridade-badge"
                style={{ backgroundColor: raridade.cor, color: raridade.texto }}
              >
                {raridade.label}
              </span>

              <div className="loja-card-previa">
                {renderPreviaItem(item)}
              </div>

              <div className="loja-card-nome">{item.nome}</div>

              {possui ? (
                <button
                  type="button"
                  className="btn btn-verde btn-pequeno loja-card-btn"
                  onClick={() => onAbrirInventario(item.categoria)}
                >
                  <Backpack size={15} weight="bold" /> No Inventário
                </button>
              ) : (
                <button
                  type="button"
                  className={`btn btn-pequeno loja-card-btn ${podeComprar ? 'btn-amarelo' : 'btn-cinza'}`}
                  disabled={!podeComprar || estaComprando}
                  onClick={() => comprarCosmetico(item.id)}
                  style={{ opacity: podeComprar ? 1 : 0.7 }}
                >
                  <FichaIcon size={16} />
                  <span>{estaComprando ? 'Comprando...' : item.preco.toLocaleString('pt-BR')}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}