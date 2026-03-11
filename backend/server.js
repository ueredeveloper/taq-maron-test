const opentype = require('opentype.js');
const fs = require('fs');
const path = require('path');

const { createGlyphD } = require('./letters/d.js');
const { createGlyphT } = require('./letters/t.js');
const { createGlyphDT } = require('./letters/ligature-dt.js');
const { createGlyphTD } = require('./letters/ligature-td.js');

function createFont() {

    const commonOptions = {
        thickness: 50
    };

    const notdefGlyph = new opentype.Glyph({
        name: '.notdef',
        unicode: 0,
        advanceWidth: 600,
        path: new opentype.Path()
    });

    const dGlyph = createGlyphD(commonOptions);

    const radius = 500;

    const tGlyph = createGlyphT({
        thickness: 50,
        width: radius
    });

    const dtLigatureGlyph = createGlyphDT(dGlyph, commonOptions);
    const tdLigatureGlyph = createGlyphTD(tGlyph, dGlyph, commonOptions);

    const vowelGlyphs = ['a', 'e', 'i', 'o', 'u'].map(char => {
        return new opentype.Glyph({
            name: char,
            unicode: char.charCodeAt(0),
            advanceWidth: dGlyph.advanceWidth,
            path: new opentype.Path([...dGlyph.path.commands])
        });
    });

    const glyphs = [
        notdefGlyph,
        dGlyph,
        tGlyph,
        dtLigatureGlyph,
        tdLigatureGlyph,
        ...vowelGlyphs
    ];

    const font = new opentype.Font({
        familyName: 'MinhaFonte',
        styleName: 'Regular',
        unitsPerEm: 1000,
        // The ascender must be at least the maximum y-coordinate of any glyph.
        ascender: 1200,
        descender: -200,
        glyphs: glyphs
    });

    // --- LÓGICA DE LIGATURA (GSUB) ---
    // Esta seção define as regras para combinar glifos.

    // Obtém os IDs dos glifos a partir do array final
    const getGlyphId = (name) => glyphs.findIndex(g => g.name === name);
    const dGlyphId = getGlyphId('d');
    const tGlyphId = getGlyphId('t');
    const dtLigatureGlyphId = getGlyphId('d_t');
    const tdLigatureGlyphId = getGlyphId('t_d');
    const vowelGlyphIds = ['a', 'e', 'i', 'o', 'u'].map(c => getGlyphId(c));

    // --- LOOKUP 0: Ligaturas que "consomem" vogais depois de um 'd' ---
    // Regras: d+a -> d, d+e -> d, etc.
    const dVowelLigatures = vowelGlyphIds.map(vowelId => ({
        ligGlyph: dGlyphId, // O resultado da ligadura é o próprio glifo 'd'
        components: [vowelId]
    }));
    const dVowelLookup = {
        lookupType: 4,
        lookupFlag: 0,
        subtables: [{
            substFormat: 1,
            coverage: { format: 1, glyphs: [dGlyphId] },
            ligatureSets: [dVowelLigatures]
        }]
    };

    // --- LOOKUP 1: Ligaturas que "consomem" vogais depois de um 't' ---
    // Regras: t+a -> t, t+e -> t, etc.
    const tVowelLigatures = vowelGlyphIds.map(vowelId => ({
        ligGlyph: tGlyphId, // O resultado da ligadura é o próprio glifo 't'
        components: [vowelId]
    }));
    const tVowelLookup = {
        lookupType: 4,
        lookupFlag: 0,
        subtables: [{
            substFormat: 1,
            coverage: { format: 1, glyphs: [tGlyphId] },
            ligatureSets: [tVowelLigatures]
        }]
    };

    // --- LOOKUP 2: Ligaturas de conexão entre consoantes ---
    // Regras: d+t -> d_t e t+d -> t_d
    const dtRule = {
        ligGlyph: dtLigatureGlyphId,
        components: [tGlyphId]
    };
    const tdRule = {
        ligGlyph: tdLigatureGlyphId,
        components: [dGlyphId]
    };
    const consonantLookup = {
        lookupType: 4,
        lookupFlag: 0,
        subtables: [{
            substFormat: 1,
            coverage: { format: 1, glyphs: [dGlyphId, tGlyphId].sort((a, b) => a - b) },
            // A ordem dos conjuntos de regras deve corresponder à ordem dos glifos na cobertura
            ligatureSets: dGlyphId < tGlyphId ? [[dtRule], [tdRule]] : [[tdRule], [dtRule]]
        }]
    };

    font.tables.gsub = {
        version: 1.0,
        scripts: [{
            tag: 'DFLT',
            script: {
                defaultLangSys: {
                    reqFeatureIndex: 0xFFFF,
                    featureIndexes: [0] // Aponta para a feature 'liga'
                },
                langSysRecords: []
            }
        }],
        features: [{
            tag: 'liga', // Ativa as ligaturas comuns
            feature: {
                // A ordem é importante: primeiro consome as vogais, depois conecta as consoantes.
                lookupListIndexes: [0, 1, 2]
            }
        }],
        lookups: [dVowelLookup, tVowelLookup, consonantLookup] // Lista de todas as regras
    };

    const arrayBuffer = font.toArrayBuffer();

    return Buffer.from(arrayBuffer);
}

if (require.main === module) {

    const fontBuffer = createFont();

    const outputPath = path.join(__dirname, 'fonts', 'MinhaFonte.ttf');

    fs.writeFileSync(outputPath, fontBuffer);

    console.log('Fonte criada em:', outputPath);
}

module.exports = { createFont };