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

const PALETA_CARTAS = {
  vermelho: {
    fundo: '#e63946',
    pontos: '#b71c2b',
    simbolo: '#e63946'
  },
  azul: {
    fundo: '#1e88e5',
    pontos: '#125ea3',
    simbolo: '#1e88e5'
  },
  verde: {
    fundo: '#2ecc71',
    pontos: '#1d9750',
    simbolo: '#27ae60'
  },
  amarelo: {
    fundo: '#f7ca18',
    pontos: '#cca100',
    simbolo: '#f7ca18'
  },
  preto: {
    fundo: '#22262e',
    pontos: '#111419',
    simbolo: '#9b59b6'
  }
};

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
  const paleta = PALETA_CARTAS[corChave] || PALETA_CARTAS.preto;
  const valorTexto = carta?.valor?.toString() || '';
  const ehTextoLongo = valorTexto.length >= 2 && !isNaN(valorTexto.replace('+', ''));
  const precisaSublinhado = valorTexto === '6' || valorTexto === '9';

  const classes = [
    'carta-kaos',
    `carta-kaos-${tamanho}`,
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
        <div className="carta-kaos-halftone" />

        {/* Canto Superior Esquerdo */}
        <div className="carta-kaos-canto topo-esquerdo">
          {renderSimbolo(valorTexto, true)}
        </div>

        {/* Explosão Pop Art Padronizada (sem borda amarela) */}
        <svg
          className="carta-kaos-explosao"
          viewBox="0 0 100 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Sombra dura estilo HQ */}
          <polygon
            points="50,22 58,43 76,27 71,49 92,50 78,68 92,82 72,86 71,99 58,96 50,118 42,97 24,113 29,91 8,90 22,72 8,58 28,54 29,41 42,44"
            fill="#000000"
            transform="translate(3, 4)"
          />
          {/* Explosão branca limpa com contorno preto */}
          <polygon
            points="50,22 58,43 76,27 71,49 92,50 78,68 92,82 72,86 71,99 58,96 50,118 42,97 24,113 29,91 8,90 22,72 8,58 28,54 29,41 42,44"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.8"
            strokeLinejoin="miter"
          />
        </svg>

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
        <div className="carta-kaos-canto baixo-direito">
          {renderSimbolo(valorTexto, true)}
        </div>
      </div>
    </motion.div>
  );
}

export function CartaVerso({
  onClick,
  tamanho = 'mesa', // 'mesa' | 'oponente'
  className = '',
  style = {},
  ativo = false
}) {
  return (
    <motion.div
      whileHover={ativo ? { scale: 1.06, rotate: -2 } : undefined}
      whileTap={ativo ? { scale: 0.94 } : undefined}
      onClick={onClick}
      className={`carta-kaos carta-kaos-${tamanho} carta-kaos-verso ${className}`}
      style={{ cursor: ativo ? 'pointer' : 'default', ...style }}
    >
      <div
        className="carta-kaos-miolo"
        style={{
          backgroundColor: '#bdc3c7',
          '--cor-halftone': '#95a5a6'
        }}
      >
        <div className="carta-kaos-halftone" />
        <svg
          className="carta-kaos-explosao"
          viewBox="0 0 100 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            points="50,24 58,45 78,32 71,52 92,58 76,72 90,88 70,89 65,108 50,96 35,108 30,89 10,88 24,72 8,58 29,52 22,32 42,45"
            fill="#000000"
            transform="translate(3, 4)"
          />
          <polygon
            points="50,24 58,45 78,32 71,52 92,58 76,72 90,88 70,89 65,108 50,96 35,108 30,89 10,88 24,72 8,58 29,52 22,32 42,45"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="3.8"
            strokeLinejoin="miter"
          />
        </svg>
        <div className="carta-kaos-centro" style={{ color: '#9b59b6' }}>
          <span>K</span>
        </div>
      </div>
    </motion.div>
  );
}

export default Carta;