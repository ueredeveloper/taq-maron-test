const opentype = require('opentype.js');

function createGlyphDT(dGlyph, options) {

    const { thickness } = options;

    const path = new opentype.Path([...dGlyph.path.commands]);

    const x1 = 20;

    const y1 = 1200;

    const y2 = 200;

    const radius = (y1 - y2) / 2;

    const t_startX = x1;

    // Conecta o início do 't' no ponto final inferior do 'd' (x1, y2),
    // como solicitado para a escrita manual.
    const t_startY = y2;

    const t_width = radius;

    path.moveTo(t_startX, t_startY);

    path.lineTo(t_startX + t_width, t_startY);

    path.lineTo(t_startX + t_width, t_startY - thickness);

    path.lineTo(t_startX, t_startY - thickness);

    path.closePath();

    return new opentype.Glyph({
        name: 'd_t',
        unicode: undefined,
        advanceWidth: dGlyph.advanceWidth,
        path: path
    });
}

module.exports = { createGlyphDT };