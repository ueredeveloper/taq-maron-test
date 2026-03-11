const opentype = require('opentype.js');
const { createGlyphT } = require('./t.js');
const { createGlyphD } = require('./d.js');

/**
 * Cria o glifo de ligatura 't_d', que combina a barra 't' com a meia-lua 'd'.
 * O 'd' começa onde o 't' termina.
 * @param {opentype.Glyph} tGlyph The base 't' glyph.
 * @param {opentype.Glyph} dGlyph The base 'd' glyph.
 * @param {object} options - Opções para o glifo.
 */
function createGlyphTD(tGlyph, dGlyph, options) {
    const radius = 500; // Consistente com server.js

    // 1. Começa com o caminho do 't'
    const path = new opentype.Path([...tGlyph.path.commands]);

    // 2. Define os pontos de conexão
    // O 't' termina em seu canto superior direito. De t.js: (x + width, y) = (0 + 500, 900)
    const t_endX = radius;
    const t_endY = 900;

    // O 'd' começa em seu canto superior esquerdo. De d.js: (x1, y1) = (20, 1200)
    const d_startX = 20;
    const d_startY = 1200;

    // 3. Calcula a translação necessária para o glifo 'd'
    const dx = t_endX - d_startX;
    const dy = t_endY - d_startY;

    // 4. Adiciona os comandos do caminho do 'd' transladado ao caminho principal
    for (const cmd of dGlyph.path.commands) {
        const newCmd = { ...cmd }; // Cria uma cópia do comando
        if (newCmd.x !== undefined) newCmd.x += dx;
        if (newCmd.y !== undefined) newCmd.y += dy;
        if (newCmd.x1 !== undefined) newCmd.x1 += dx;
        if (newCmd.y1 !== undefined) newCmd.y1 += dy;
        if (newCmd.x2 !== undefined) newCmd.x2 += dx;
        if (newCmd.y2 !== undefined) newCmd.y2 += dy;
        path.commands.push(newCmd);
    }

    return new opentype.Glyph({
        name: 't_d',
        unicode: undefined,
        advanceWidth: tGlyph.advanceWidth + dGlyph.advanceWidth - 150, // Largura combinada com sobreposição
        path: path
    });
}

module.exports = { createGlyphTD };