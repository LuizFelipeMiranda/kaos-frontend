export function EmoteSticker({ id, size = 56, animar = true, className = '', style = {} }) {
  const animClasse = animar ? `emote-svg-anim emote-anim-${id}` : '';

  const renderDesenho = () => {
    switch (id) {
      case 'emote_coracao_vermelho':
        return <CoracaoPop cor="#e63946" sombra="#b71c2b" brilho="#ff9aa2" />;
      case 'emote_coracao_amarelo':
        return <CoracaoPop cor="#f7ca18" sombra="#cca100" brilho="#fff3b0" />;
      case 'emote_coracao_azul':
        return <CoracaoPop cor="#1e88e5" sombra="#125ea3" brilho="#90caf9" />;
      case 'emote_coracao_verde':
        return <CoracaoPop cor="#2ecc71" sombra="#1d9750" brilho="#a8f5c7" />;

      case 'emote_like':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Polegar pra cima">
            <g stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              {/* Linhas de impacto Pop Art */}
              <line x1="42" y1="7" x2="42" y2="14" stroke="#f7ca18" strokeWidth="4" />
              <line x1="57" y1="12" x2="52" y2="18" stroke="#f7ca18" strokeWidth="4" />
              <line x1="27" y1="12" x2="32" y2="18" stroke="#f7ca18" strokeWidth="4" />
              {/* Punho azul */}
              <rect x="11" y="37" width="15" height="29" rx="5" fill="#1e88e5" />
              <circle cx="18.5" cy="59" r="2.2" fill="#fff" stroke="none" />
              {/* Mão e polegar */}
              <path
                d="M26 39 L37 22 C39 17 45 17 46 22 C46.5 25 45 31 44 34 L60 34 C65 34 68 38 67 43 L64 59 C63 64 59 66 54 66 L26 66 Z"
                fill="#ffd93d"
              />
              {/* Divisórias dos dedos */}
              <path d="M52 43 L66 43 M52 51 L65 51 M52 58 L63 58" fill="none" strokeWidth="2.8" />
              {/* Brilho */}
              <path d="M32 39 L40 25" fill="none" stroke="#fff8c4" strokeWidth="3" />
            </g>
          </svg>
        );

      case 'emote_dislike':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Polegar pra baixo">
            <g transform="rotate(180 40 40)" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              <line x1="42" y1="7" x2="42" y2="14" stroke="#e63946" strokeWidth="4" />
              <line x1="57" y1="12" x2="52" y2="18" stroke="#e63946" strokeWidth="4" />
              <line x1="27" y1="12" x2="32" y2="18" stroke="#e63946" strokeWidth="4" />
              <rect x="11" y="37" width="15" height="29" rx="5" fill="#e63946" />
              <circle cx="18.5" cy="59" r="2.2" fill="#fff" stroke="none" />
              <path
                d="M26 39 L37 22 C39 17 45 17 46 22 C46.5 25 45 31 44 34 L60 34 C65 34 68 38 67 43 L64 59 C63 64 59 66 54 66 L26 66 Z"
                fill="#ffb74d"
              />
              <path d="M52 43 L66 43 M52 51 L65 51 M52 58 L63 58" fill="none" strokeWidth="2.8" />
              <path d="M32 39 L40 25" fill="none" stroke="#fff3cd" strokeWidth="3" />
            </g>
          </svg>
        );

      case 'emote_dedo_meio':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Dedo do meio">
            <g stroke="#000" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
              {/* Polegar recolhido na lateral esquerda (encostado na palma) */}
              <path
                d="M27 57 C21 54 19 46 21.5 39 C23 35 27.5 34 30.5 37 L33 49 Z"
                fill="#f5c518"
              />
              {/* Dedo médio (cilindro reto e simétrico, igual à referência) */}
              <rect x="36" y="7" width="10.5" height="36" rx="5.25" fill="#ffd93d" />
              {/* Dedo indicador dobrado (esquerda) */}
              <rect x="26" y="27" width="10" height="22" rx="5" fill="#ffd93d" />
              {/* Dedo anelar dobrado (direita) */}
              <rect x="46.5" y="28" width="10" height="22" rx="5" fill="#ffd93d" />
              {/* Dedo mindinho dobrado (extrema direita) */}
              <rect x="56" y="33" width="8.5" height="19" rx="4.25" fill="#ffd93d" />
              {/* Palma + punho liso (contorno único limpo sem linhas cortando as costas) */}
              <path
                d="M27.5 41 L36 41 L36 39 L46.5 39 L46.5 40 L56 40 L56 43 L64 43
                   C64.5 50 63 56 59 60 L58.5 70 C58.5 72.2 55 73 43.5 73 C32 73 28.5 72.2 28.5 70
                   L28.5 60 C26.5 56 26.5 48 27.5 41 Z"
                fill="#ffd93d"
                stroke="none"
              />
              {/* Contornos externos laterais e base do punho */}
              <path
                d="M26.2 44 C26.2 52 26.8 57 28.5 60 L28.5 70 C28.5 72.5 58.5 72.5 58.5 70 L58.5 60 C62.5 56 64.5 50 64.5 42"
                fill="none"
              />
              {/* Sombra suave da base do punho */}
              <path d="M30 68.5 C36 70.5 51 70.5 57 68.5" fill="none" stroke="#eab308" strokeWidth="3" />
              {/* Vincos curtos entre as juntas dos dedos */}
              <line x1="36" y1="36" x2="36" y2="43" strokeWidth="2.8" />
              <line x1="46.5" y1="36" x2="46.5" y2="43" strokeWidth="2.8" />
              <line x1="56" y1="38" x2="56" y2="45" strokeWidth="2.6" />
              {/* Sombra sutil do polegar encostado */}
              <path d="M26.5 39 C24.5 44 25 50 27.5 54" fill="none" stroke="#ca8a04" strokeWidth="2.2" />
              {/* Reflexo brilhante no dedo médio */}
              <line x1="39.5" y1="13" x2="39.5" y2="30" stroke="#fff8c4" strokeWidth="2.4" />
            </g>
          </svg>
        );

      case 'emote_bravo':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Bravo">
            <g stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              {/* Fumaça lateral */}
              <path className="emote-steam-esq" d="M13 38 C5 37 2 28 8 24 C8 19 15 18 18 23 C19 28 16 34 13 38 Z" fill="#f8fafc" strokeWidth="2.8" />
              <path className="emote-steam-dir" d="M67 38 C75 37 78 28 72 24 C72 19 65 18 62 23 C61 28 64 34 67 38 Z" fill="#f8fafc" strokeWidth="2.8" />
              {/* Rosto vermelho Pop Art */}
              <circle cx="40" cy="41" r="27" fill="#ff4757" />
              {/* Brilho */}
              <path d="M23 26 A 21 21 0 0 1 42 19" fill="none" stroke="#ff9aa2" strokeWidth="4" />
              {/* Veia de raiva */}
              <path d="M55 21 L52 26 L57 28" fill="none" stroke="#ffd93d" strokeWidth="2.6" />
              <path d="M60 23 L56 26 L58 31" fill="none" stroke="#ffd93d" strokeWidth="2.6" />
              {/* Olhos furiosos */}
              <circle cx="29" cy="39" r="5" fill="#fff" />
              <circle cx="51" cy="39" r="5" fill="#fff" />
              <circle cx="30" cy="40" r="2.2" fill="#000" stroke="none" />
              <circle cx="50" cy="40" r="2.2" fill="#000" stroke="none" />
              {/* Sobrancelhas em V */}
              <path d="M19 29 L35 36" strokeWidth="4.8" />
              <path d="M61 29 L45 36" strokeWidth="4.8" />
              {/* Boca cerrando os dentes */}
              <rect x="24" y="49" width="32" height="11" rx="4" fill="#fff" />
              <line x1="25" y1="54.5" x2="55" y2="54.5" strokeWidth="2.5" />
              <line x1="32" y1="49" x2="32" y2="60" strokeWidth="2.2" />
              <line x1="40" y1="49" x2="40" y2="60" strokeWidth="2.2" />
              <line x1="48" y1="49" x2="48" y2="60" strokeWidth="2.2" />
            </g>
          </svg>
        );

      case 'emote_desesperado':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Desesperado">
            <defs>
              <linearGradient id="kaos-grad-desesp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="48%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#fde047" />
              </linearGradient>
            </defs>
            <g stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              {/* Gotas de suor */}
              <path d="M13 18 C13 18 8 25 8 28 A5 5 0 0 0 18 28 C18 25 13 18 13 18 Z" fill="#00e5ff" strokeWidth="2.5" />
              <path d="M67 16 C67 16 62 23 62 26 A5 5 0 0 0 72 26 C72 23 67 16 67 16 Z" fill="#00e5ff" strokeWidth="2.5" />
              {/* Cabeça */}
              <ellipse cx="40" cy="40" rx="25" ry="27" fill="url(#kaos-grad-desesp)" />
              {/* Olhos em choque */}
              <ellipse cx="30" cy="34" rx="6.5" ry="8" fill="#fff" />
              <ellipse cx="50" cy="34" rx="6.5" ry="8" fill="#fff" />
              <circle cx="30" cy="35" r="2.6" fill="#000" stroke="none" />
              <circle cx="50" cy="35" r="2.6" fill="#000" stroke="none" />
              {/* Sobrancelhas arqueadas */}
              <path d="M21 25 Q29 19 35 24" fill="none" strokeWidth="3.2" />
              <path d="M59 25 Q51 19 45 24" fill="none" strokeWidth="3.2" />
              {/* Boca gritando */}
              <ellipse cx="40" cy="52" rx="9" ry="11" fill="#1e1b4b" />
              <ellipse cx="40" cy="58" rx="6" ry="3.5" fill="#ff5c6a" stroke="none" />
              {/* Mãos nas bochechas */}
              <path d="M11 47 C11 40 19 39 22 45 L24 61 C24 67 14 68 13 61 Z" fill="#ffd93d" />
              <path d="M69 47 C69 40 61 39 58 45 L56 61 C56 67 66 68 67 61 Z" fill="#ffd93d" />
            </g>
          </svg>
        );

      case 'emote_oculos':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Estiloso com óculos escuros">
            <g stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              <circle cx="40" cy="40" r="28" fill="#f7ca18" />
              <path d="M22 23 A 22 22 0 0 1 46 17" fill="none" stroke="#fff8c4" strokeWidth="4" />
              {/* Estrela Pop Art */}
              <polygon points="68,14 70,20 76,22 70,24 68,30 66,24 60,22 66,20" fill="#fff" stroke="#000" strokeWidth="2.2" />
              {/* Armação dos óculos */}
              <path d="M11 30 L69 30" strokeWidth="4.5" />
              <path d="M14 30 L37.5 30 L35.5 45 C34.5 49 20.5 49.5 17 44.5 Z" fill="#111827" />
              <path d="M42.5 30 L66 30 L63 44.5 C59.5 49.5 45.5 49 44.5 45 Z" fill="#111827" />
              {/* "K" estilizado em cada lente */}
              <text
                x="26"
                y="43.5"
                textAnchor="middle"
                fontFamily="Fredoka, sans-serif"
                fontWeight="900"
                fontSize="14"
                fill="#f7ca18"
                stroke="none"
              >
                K
              </text>
              <text
                x="54"
                y="43.5"
                textAnchor="middle"
                fontFamily="Fredoka, sans-serif"
                fontWeight="900"
                fontSize="14"
                fill="#f7ca18"
                stroke="none"
              >
                K
              </text>
              {/* Sorriso limpo e confiante */}
              <path d="M28 54 Q40 62 52 54" fill="none" stroke="#000" strokeWidth="3.8" />
              <path d="M27 52.5 Q27.5 55.5 29 56" fill="none" stroke="#000" strokeWidth="2.8" />
              <path d="M53 52.5 Q52.5 55.5 51 56" fill="none" stroke="#000" strokeWidth="2.8" />
            </g>
          </svg>
        );

      case 'emote_coco':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Cocôzinho">
            <g stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              {/* Cheirinho animado */}
              <path className="emote-stink" d="M26 20 Q22 14 26 8" fill="none" stroke="#84cc16" strokeWidth="3.2" />
              <path className="emote-stink" d="M54 20 Q58 14 54 8" fill="none" stroke="#84cc16" strokeWidth="3.2" />
              {/* Base */}
              <path d="M12 58 C12 49 24 46 40 46 C56 46 68 49 68 58 C68 66 56 69 40 69 C24 69 12 66 12 58 Z" fill="#8d5524" />
              {/* Meio */}
              <path d="M19 45 C19 36 28 33 40 33 C52 33 61 36 61 45 C61 51 52 53 40 53 C28 53 19 51 19 45 Z" fill="#a0612d" />
              {/* Topo espiral */}
              <path d="M26 33 C27 25 36 22 41 16 C42 22 52 25 53 33 C53 38 47 40 40 40 C33 40 26 38 26 33 Z" fill="#b06d35" />
              {/* Brilho */}
              <path d="M25 54 Q23 59 27 62" fill="none" stroke="#d49b6a" strokeWidth="3" />
              <path d="M29 40 Q32 37 36 37" fill="none" stroke="#d49b6a" strokeWidth="2.8" />
              {/* Olhos fofos */}
              <circle cx="31" cy="48" r="6" fill="#fff" strokeWidth="3" />
              <circle cx="49" cy="48" r="6" fill="#fff" strokeWidth="3" />
              <circle cx="32" cy="49" r="2.8" fill="#000" stroke="none" />
              <circle cx="48" cy="49" r="2.8" fill="#000" stroke="none" />
              <circle cx="33.5" cy="47.2" r="1.2" fill="#fff" stroke="none" />
              <circle cx="49.5" cy="47.2" r="1.2" fill="#fff" stroke="none" />
              {/* Sorrisinho */}
              <path d="M32 58 Q40 65 48 58 Z" fill="#fff" strokeWidth="2.6" />
            </g>
          </svg>
        );

      case 'emote_sono':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Sono">
            <g stroke="#000" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
              <circle cx="36" cy="44" r="25" fill="#fde047" />
              <path d="M20 30 A 19 19 0 0 1 39 23" fill="none" stroke="#fff8c4" strokeWidth="3.5" />
              {/* Bochechas */}
              <ellipse cx="22" cy="49" rx="4.5" ry="2.8" fill="#fb7185" opacity="0.65" stroke="none" />
              <ellipse cx="50" cy="49" rx="4.5" ry="2.8" fill="#fb7185" opacity="0.65" stroke="none" />
              {/* Olhos fechados */}
              <path d="M21 40 Q26 46 31 40" fill="none" strokeWidth="3.5" />
              <path d="M41 40 Q46 46 51 40" fill="none" strokeWidth="3.5" />
              {/* Bocejo / boca dormindo */}
              <ellipse cx="36" cy="54" rx="5.5" ry="6.5" fill="#7c2d12" />
              {/* Bolha de sono */}
              <circle className="emote-bolha-sono" cx="44" cy="48" r="5" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" opacity="0.9" />
              {/* Zzz Pop Art */}
              <text x="53" y="25" fontFamily="Fredoka, sans-serif" fontWeight="900" fontSize="16" fill="#38bdf8" stroke="#000" strokeWidth="2.8" paintOrder="stroke fill">Z</text>
              <text x="64" y="15" fontFamily="Fredoka, sans-serif" fontWeight="900" fontSize="12" fill="#818cf8" stroke="#000" strokeWidth="2.5" paintOrder="stroke fill">z</text>
            </g>
          </svg>
        );

      case 'emote_arregalar_olhos':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Entediado">
            <g stroke="#000" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
              {/* Rosto amarelo Pop Art (expressão entediada igual à referência) */}
              <circle cx="40" cy="43" r="22" fill="#ffd93d" />
              <path d="M25 29 A 18 18 0 0 1 45 24" fill="none" stroke="#fff8c4" strokeWidth="3" />
              {/* Sobrancelhas retas/cansadas */}
              <path d="M25 31 Q31 29.5 36 31.5" fill="none" strokeWidth="2.8" />
              <path d="M55 31 Q49 29.5 44 31.5" fill="none" strokeWidth="2.8" />
              {/* Olhos arregalados/abertos à força */}
              <ellipse cx="31" cy="41" rx="7.2" ry="6.2" fill="#fff" strokeWidth="2.4" />
              <ellipse cx="49" cy="41" rx="7.2" ry="6.2" fill="#fff" strokeWidth="2.4" />
              <circle cx="31.5" cy="40.5" r="3" fill="#000" stroke="none" />
              <circle cx="48.5" cy="40.5" r="3" fill="#000" stroke="none" />
              <circle cx="32.5" cy="39.3" r="1.1" fill="#fff" stroke="none" />
              <circle cx="49.5" cy="39.3" r="1.1" fill="#fff" stroke="none" />
              {/* Boca reta entediada */}
              <line x1="30" y1="56" x2="50" y2="56" stroke="#451a03" strokeWidth="3.2" />

              {/* Mão esquerda menor abrindo as pálpebras */}
              <g transform="translate(2, 2)">
                {/* Dois dedos levantados pra fora (anular e mindinho) */}
                <path d="M12 31 L16 17 C17.2 14.5 20.8 15.2 20.2 18.2 L17.5 31 Z" fill="#eab308" strokeWidth="2.4" />
                <path d="M15.5 31 L20.5 19 C21.8 16.5 25 17.5 24 20.5 L20.5 32 Z" fill="#ffd93d" strokeWidth="2.4" />
                {/* Palma e indicador puxando pálpebra superior + polegar puxando pálpebra inferior */}
                <path
                  d="M9 44 C7 38 9 32 14 29 C19 26 26 28 32 32 C34.5 33.5 33.5 37 30 36.5
                     C25 35.8 21 34.5 18 36.5 C15 38.5 15 43.5 18.5 46 C22 48.5 27 46 31 43.5
                     C34 41.8 36.5 45 33.5 48 C29 52.5 21 56 14 53 C10.5 51.5 9.5 48 9 44 Z"
                  fill="#ffd93d"
                  strokeWidth="2.5"
                />
              </g>

              {/* Mão direita espelhada menor abrindo as pálpebras */}
              <g transform="translate(78, 2) scale(-1, 1)">
                <path d="M12 31 L16 17 C17.2 14.5 20.8 15.2 20.2 18.2 L17.5 31 Z" fill="#eab308" strokeWidth="2.4" />
                <path d="M15.5 31 L20.5 19 C21.8 16.5 25 17.5 24 20.5 L20.5 32 Z" fill="#ffd93d" strokeWidth="2.4" />
                <path
                  d="M9 44 C7 38 9 32 14 29 C19 26 26 28 32 32 C34.5 33.5 33.5 37 30 36.5
                     C25 35.8 21 34.5 18 36.5 C15 38.5 15 43.5 18.5 46 C22 48.5 27 46 31 43.5
                     C34 41.8 36.5 45 33.5 48 C29 52.5 21 56 14 53 C10.5 51.5 9.5 48 9 44 Z"
                  fill="#ffd93d"
                  strokeWidth="2.5"
                />
              </g>
            </g>
          </svg>
        );

      case 'emote_risos':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Risos KKKK">
            <g stroke="#000" strokeLinejoin="round" strokeLinecap="round">
              {/* 4 versos de carta padrão em leque mais aberto para exibir KKKK */}
              <g transform="translate(15, 45) rotate(-18)">
                <g className="emote-k-card emote-k-1">
                  <CartaVersoPadraoMini x={0} y={0} />
                </g>
              </g>
              <g transform="translate(31, 40) rotate(-6)">
                <g className="emote-k-card emote-k-2">
                  <CartaVersoPadraoMini x={0} y={0} />
                </g>
              </g>
              <g transform="translate(48, 40) rotate(6)">
                <g className="emote-k-card emote-k-3">
                  <CartaVersoPadraoMini x={0} y={0} />
                </g>
              </g>
              <g transform="translate(64, 45) rotate(18)">
                <g className="emote-k-card emote-k-4">
                  <CartaVersoPadraoMini x={0} y={0} />
                </g>
              </g>
            </g>
          </svg>
        );

      case 'emote_67':
        return (
          <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="67">
            <g stroke="#000" strokeLinejoin="round" strokeLinecap="round">
              {/* Carta 6 (frente padrão vermelha) */}
              <g transform="translate(29, 43) rotate(-13)">
                <g className="emote-67-card emote-67-esq">
                  <CartaFrentePadraoMini
                    fundo="#e63946"
                    pontos="#b71c2b"
                    corNumero="#e63946"
                    valor="6"
                    sublinhado
                  />
                </g>
              </g>
              {/* Carta 7 (frente padrão azul) */}
              <g transform="translate(51, 41) rotate(12)">
                <g className="emote-67-card emote-67-dir">
                  <CartaFrentePadraoMini
                    fundo="#1e88e5"
                    pontos="#125ea3"
                    corNumero="#1e88e5"
                    valor="7"
                  />
                </g>
              </g>
            </g>
          </svg>
        );

      default:
        return (
          <span
            style={{
              fontFamily: '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
              fontSize: `${Math.round(size * 0.78)}px`,
              lineHeight: 1.15
            }}
          >
            {id}
          </span>
        );
    }
  };

  return (
    <span
      className={`emote-sticker ${animClasse} ${className}`.trim()}
      style={{ width: size, height: size, ...style }}
    >
      {renderDesenho()}
    </span>
  );
}

function CoracaoPop({ cor, sombra, brilho }) {
  return (
    <svg viewBox="0 0 80 80" width="100%" height="100%" aria-label="Coração">
      <g stroke="#000" strokeWidth="3.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Sombra deslocada Pop Art */}
        <path
          d="M40 67 C40 67 11 49 11 28 C11 18 19 11 28 11 C34 11 38 15 40 19 C42 15 46 11 52 11 C61 11 69 18 69 28 C69 49 40 67 40 67 Z"
          fill={sombra}
          transform="translate(2, 3)"
          stroke="none"
        />
        {/* Corpo do coração */}
        <path
          d="M40 67 C40 67 11 49 11 28 C11 18 19 11 28 11 C34 11 38 15 40 19 C42 15 46 11 52 11 C61 11 69 18 69 28 C69 49 40 67 40 67 Z"
          fill={cor}
        />
        {/* Reflexo branco/claro */}
        <path d="M21 27 C21 21 26 19 30 21" fill="none" stroke={brilho} strokeWidth="4.2" />
        <circle cx="23" cy="36" r="2.2" fill={brilho} stroke="none" />
      </g>
    </svg>
  );
}

function CartaVersoPadraoMini({ x = 0, y = 0 }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Moldura externa branca padrão do KAOS */}
      <rect x="-11.5" y="-17.5" width="23" height="35" rx="4" fill="#fdfbf7" stroke="#000" strokeWidth="2.2" />
      {/* Miolo cinza padrão */}
      <rect x="-9" y="-15" width="18" height="30" rx="2.5" fill="#bdc3c7" stroke="#000" strokeWidth="1.5" />
      {/* Pontinhos sutis (halftone do verso padrão) */}
      <circle cx="-4.8" cy="-10" r="0.95" fill="#95a5a6" stroke="none" opacity="0.65" />
      <circle cx="4.8" cy="-10" r="0.95" fill="#95a5a6" stroke="none" opacity="0.65" />
      <circle cx="-4.8" cy="10" r="0.95" fill="#95a5a6" stroke="none" opacity="0.65" />
      <circle cx="4.8" cy="10" r="0.95" fill="#95a5a6" stroke="none" opacity="0.65" />
      <circle cx="0" cy="-11" r="0.95" fill="#95a5a6" stroke="none" opacity="0.65" />
      <circle cx="0" cy="11" r="0.95" fill="#95a5a6" stroke="none" opacity="0.65" />
      {/* Letra K central */}
      <text
        x="0"
        y="6"
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontWeight="900"
        fontSize="16.5"
        fill="#7f8c8d"
        stroke="#000"
        strokeWidth="2.2"
        paintOrder="stroke fill"
      >
        K
      </text>
    </g>
  );
}

function CartaFrentePadraoMini({ fundo, pontos, corNumero, valor, sublinhado = false }) {
  return (
    <g>
      {/* Moldura externa branca padrão do KAOS */}
      <rect x="-17" y="-24" width="34" height="48" rx="5.5" fill="#fdfbf7" stroke="#000" strokeWidth="2.6" />
      {/* Miolo colorido */}
      <rect x="-13.5" y="-20.5" width="27" height="41" rx="3.5" fill={fundo} stroke="#000" strokeWidth="1.8" />
      {/* Halftone sutil */}
      <circle cx="-8" cy="-13" r="1" fill={pontos} stroke="none" opacity="0.55" />
      <circle cx="8" cy="-13" r="1" fill={pontos} stroke="none" opacity="0.55" />
      <circle cx="-8" cy="13" r="1" fill={pontos} stroke="none" opacity="0.55" />
      <circle cx="8" cy="13" r="1" fill={pontos} stroke="none" opacity="0.55" />
      {/* Explosão Pop Art branca no centro (frente padrão) */}
      <polygon
        points="0,-13 2.8,-6.5 9,-11.5 7,-4 13.5,-3 8.5,2.5 13,7 6.5,8.5 6,12 2.5,11 0,16 -2.5,11 -6,12 -6.5,8.5 -13,7 -8.5,2.5 -13.5,-3 -7,-4 -9,-11.5 -2.8,-6.5"
        fill="#000"
        stroke="none"
        transform="translate(1.2, 1.4)"
      />
      <polygon
        points="0,-13 2.8,-6.5 9,-11.5 7,-4 13.5,-3 8.5,2.5 13,7 6.5,8.5 6,12 2.5,11 0,16 -2.5,11 -6,12 -6.5,8.5 -13,7 -8.5,2.5 -13.5,-3 -7,-4 -9,-11.5 -2.8,-6.5"
        fill="#ffffff"
        stroke="#000"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      {/* Canto superior esquerdo */}
      <text
        x="-10"
        y="-12"
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontWeight="900"
        fontSize="8.5"
        fill="#ffffff"
        stroke="#000"
        strokeWidth="1.8"
        paintOrder="stroke fill"
      >
        {valor}
      </text>
      {/* Número central */}
      <text
        x="0"
        y="7.5"
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontWeight="900"
        fontSize="20"
        fill={corNumero}
        stroke="#000"
        strokeWidth="2.8"
        paintOrder="stroke fill"
      >
        {valor}
      </text>
      {sublinhado && (
        <line x1="-5" y1="10.2" x2="5" y2="10.2" stroke="#000" strokeWidth="2.2" />
      )}
      {/* Canto inferior direito (invertido) */}
      <g transform="rotate(180)">
        <text
          x="-10"
          y="-12"
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontWeight="900"
          fontSize="8.5"
          fill="#ffffff"
          stroke="#000"
          strokeWidth="1.8"
          paintOrder="stroke fill"
        >
          {valor}
        </text>
      </g>
    </g>
  );
}

export default EmoteSticker;
