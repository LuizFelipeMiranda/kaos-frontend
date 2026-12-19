import { motion } from 'framer-motion';
import {
  PaintBrushIcon,
  ProhibitIcon,
  ArrowsLeftRightIcon,
  EyeIcon,
  ScalesIcon,
  HourglassIcon,
  HashIcon
} from '@phosphor-icons/react';

const PALETAS_FRENTE = {
  frente_padrao: {
    classeCss: 'tema-frente-padrao',
    explosaoFill: '#ffffff',
    explosaoStroke: '#000000',
    explosaoSombra: '#000000',
    cantoCor: '#ffffff',
    cores: {
      vermelho: { fundo: '#e63946', pontos: '#b71c2b', simbolo: '#e63946' },
      azul: { fundo: '#1e88e5', pontos: '#125ea3', simbolo: '#1e88e5' },
      verde: { fundo: '#2ecc71', pontos: '#1d9750', simbolo: '#27ae60' },
      amarelo: { fundo: '#f7ca18', pontos: '#cca100', simbolo: '#f7ca18' },
      preto: { fundo: '#22262e', pontos: '#111419', simbolo: '#9b59b6' }
    }
  },

  frente_minimalista: {
    classeCss: 'tema-frente-minimalista',
    semExplosao: true,
    semHalftone: true,
    cantoCor: '#ffffff',
    cores: {
      vermelho: { fundo: '#e63946', pontos: 'transparent', simbolo: '#ffffff' },
      azul: { fundo: '#1e88e5', pontos: 'transparent', simbolo: '#ffffff' },
      verde: { fundo: '#2ecc71', pontos: 'transparent', simbolo: '#ffffff' },
      amarelo: { fundo: '#f7ca18', pontos: 'transparent', simbolo: '#1f2937', cantoCor: '#1f2937' },
      preto: { fundo: '#1f2937', pontos: 'transparent', simbolo: '#ffffff' }
    }
  },

  frente_noite: {
    classeCss: 'tema-frente-noite',
    explosaoFill: '#151821',
    explosaoSombra: '#000000',
    cantoCor: '#f1f5f9',
    cores: {
      vermelho: { fundo: '#8c1d28', pontos: '#590d16', simbolo: '#ff5c6a', explosaoStroke: '#ff4d5a' },
      azul: { fundo: '#124880', pontos: '#0a2b4f', simbolo: '#4db2ff', explosaoStroke: '#38a3ff' },
      verde: { fundo: '#146338', pontos: '#0b3d22', simbolo: '#3ee685', explosaoStroke: '#2ecc71' },
      amarelo: { fundo: '#8f6d00', pontos: '#5c4600', simbolo: '#ffe066', explosaoStroke: '#ffd43b' },
      preto: { fundo: '#1b1026', pontos: '#0d0714', simbolo: '#d896ff', explosaoStroke: '#c77dff' }
    }
  },

  frente_neon: {
    classeCss: 'tema-frente-neon',
    explosaoFill: '#090b12',
    explosaoSombra: '#000000',
    cores: {
      vermelho: { fundo: '#2b0816', pontos: '#ff1e56', simbolo: '#ff2a6d', explosaoStroke: '#ff2a6d', cantoCor: '#ff85a8' },
      azul: { fundo: '#061f33', pontos: '#00e5ff', simbolo: '#00f0ff', explosaoStroke: '#00f0ff', cantoCor: '#80f7ff' },
      verde: { fundo: '#06291a', pontos: '#00ff88', simbolo: '#05ffa1', explosaoStroke: '#05ffa1', cantoCor: '#8cffd1' },
      amarelo: { fundo: '#2e2404', pontos: '#ffe600', simbolo: '#fff01f', explosaoStroke: '#fff01f', cantoCor: '#fff799' },
      preto: { fundo: '#19092e', pontos: '#d500f9', simbolo: '#e040fb', explosaoStroke: '#e040fb', cantoCor: '#f39cff' }
    }
  },

  frente_ouro: {
    classeCss: 'tema-frente-ouro',
    explosaoFill: '#fff9db',
    explosaoStroke: '#9a6f00',
    explosaoSombra: '#000000',
    cantoCor: '#fff9db',
    cores: {
      vermelho: { fundo: '#b81d2c', pontos: '#f1c40f', simbolo: '#c02434' },
      azul: { fundo: '#155fa0', pontos: '#f1c40f', simbolo: '#1565c0' },
      verde: { fundo: '#1a7a42', pontos: '#f1c40f', simbolo: '#1e874b' },
      amarelo: { fundo: '#cca000', pontos: '#fff3b0', simbolo: '#b8860b' },
      preto: { fundo: '#1c1c1c', pontos: '#f1c40f', simbolo: '#d4a000' }
    }
  },

  frente_vip_imperial: {
    classeCss: 'tema-frente-vip',
    explosaoFill: '#16141a',
    explosaoStroke: '#f1c40f',
    explosaoSombra: '#000000',
    cantoCor: '#ffeaa7',
    temCoroa: true,
    cores: {
      vermelho: { fundo: '#9e192d', pontos: '#f1c40f', simbolo: '#ff6b7a' },
      azul: { fundo: '#123c7d', pontos: '#f1c40f', simbolo: '#5dade2' },
      verde: { fundo: '#115e3b', pontos: '#f1c40f', simbolo: '#58d68d' },
      amarelo: { fundo: '#b58100', pontos: '#fff3b0', simbolo: '#ffd700' },
      preto: { fundo: '#1c1427', pontos: '#f1c40f', simbolo: '#f1c40f' }
    }
  }
};

const TEMAS_VERSO = {
  verso_padrao: {
    classeCss: 'tema-verso-padrao',
    fundo: '#bdc3c7',
    pontos: '#95a5a6',
    corK: '#7f8c8d',
    temCoroa: false
  },
  verso_carbono: {
    classeCss: 'tema-verso-carbono',
    fundo: '#1c2028',
    pontos: '#0f1217',
    corK: '#ff4757',
    temCoroa: false
  },
  verso_galaxia: {
    classeCss: 'tema-verso-galaxia',
    fundo: '#1b1145',
    pontos: '#7c4dff',
    corK: '#00e5ff',
    temCoroa: false
  },
  verso_realeza: {
    classeCss: 'tema-verso-realeza',
    fundo: '#6b0f1a',
    pontos: '#d4a000',
    corK: '#f7ca18',
    temCoroa: true
  },
  verso_vip_imperial: {
    classeCss: 'tema-verso-vip',
    fundo: '#141218',
    pontos: '#f1c40f',
    corK: '#ffd700',
    temCoroa: true
  }
};

function CoroaMiniSvg({ cor = '#f1c40f', size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={cor}
      stroke="#000"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18z" />
    </svg>
  );
}

function renderSimbolo(valor, ehCanto = false) {
  const peso = ehCanto ? 'bold' : 'fill';
  switch (valor) {
    case 'coringa':
      return <PaintBrushIcon size="1em" weight={peso} />;
    case 'bloqueio':
      return <ProhibitIcon size="1em" weight="bold" />;
    case 'inverter':
      return <ArrowsLeftRightIcon size="1em" weight="bold" />;
    case 'espiar':
      return <EyeIcon size="1em" weight="bold" />;
    case 'igualar':
      return <ScalesIcon size="1em" weight="bold" />;
    case 'reinicio':
      return <HourglassIcon size="1em" weight="bold" />;
    case 'escolher_numero':
      return <HashIcon size="1em" weight="bold" />;
    default:
      return valor;
  }
}

export function Carta({
  carta,
  tema = 'frente_padrao',
  onClick,
  selecionada = false,
  desabilitada = false,
  tamanho = 'mao', // 'mao' | 'mesa' | 'mini'
  className = '',
  style = {},
  initial,
  animate,
  exit,
  transition,
  whileHover,
  whileTap,
  layout = false
}) {
  const corChave = carta?.cor || 'preto';
  const temaConfig = PALETAS_FRENTE[tema] || PALETAS_FRENTE.frente_padrao;
  const paleta = temaConfig.cores[corChave] || temaConfig.cores.preto;
  const corExplosaoFill = paleta.explosaoFill || temaConfig.explosaoFill || '#ffffff';
  const corExplosaoStroke = paleta.explosaoStroke || temaConfig.explosaoStroke || '#000000';
  const corExplosaoSombra = temaConfig.explosaoSombra || '#000000';
  const corCanto = paleta.cantoCor || temaConfig.cantoCor || '#ffffff';

  const valorTexto = carta?.valor?.toString() || '';
  const ehTextoLongo = valorTexto.length >= 2 && !isNaN(valorTexto.replace('+', ''));
  const precisaSublinhado = valorTexto === '6' || valorTexto === '9';

  const classes = [
    'carta-kaos',
    `carta-kaos-${tamanho}`,
    temaConfig.classeCss,
    selecionada ? 'selecionada' : '',
    desabilitada ? 'desabilitada' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.div
      layout={layout}
      initial={initial}
      animate={animate}
      exit={exit}
      transition={transition || { type: 'spring', stiffness: 360, damping: 24 }}
      whileHover={!desabilitada && tamanho === 'mao' ? (whileHover || { y: selecionada ? -22 : -14, scale: selecionada ? 1.08 : 1.05 }) : undefined}
      whileTap={!desabilitada && tamanho === 'mao' ? (whileTap || { scale: 0.96 }) : undefined}
      onClick={onClick}
      className={classes}
      style={style}
    >
      <div
        className="carta-kaos-miolo"
        style={{
          backgroundColor: paleta.fundo,
          '--cor-halftone': paleta.pontos
        }}
      >
        {/* Textura de pontinhos (Halftone) no mesmo tom da carta */}
        {!temaConfig.semHalftone && <div className="carta-kaos-halftone" />}

        {/* Coroa sutil exclusiva do tema VIP Imperial */}
        {temaConfig.temCoroa && (
          <div className="carta-kaos-coroa-topo">
            <CoroaMiniSvg size={tamanho === 'mini' ? 11 : 14} />
          </div>
        )}

        {/* Canto Superior Esquerdo */}
        <div className="carta-kaos-canto topo-esquerdo" style={{ color: corCanto }}>
          {renderSimbolo(valorTexto, true)}
        </div>

        {/* Explosão Pop Art Padronizada */}
        {!temaConfig.semExplosao && (
          <svg
            className="carta-kaos-explosao"
            viewBox="0 0 100 140"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon
              points="50,22 58,43 76,27 71,49 92,50 78,68 92,82 72,86 71,99 58,96 50,118 42,97 24,113 29,91 8,90 22,72 8,58 28,54 29,41 42,44"
              fill={corExplosaoSombra}
              transform="translate(3, 4)"
            />
            <polygon
              points="50,22 58,43 76,27 71,49 92,50 78,68 92,82 72,86 71,99 58,96 50,118 42,97 24,113 29,91 8,90 22,72 8,58 28,54 29,41 42,44"
              fill={corExplosaoFill}
              stroke={corExplosaoStroke}
              strokeWidth="3.8"
              strokeLinejoin="miter"
            />
          </svg>
        )}

        {/* Símbolo ou Número Central */}
        <div
          className={`carta-kaos-centro ${ehTextoLongo ? 'texto-duplo' : ''}`}
          style={{ color: paleta.simbolo }}
        >
          <span className={precisaSublinhado ? 'carta-sublinhado' : ''}>
            {renderSimbolo(valorTexto, false)}
          </span>
        </div>

        {/* Canto Inferior Direito (invertido) */}
        <div className="carta-kaos-canto baixo-direito" style={{ color: corCanto }}>
          {renderSimbolo(valorTexto, true)}
        </div>
      </div>
    </motion.div>
  );
}

export function CartaVerso({
  tema = 'verso_padrao',
  onClick,
  tamanho = 'mesa', // 'mesa' | 'mao' | 'mini'
  className = '',
  style = {},
  ativo = false
}) {
  const temaConfig = TEMAS_VERSO[tema] || TEMAS_VERSO.verso_padrao;

  return (
    <motion.div
      whileHover={ativo ? { scale: 1.06, rotate: -2 } : undefined}
      whileTap={ativo ? { scale: 0.94 } : undefined}
      onClick={onClick}
      className={`carta-kaos carta-kaos-${tamanho} carta-kaos-verso ${temaConfig.classeCss} ${className}`}
      style={{ cursor: ativo ? 'pointer' : 'default', ...style }}
    >
      <div
        className="carta-kaos-miolo"
        style={{
          backgroundColor: temaConfig.fundo,
          '--cor-halftone': temaConfig.pontos
        }}
      >
        <div className="carta-kaos-halftone" />

        <div className="carta-verso-conteudo">
          {temaConfig.temCoroa && (
            <CoroaMiniSvg cor="#ffd700" size={tamanho === 'mini' ? 14 : 20} />
          )}
          <div className="carta-kaos-centro" style={{ color: temaConfig.corK }}>
            <span>K</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Carta;