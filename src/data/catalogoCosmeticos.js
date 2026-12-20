export const VIP_CONFIG = {
  titulo: 'Passe VIP KAOS',
  duracaoDias: 30,
  bonusFichas: 1500,
  multiplicadorXp: 1.5,
  precoExibicao: 'R$ 9,90 / mês',
  beneficios: [
    '+1.500 Fichas imediatas ao ativar',
    'Skin exclusiva de Cartas (Frente + Verso VIP Imperial)',
    'Moldura Dourada e Insígnia VIP no nome e ranking',
    '+50% de XP bônus em todas as partidas',
    'Missões extras VIP (+100 fichas/dia e +500/semana)'
  ]
};

export const RARIDADES = {
  comum: { label: 'Comum', cor: '#95a5a6', texto: '#fff' },
  raro: { label: 'Raro', cor: '#3498db', texto: '#fff' },
  epico: { label: 'Épico', cor: '#9b59b6', texto: '#fff' },
  lendario: { label: 'Lendário', cor: '#f1c40f', texto: '#000' },
  vip: { label: 'Exclusivo VIP', cor: '#e67e22', texto: '#fff' }
};

export const CATEGORIAS_COSMETICOS = [
  { id: 'frente', label: 'Frente das Cartas' },
  { id: 'verso', label: 'Verso das Cartas' },
  { id: 'moldura', label: 'Molduras' },
  { id: 'avatar', label: 'Avatares' },
  { id: 'emote', label: 'Emojis' }
];

export const EMOTES_PADRAO = [
  'emote_coracao_vermelho',
  'emote_coracao_amarelo',
  'emote_coracao_azul',
  'emote_coracao_verde',
  'emote_like',
  'emote_dislike'
];

export const EQUIPADO_PADRAO = {
  frente: 'frente_padrao',
  verso: 'verso_padrao',
  moldura: 'moldura_padrao',
  avatar: 'avatar_padrao',
  emotes: [...EMOTES_PADRAO]
};

export const CATALOGO_COSMETICOS = [
  // ================= FRENTE DAS CARTAS (1.000 - 7.000) =================
  {
    id: 'frente_padrao',
    categoria: 'frente',
    nome: 'Pop Art Clássico',
    raridade: 'comum',
    preco: 0,
    padrao: true,
    classeCss: 'tema-frente-padrao'
  },
  {
    id: 'frente_minimalista',
    categoria: 'frente',
    nome: 'Minimalista',
    raridade: 'comum',
    preco: 1000,
    classeCss: 'tema-frente-minimalista'
  },
  {
    id: 'frente_noite',
    categoria: 'frente',
    nome: 'Noite Kaótica',
    raridade: 'raro',
    preco: 3000,
    classeCss: 'tema-frente-noite'
  },
  {
    id: 'frente_neon',
    categoria: 'frente',
    nome: 'Cyberpunk Neon',
    raridade: 'epico',
    preco: 5000,
    classeCss: 'tema-frente-neon'
  },
  {
    id: 'frente_ouro',
    categoria: 'frente',
    nome: 'Edição Ouro',
    raridade: 'lendario',
    preco: 7000,
    classeCss: 'tema-frente-ouro'
  },
  {
    id: 'frente_vip_imperial',
    categoria: 'frente',
    nome: 'VIP Imperial',
    raridade: 'vip',
    preco: 0,
    exclusivoVip: true,
    classeCss: 'tema-frente-vip'
  },

  // ================= VERSO DAS CARTAS (3.000 - 5.000) =================
  {
    id: 'verso_padrao',
    categoria: 'verso',
    nome: 'Clássico KAOS',
    raridade: 'comum',
    preco: 0,
    padrao: true,
    classeCss: 'tema-verso-padrao'
  },
  {
    id: 'verso_carbono',
    categoria: 'verso',
    nome: 'Carbono Dark',
    raridade: 'raro',
    preco: 3000,
    classeCss: 'tema-verso-carbono'
  },
  {
    id: 'verso_galaxia',
    categoria: 'verso',
    nome: 'Galáxia Cósmica',
    raridade: 'epico',
    preco: 4000,
    classeCss: 'tema-verso-galaxia'
  },
  {
    id: 'verso_realeza',
    categoria: 'verso',
    nome: 'Realeza Dourada',
    raridade: 'lendario',
    preco: 5000,
    classeCss: 'tema-verso-realeza'
  },
  {
    id: 'verso_vip_imperial',
    categoria: 'verso',
    nome: 'VIP Imperial',
    raridade: 'vip',
    preco: 0,
    exclusivoVip: true,
    classeCss: 'tema-verso-vip'
  },

  // ================= MOLDURAS DE AVATAR (2.000 - 5.000) =================
  {
    id: 'moldura_padrao',
    categoria: 'moldura',
    nome: 'Clássica Preta',
    raridade: 'comum',
    preco: 0,
    padrao: true,
    classeCss: 'moldura-padrao'
  },
  {
    id: 'moldura_neon',
    categoria: 'moldura',
    nome: 'Neon Ciano',
    raridade: 'raro',
    preco: 2000,
    classeCss: 'moldura-neon'
  },
  {
    id: 'moldura_chamas',
    categoria: 'moldura',
    nome: 'Chamas do Kaos',
    raridade: 'epico',
    preco: 3500,
    classeCss: 'moldura-chamas'
  },
  {
    id: 'moldura_ouro',
    categoria: 'moldura',
    nome: 'Ouro Real',
    raridade: 'lendario',
    preco: 5000,
    classeCss: 'moldura-ouro'
  },
  {
    id: 'moldura_vip',
    categoria: 'moldura',
    nome: 'Coroa VIP',
    raridade: 'vip',
    preco: 0,
    exclusivoVip: true,
    classeCss: 'moldura-vip'
  },

  // ================= ESTILOS DE AVATAR (1.000 - 5.000) =================
  {
    id: 'avatar_padrao',
    categoria: 'avatar',
    nome: 'Aventureiro',
    raridade: 'comum',
    preco: 0,
    padrao: true,
    dicebearStyle: 'adventurer-neutral'
  },
  {
    id: 'avatar_big_ears',
    categoria: 'avatar',
    nome: 'Big Ears',
    raridade: 'comum',
    preco: 1000,
    dicebearStyle: 'big-ears-neutral'
  },
  {
    id: 'avatar_bottts',
    categoria: 'avatar',
    nome: 'Robôs',
    raridade: 'raro',
    preco: 1500,
    dicebearStyle: 'bottts-neutral'
  },
  {
    id: 'avatar_pixel',
    categoria: 'avatar',
    nome: 'Pixel Art',
    raridade: 'epico',
    preco: 3000,
    dicebearStyle: 'pixel-art-neutral'
  },
  {
    id: 'avatar_lorelei',
    categoria: 'avatar',
    nome: 'Ilustrado',
    raridade: 'lendario',
    preco: 5000,
    dicebearStyle: 'lorelei-neutral'
  },

  // ================= EMOJIS / STICKERS POP ART (800 - 1.800) =================
  { id: 'emote_coracao_vermelho', categoria: 'emote', nome: 'Coração Vermelho', raridade: 'comum', preco: 0, padrao: true },
  { id: 'emote_coracao_amarelo', categoria: 'emote', nome: 'Coração Amarelo', raridade: 'comum', preco: 0, padrao: true },
  { id: 'emote_coracao_azul', categoria: 'emote', nome: 'Coração Azul', raridade: 'comum', preco: 0, padrao: true },
  { id: 'emote_coracao_verde', categoria: 'emote', nome: 'Coração Verde', raridade: 'comum', preco: 0, padrao: true },
  { id: 'emote_like', categoria: 'emote', nome: 'Polegar pra Cima', raridade: 'comum', preco: 0, padrao: true },
  { id: 'emote_dislike', categoria: 'emote', nome: 'Polegar pra Baixo', raridade: 'comum', preco: 0, padrao: true },
  { id: 'emote_sono', categoria: 'emote', nome: 'Sono', raridade: 'comum', preco: 800 },
  { id: 'emote_coco', categoria: 'emote', nome: 'Cocôzinho', raridade: 'comum', preco: 1000 },
  { id: 'emote_bravo', categoria: 'emote', nome: 'Bravo', raridade: 'raro', preco: 1000 },
  { id: 'emote_oculos', categoria: 'emote', nome: 'Estiloso', raridade: 'raro', preco: 1200 },
  { id: 'emote_dedo_meio', categoria: 'emote', nome: 'Dedo do Meio', raridade: 'raro', preco: 1200 },
  { id: 'emote_desesperado', categoria: 'emote', nome: 'Desesperado', raridade: 'epico', preco: 1500 },
  { id: 'emote_arregalar_olhos', categoria: 'emote', nome: 'Entediado', raridade: 'epico', preco: 1800 },
  { id: 'emote_risos', categoria: 'emote', nome: 'Risos', raridade: 'raro', preco: 1200 },
  { id: 'emote_67', categoria: 'emote', nome: '67', raridade: 'raro', preco: 1200 }
];

export function normalizarEmotesEquipados(emotesSalvos) {
  return EMOTES_PADRAO.map((padraoId, idx) => {
    const id = Array.isArray(emotesSalvos) ? emotesSalvos[idx] : null;
    if (!id) return padraoId;
    const item = obterItemCosmetico(id);
    return item && item.categoria === 'emote' ? item.id : padraoId;
  });
}

export function obterItemCosmetico(itemId) {
  return CATALOGO_COSMETICOS.find((i) => i.id === itemId) || null;
}

export function usuarioEhVip(perfil) {
  if (!perfil?.vipAte) return false;
  return Number(perfil.vipAte) > Date.now();
}

export function jogadorPossuiItem(perfil, item) {
  if (!item) return false;
  if (item.padrao) return true;
  if (item.exclusivoVip) return usuarioEhVip(perfil);
  const inv = Array.isArray(perfil?.inventario) ? perfil.inventario : [];
  return inv.includes(item.id);
}

export function gerarUrlAvatar(seed, avatarItemId = 'avatar_padrao') {
  const item = obterItemCosmetico(avatarItemId);
  const estilo = item?.dicebearStyle || 'adventurer-neutral';
  return `https://api.dicebear.com/10.x/${estilo}/svg?seed=${seed}`;
}