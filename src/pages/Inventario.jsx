import { useState } from 'react';
import {
  ArrowLeft, Backpack, Check, Sparkle, Crown
} from '@phosphor-icons/react';
import { Carta, CartaVerso } from '../components/Carta';
import { EmoteSticker } from '../components/EmoteSticker';
import {
  RARIDADES,
  CATEGORIAS_COSMETICOS,
  CATALOGO_COSMETICOS,
  EQUIPADO_PADRAO,
  obterItemCosmetico,
  jogadorPossuiItem,
  gerarUrlAvatar,
  normalizarEmotesEquipados
} from '../data/catalogoCosmeticos';

export default function Inventario({
  perfilUsuario,
  meuAvatarSeed,
  categoriaInicial = 'frente',
  equiparCosmetico,
  onVoltar,
  equipandoId = null
}) {
  const [categoriaAtiva, setCategoriaAtiva] = useState(categoriaInicial);
  const [itemSelecionadoId, setItemSelecionadoId] = useState(null);
  const [slotEmoteAtivo, setSlotEmoteAtivo] = useState(0);

  const equipadoAtual = {
    ...EQUIPADO_PADRAO,
    ...(perfilUsuario?.equipado || {})
  };
  const emotesEquipados = normalizarEmotesEquipados(equipadoAtual.emotes);
  const ehCategoriaEmote = categoriaAtiva === 'emote';

 // Filtra apenas os itens que o jogador possui na categoria ativa
  const itensPossuidos = CATALOGO_COSMETICOS.filter(
    (item) => item.categoria === categoriaAtiva && jogadorPossuiItem(perfilUsuario, item)
  );

  const idEquipadoNaCategoria = ehCategoriaEmote
    ? emotesEquipados[slotEmoteAtivo]
    : (equipadoAtual[categoriaAtiva] || EQUIPADO_PADRAO[categoriaAtiva]);

  // Se o jogador clicou num item da lista e ele pertence à categoria atual, mostra-o; caso contrário mostra o equipado
  const itemEmDestaque = (() => {
    if (itemSelecionadoId) {
      const encontrado = itensPossuidos.find((i) => i.id === itemSelecionadoId);
      if (encontrado) return encontrado;
    }
    return obterItemCosmetico(idEquipadoNaCategoria) || itensPossuidos[0] || null;
  })();
  const raridadeDestaque = RARIDADES[itemEmDestaque?.raridade] || RARIDADES.comum;
  const jaEstaEquipado = ehCategoriaEmote
    ? emotesEquipados[slotEmoteAtivo] === itemEmDestaque?.id
    : itemEmDestaque?.id === idEquipadoNaCategoria;
  const estaEquipando = equipandoId === itemEmDestaque?.id;

  const trocarCategoria = (novaCat) => {
    setCategoriaAtiva(novaCat);
    setItemSelecionadoId(null);
  };

  const renderPalcoCentral = (item) => {
    if (!item) return null;

    if (item.categoria === 'frente') {
      return (
        <div className="inv-palco-cartas">
          <Carta
            carta={{ cor: 'vermelho', valor: '+2' }}
            tema={item.id}
            tamanho="mao"
            style={{ transform: 'rotate(-7deg) scale(1.12)', marginRight: '-12px' }}
          />
          <Carta
            carta={{ cor: 'azul', valor: '9' }}
            tema={item.id}
            tamanho="mao"
            style={{ transform: 'rotate(6deg) scale(1.12)', zIndex: 2 }}
          />
        </div>
      );
    }

    if (item.categoria === 'verso') {
      return (
        <div className="inv-palco-cartas">
          <CartaVerso
            tema={item.id}
            tamanho="mao"
            style={{ transform: 'scale(1.16)' }}
          />
        </div>
      );
    }

    if (item.categoria === 'moldura') {
      return (
        <div className={`avatar-moldura-wrap ${item.classeCss}`}>
          <img
            src={gerarUrlAvatar(meuAvatarSeed, equipadoAtual.avatar)}
            alt={item.nome}
            className="inv-palco-avatar-img"
          />
        </div>
      );
    }

    if (item.categoria === 'avatar') {
      const molduraEquipada = obterItemCosmetico(equipadoAtual.moldura);
      return (
        <div className={`avatar-moldura-wrap ${molduraEquipada?.classeCss || 'moldura-padrao'}`}>
          <img
            src={gerarUrlAvatar(meuAvatarSeed, item.id)}
            alt={item.nome}
            className="inv-palco-avatar-img"
          />
        </div>
      );
    }

    if (item.categoria === 'emote') {
      return (
        <div className="inv-palco-emote">
          <EmoteSticker id={item.id} size={96} />
        </div>
      );
    }

    return null;
  };

  const renderMiniPrevia = (item) => {
    if (item.categoria === 'frente') {
      return (
        <Carta
          carta={{ cor: 'vermelho', valor: 'K' }}
          tema={item.id}
          tamanho="mini"
        />
      );
    }
    if (item.categoria === 'verso') {
      return <CartaVerso tema={item.id} tamanho="mini" />;
    }
    if (item.categoria === 'moldura') {
      return (
        <div className={`avatar-moldura-wrap ${item.classeCss}`}>
          <img
            src={gerarUrlAvatar(meuAvatarSeed, equipadoAtual.avatar)}
            alt={item.nome}
            className="inv-mini-avatar-img"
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
            className="inv-mini-avatar-img"
          />
        </div>
      );
    }
    if (item.categoria === 'emote') {
      return <EmoteSticker id={item.id} size={52} animar={false} />;
    }
    return null;
  };

  return (
    <div className="container inv-container">
      {/* TOPO */}
      <div className="inv-header">
        <button type="button" className="btn btn-cinza btn-pequeno inv-btn-voltar" onClick={onVoltar}>
          <ArrowLeft size={18} weight="bold" /> Voltar
        </button>

        <h2 className="inv-titulo">
          <Backpack size={28} weight="fill" color="#f39c12" /> Inventário
        </h2>

        <div className="inv-header-spacer" />
      </div>

      {/* SELETOR DE CATEGORIA */}
      <div className="inv-categorias">
        {CATEGORIAS_COSMETICOS.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`btn btn-pequeno ${categoriaAtiva === cat.id ? 'btn-roxo' : 'btn-cinza'}`}
            onClick={() => trocarCategoria(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ÁREA CENTRAL: NOME DO ITEM NO TOPO + ITEM EQUIPADO CENTRALIZADO NO MEIO */}
      {itemEmDestaque && (
        <div className="inv-destaque-box">
          <div className="inv-item-topo">
            <span
              className="loja-raridade-badge"
              style={{ backgroundColor: raridadeDestaque.cor, color: raridadeDestaque.texto }}
            >
              {raridadeDestaque.label}
            </span>
            <h3 className="inv-item-nome">{itemEmDestaque.nome}</h3>
          </div>

          <div className="inv-palco">
            {renderPalcoCentral(itemEmDestaque)}
          </div>

          <div className="inv-acao-destaque">
            {jaEstaEquipado ? (
              <span className="inv-selo-equipado">
                <Check size={16} weight="bold" />
                {ehCategoriaEmote ? `Equipado no Slot ${slotEmoteAtivo + 1}` : 'Equipado'}
              </span>
            ) : (
              <button
                type="button"
                className="btn btn-verde btn-pequeno inv-btn-equipar"
                disabled={!perfilUsuario || estaEquipando}
                onClick={() => equiparCosmetico(
                  categoriaAtiva,
                  itemEmDestaque.id,
                  ehCategoriaEmote ? slotEmoteAtivo : null
                )}
              >
                <Sparkle size={16} weight="fill" />
                {estaEquipando
                  ? 'Equipando...'
                  : ehCategoriaEmote
                  ? `Equipar no Slot ${slotEmoteAtivo + 1}`
                  : 'Equipar Item'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 6 SLOTS DE EMOJI */}
      {ehCategoriaEmote && (
        <div className="inv-slots-bloco">
          <div className="inv-prateleira-titulo">
            Seus 6 slots na partida (clique em um slot para trocar)
          </div>
          <div className="inv-slots-grid">
            {emotesEquipados.map((emoteId, idx) => {
              const info = obterItemCosmetico(emoteId);
              const ativo = idx === slotEmoteAtivo;
              return (
                <button
                  key={`slot-${idx}`}
                  type="button"
                  className={`inv-slot-card ${ativo ? 'ativo' : ''}`}
                  onClick={() => {
                    setSlotEmoteAtivo(idx);
                    setItemSelecionadoId(emoteId);
                  }}
                >
                  <span className="inv-slot-numero">{idx + 1}</span>
                  <EmoteSticker id={emoteId} size={46} animar={ativo} />
                  <span className="inv-slot-nome">{info?.nome || 'Emoji'}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* PRATELEIRA INFERIOR: LISTA DE ITENS QUE O JOGADOR TEM, UM AO LADO DO OUTRO */}
      <div className="inv-prateleira-bloco">
        <div className="inv-prateleira-titulo">
          Seus itens ({itensPossuidos.length})
        </div>

        <div className="inv-lista-horizontal">
          {itensPossuidos.map((item) => {
            const estaEquipadoEste = ehCategoriaEmote
              ? emotesEquipados.includes(item.id)
              : item.id === idEquipadoNaCategoria;
            const estaSelecionadoEste = item.id === itemEmDestaque?.id;

            return (
              <button
                key={item.id}
                type="button"
                className={`inv-card-item ${estaSelecionadoEste ? 'selecionado' : ''} ${estaEquipadoEste ? 'equipado' : ''}`}
                onClick={() => setItemSelecionadoId(item.id)}
              >
                {estaEquipadoEste && (
                  <span className="inv-badge-ativo" title="Equipado">
                    <Check size={12} weight="bold" />
                  </span>
                )}
                {item.exclusivoVip && (
                  <span className="inv-badge-vip" title="Item VIP">
                    <Crown size={12} weight="fill" />
                  </span>
                )}

                <div className="inv-card-previa">
                  {renderMiniPrevia(item)}
                </div>

                <span className="inv-card-nome">{item.nome}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}