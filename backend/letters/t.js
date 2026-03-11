const opentype = require('opentype.js');

function createGlyphT(options) {

    const { thickness, width } = options;

    const path = new opentype.Path();

    const x = 0;
    const y = 900;

    path.moveTo(x, y);

    path.lineTo(x + width, y);

    path.lineTo(x + width, y - thickness);

    path.lineTo(x, y - thickness);

    path.closePath();

    return new opentype.Glyph({
        name: 't',
        unicode: 't'.charCodeAt(0),
        advanceWidth: width + 40,
        path: path
    });
}

module.exports = { createGlyphT };