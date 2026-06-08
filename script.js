// ========== DONNÉES DU JEU ==========
// Images SVG illustratives représentant un élément iconique de chaque film/série

function generateScene(shapes, bgColor1, bgColor2) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
        <defs>
            <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${bgColor1}"/>
                <stop offset="100%" style="stop-color:${bgColor2}"/>
            </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#bg)"/>
        ${shapes}
    </svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// Scènes iconiques pour chaque film/série
const scenes = {
    // === DISNEY ===
    // Le Roi Lion : rocher du Pride Rock avec soleil couchant
    roiLion: generateScene(`
        <circle cx="300" cy="100" r="60" fill="#ff8c00" opacity="0.9"/>
        <rect x="200" y="250" width="200" height="150" fill="#8b4513" rx="5"/>
        <polygon points="250,250 350,250 300,180" fill="#a0522d"/>
        <ellipse cx="310" cy="230" rx="25" ry="15" fill="#2d1b00"/>
        <rect x="305" y="215" width="4" height="15" fill="#2d1b00"/>
        <circle cx="300" cy="100" r="45" fill="#ffd700" opacity="0.3"/>
    `, '#ff6b35', '#1a0a00'),

    // La Reine des Neiges : flocon de neige géant
    reineNeiges: generateScene(`
        <line x1="300" y1="100" x2="300" y2="300" stroke="white" stroke-width="6"/>
        <line x1="200" y1="200" x2="400" y2="200" stroke="white" stroke-width="6"/>
        <line x1="230" y1="130" x2="370" y2="270" stroke="white" stroke-width="6"/>
        <line x1="370" y1="130" x2="230" y2="270" stroke="white" stroke-width="6"/>
        <circle cx="300" cy="200" r="20" fill="white" opacity="0.8"/>
        <circle cx="300" cy="130" r="8" fill="white"/>
        <circle cx="300" cy="270" r="8" fill="white"/>
        <circle cx="230" cy="160" r="8" fill="white"/>
        <circle cx="370" cy="160" r="8" fill="white"/>
        <circle cx="230" cy="240" r="8" fill="white"/>
        <circle cx="370" cy="240" r="8" fill="white"/>
    `, '#1a237e', '#4fc3f7'),

    // Toy Story : botte de cowboy avec étoile de sheriff
    toyStory: generateScene(`
        <ellipse cx="300" cy="300" rx="80" ry="30" fill="#8b4513"/>
        <rect x="260" y="180" width="80" height="120" fill="#8b4513" rx="5"/>
        <rect x="250" y="170" width="100" height="20" fill="#a0522d"/>
        <polygon points="300,80 310,110 340,115 318,135 325,165 300,148 275,165 282,135 260,115 290,110" fill="#ffd700"/>
        <circle cx="300" cy="125" r="5" fill="#8b4513"/>
    `, '#87ceeb', '#fff8dc'),

    // Ratatouille : toque de chef avec cuillère
    ratatouille: generateScene(`
        <ellipse cx="300" cy="280" rx="60" ry="15" fill="#ddd"/>
        <rect x="260" y="200" width="80" height="80" fill="white"/>
        <ellipse cx="300" cy="200" rx="50" ry="40" fill="white"/>
        <ellipse cx="300" cy="170" rx="40" ry="30" fill="white"/>
        <rect x="260" y="150" width="80" height="10" fill="#ddd"/>
        <rect x="380" y="150" width="8" height="180" fill="#aaa" rx="4"/>
        <ellipse cx="384" cy="340" rx="20" ry="12" fill="#aaa"/>
    `, '#2c1654', '#4a1942'),

    // Aladdin : lampe magique
    aladdin: generateScene(`
        <ellipse cx="300" cy="300" rx="70" ry="25" fill="#b8860b"/>
        <path d="M 260 300 Q 260 250 280 230 L 320 230 Q 340 250 340 300" fill="#daa520"/>
        <rect x="275" y="220" width="50" height="15" fill="#b8860b" rx="5"/>
        <path d="M 295 220 Q 280 180 320 170" fill="none" stroke="#b8860b" stroke-width="4"/>
        <circle cx="320" cy="170" r="8" fill="#ffd700"/>
        <path d="M 320 160 Q 350 100 380 90" fill="none" stroke="#ffd700" stroke-width="3" opacity="0.6"/>
        <circle cx="350" cy="110" r="4" fill="#ffd700" opacity="0.5"/>
        <circle cx="370" cy="95" r="3" fill="#ffd700" opacity="0.4"/>
    `, '#1a0533', '#4a148c'),

    // Coco : guitare mexicaine colorée
    coco: generateScene(`
        <ellipse cx="300" cy="260" rx="60" ry="80" fill="#8b0000"/>
        <ellipse cx="300" cy="260" rx="20" ry="25" fill="#1a1a1a"/>
        <rect x="290" y="100" width="20" height="160" fill="#8b4513"/>
        <rect x="280" y="90" width="40" height="20" fill="#8b4513"/>
        <line x1="295" y1="110" x2="295" y2="300" stroke="#ffd700" stroke-width="1"/>
        <line x1="300" y1="110" x2="300" y2="300" stroke="#ffd700" stroke-width="1"/>
        <line x1="305" y1="110" x2="305" y2="300" stroke="#ffd700" stroke-width="1"/>
        <circle cx="250" cy="130" r="15" fill="#ff6d00" opacity="0.7"/>
        <circle cx="350" cy="150" r="12" fill="#aa00ff" opacity="0.7"/>
        <circle cx="240" cy="280" r="10" fill="#ffd600" opacity="0.7"/>
    `, '#1a0033', '#4a0072'),

    // Le Monde de Nemo : poisson clown
    nemo: generateScene(`
        <ellipse cx="300" cy="200" rx="80" ry="50" fill="#ff6600"/>
        <path d="M 370 200 L 410 170 L 410 230 Z" fill="#ff6600"/>
        <rect x="260" y="175" width="15" height="50" fill="white"/>
        <rect x="310" y="175" width="15" height="50" fill="white"/>
        <circle cx="340" cy="190" r="12" fill="white"/>
        <circle cx="342" cy="190" r="6" fill="black"/>
        <ellipse cx="250" cy="200" rx="20" ry="30" fill="#ff6600" opacity="0.8"/>
        <circle cx="200" cy="100" r="5" fill="white" opacity="0.5"/>
        <circle cx="400" cy="300" r="4" fill="white" opacity="0.4"/>
        <circle cx="150" cy="300" r="6" fill="white" opacity="0.3"/>
    `, '#003366', '#006994'),

    // Mulan : épée et fleur de cerisier
    mulan: generateScene(`
        <rect x="295" y="80" width="10" height="200" fill="#c0c0c0"/>
        <polygon points="295,80 305,80 300,60" fill="#c0c0c0"/>
        <rect x="280" y="270" width="40" height="15" fill="#8b4513"/>
        <rect x="290" y="285" width="20" height="40" fill="#654321"/>
        <circle cx="200" cy="120" r="15" fill="#ffb7c5"/>
        <circle cx="210" cy="110" r="12" fill="#ff69b4" opacity="0.7"/>
        <circle cx="180" cy="150" r="10" fill="#ffb7c5" opacity="0.6"/>
        <circle cx="420" cy="250" r="12" fill="#ffb7c5" opacity="0.5"/>
        <circle cx="400" cy="280" r="8" fill="#ff69b4" opacity="0.4"/>
    `, '#1a0000', '#4a0000'),

    // Monstres et Cie : porte de monstre avec œil
    monstres: generateScene(`
        <rect x="220" y="100" width="160" height="250" fill="#6a1b9a" rx="5"/>
        <rect x="230" y="110" width="140" height="230" fill="#4a148c"/>
        <circle cx="300" cy="220" r="50" fill="#76ff03"/>
        <circle cx="300" cy="220" r="25" fill="white"/>
        <circle cx="300" cy="220" r="12" fill="#1a1a1a"/>
        <circle cx="370" cy="230" r="8" fill="#daa520"/>
        <rect x="365" y="225" width="16" height="16" fill="none" stroke="#daa520" stroke-width="3"/>
    `, '#1b5e20', '#004d40'),

    // Zootopie : insigne de police avec carotte
    zootopie: generateScene(`
        <polygon points="300,100 330,160 390,170 345,215 360,275 300,245 240,275 255,215 210,170 270,160" fill="#1565c0" stroke="#ffd700" stroke-width="3"/>
        <circle cx="300" cy="190" r="25" fill="#1976d2"/>
        <text x="300" y="198" font-size="20" text-anchor="middle" fill="white" font-weight="bold">ZPD</text>
        <rect x="350" y="250" width="12" height="80" fill="#ff6600" rx="6"/>
        <polygon points="350,250 362,250 356,235" fill="#4caf50"/>
        <line x1="353" y1="260" x2="353" y2="320" stroke="#ff8c00" stroke-width="1"/>
    `, '#81c784', '#1b5e20'),

    // === FILMS ===
    // Matrix : pluie de code vert
    matrix: generateScene(`
        <text x="50" y="40" font-size="16" fill="#00ff00" opacity="0.9" font-family="monospace">01001</text>
        <text x="150" y="80" font-size="16" fill="#00ff00" opacity="0.7" font-family="monospace">11010</text>
        <text x="250" y="60" font-size="16" fill="#00ff00" opacity="0.8" font-family="monospace">00110</text>
        <text x="350" y="100" font-size="16" fill="#00ff00" opacity="0.6" font-family="monospace">10101</text>
        <text x="450" y="50" font-size="16" fill="#00ff00" opacity="0.9" font-family="monospace">01110</text>
        <text x="100" y="150" font-size="16" fill="#00ff00" opacity="0.5" font-family="monospace">11001</text>
        <text x="200" y="200" font-size="16" fill="#00ff00" opacity="0.8" font-family="monospace">01011</text>
        <text x="400" y="180" font-size="16" fill="#00ff00" opacity="0.7" font-family="monospace">10010</text>
        <text x="300" y="300" font-size="16" fill="#00ff00" opacity="0.6" font-family="monospace">11100</text>
        <text x="500" y="250" font-size="16" fill="#00ff00" opacity="0.9" font-family="monospace">01001</text>
        <text x="50" y="350" font-size="16" fill="#00ff00" opacity="0.4" font-family="monospace">10110</text>
        <ellipse cx="300" cy="200" rx="100" ry="60" fill="none" stroke="#00ff00" stroke-width="2" opacity="0.3"/>
    `, '#000000', '#001a00'),

    // Jurassic Park : empreinte de dinosaure
    jurassicPark: generateScene(`
        <ellipse cx="300" cy="200" rx="50" ry="70" fill="#5d4037"/>
        <ellipse cx="270" cy="120" rx="15" ry="25" fill="#5d4037" transform="rotate(-15, 270, 120)"/>
        <ellipse cx="310" cy="110" rx="15" ry="25" fill="#5d4037"/>
        <ellipse cx="345" cy="125" rx="15" ry="25" fill="#5d4037" transform="rotate(15, 345, 125)"/>
        <ellipse cx="300" cy="200" rx="35" ry="50" fill="#3e2723"/>
        <circle cx="200" cy="320" r="8" fill="#33691e" opacity="0.6"/>
        <circle cx="420" cy="100" r="6" fill="#33691e" opacity="0.5"/>
    `, '#33691e', '#1b5e20'),

    // Harry Potter : lunettes rondes et éclair
    harryPotter: generateScene(`
        <circle cx="260" cy="200" r="35" fill="none" stroke="white" stroke-width="5"/>
        <circle cx="350" cy="200" r="35" fill="none" stroke="white" stroke-width="5"/>
        <line x1="295" y1="200" x2="315" y2="200" stroke="white" stroke-width="5"/>
        <line x1="225" y1="200" x2="210" y2="190" stroke="white" stroke-width="4"/>
        <line x1="385" y1="200" x2="400" y2="190" stroke="white" stroke-width="4"/>
        <polygon points="300,60 310,90 325,85 310,120 320,115 300,150 285,115 295,120 280,85 295,90" fill="#ffd700"/>
    `, '#1a0533', '#2c0054'),

    // Interstellar : trou noir avec anneau lumineux
    interstellar: generateScene(`
        <circle cx="300" cy="200" r="80" fill="#000"/>
        <ellipse cx="300" cy="200" rx="120" ry="30" fill="none" stroke="#ff8c00" stroke-width="4" opacity="0.8"/>
        <ellipse cx="300" cy="200" rx="130" ry="35" fill="none" stroke="#ffd700" stroke-width="2" opacity="0.4"/>
        <ellipse cx="300" cy="200" rx="110" ry="25" fill="none" stroke="#ff6600" stroke-width="2" opacity="0.6"/>
        <circle cx="300" cy="200" r="60" fill="#0a0a0a"/>
        <circle cx="150" cy="100" r="2" fill="white"/>
        <circle cx="450" cy="80" r="1.5" fill="white"/>
        <circle cx="500" cy="300" r="2" fill="white"/>
        <circle cx="100" cy="320" r="1" fill="white"/>
    `, '#000000', '#0d001a'),

    // Star Wars : sabre laser
    starWars: generateScene(`
        <rect x="290" y="250" width="20" height="80" fill="#666" rx="3"/>
        <rect x="285" y="245" width="30" height="10" fill="#888"/>
        <rect x="287" y="320" width="26" height="10" fill="#888" rx="3"/>
        <rect x="295" y="80" width="10" height="170" fill="#4488ff" opacity="0.9"/>
        <rect x="293" y="80" width="14" height="170" fill="#88bbff" opacity="0.3"/>
        <rect x="297" y="80" width="6" height="170" fill="white" opacity="0.5"/>
        <circle cx="300" cy="80" r="8" fill="#88bbff" opacity="0.5"/>
    `, '#000000', '#0a0a2a'),

    // Titanic : paquebot avec iceberg
    titanic: generateScene(`
        <polygon points="100,350 200,300 500,300 550,350" fill="#333"/>
        <rect x="220" y="250" width="250" height="50" fill="#8b0000"/>
        <rect x="250" y="210" width="180" height="40" fill="#ddd"/>
        <rect x="350" y="180" width="10" height="30" fill="#666"/>
        <rect x="280" y="220" width="15" height="15" fill="#ffff00" opacity="0.7"/>
        <rect x="310" y="220" width="15" height="15" fill="#ffff00" opacity="0.7"/>
        <rect x="340" y="220" width="15" height="15" fill="#ffff00" opacity="0.7"/>
        <polygon points="80,200 130,300 50,350 30,300" fill="white" opacity="0.9"/>
        <polygon points="80,200 100,250 60,270" fill="#e0e0e0"/>
    `, '#1a237e', '#0d47a1'),

    // Avengers : bouclier de Captain America
    avengers: generateScene(`
        <circle cx="300" cy="200" r="90" fill="#b71c1c"/>
        <circle cx="300" cy="200" r="70" fill="white"/>
        <circle cx="300" cy="200" r="55" fill="#b71c1c"/>
        <circle cx="300" cy="200" r="35" fill="#1565c0"/>
        <polygon points="300,170 308,190 330,190 312,203 318,223 300,212 282,223 288,203 270,190 292,190" fill="white"/>
    `, '#1a1a2e', '#16213e'),

    // Le Seigneur des Anneaux : anneau unique
    seigneurAnneaux: generateScene(`
        <ellipse cx="300" cy="200" rx="80" ry="80" fill="none" stroke="#ffd700" stroke-width="20"/>
        <ellipse cx="300" cy="200" rx="80" ry="80" fill="none" stroke="#ffb300" stroke-width="12"/>
        <text x="230" y="205" font-size="11" fill="#ff6600" font-family="serif" opacity="0.7">One Ring to rule them all</text>
        <circle cx="300" cy="200" r="55" fill="none" stroke="#ff8c00" stroke-width="1" opacity="0.4"/>
        <ellipse cx="300" cy="200" rx="95" ry="95" fill="none" stroke="#ffd700" stroke-width="1" opacity="0.3"/>
    `, '#1a0a00', '#3e1a00'),

    // Inception : toupie
    inception: generateScene(`
        <ellipse cx="300" cy="300" rx="30" ry="8" fill="#888"/>
        <polygon points="285,300 300,150 315,300" fill="#c0c0c0"/>
        <polygon points="290,300 300,160 310,300" fill="#e0e0e0"/>
        <line x1="300" y1="150" x2="300" y2="140" stroke="#999" stroke-width="3"/>
        <circle cx="300" cy="138" r="5" fill="#aaa"/>
        <ellipse cx="300" cy="300" rx="25" ry="6" fill="none" stroke="#666" stroke-width="1" stroke-dasharray="4"/>
        <ellipse cx="300" cy="300" rx="50" ry="12" fill="none" stroke="#444" stroke-width="1" stroke-dasharray="3" opacity="0.5"/>
    `, '#1a1a2e', '#37474f'),

    // Retour vers le Futur : DeLorean traces de feu
    retourFutur: generateScene(`
        <rect x="150" y="220" width="300" height="60" fill="#bdbdbd" rx="10"/>
        <rect x="170" y="200" width="260" height="30" fill="#9e9e9e" rx="5"/>
        <rect x="200" y="190" width="40" height="15" fill="#64b5f6" opacity="0.7"/>
        <rect x="350" y="190" width="40" height="15" fill="#64b5f6" opacity="0.7"/>
        <circle cx="200" cy="280" r="20" fill="#333"/>
        <circle cx="400" cy="280" r="20" fill="#333"/>
        <circle cx="200" cy="280" r="10" fill="#666"/>
        <circle cx="400" cy="280" r="10" fill="#666"/>
        <line x1="150" y1="300" x2="100" y2="300" stroke="#ff6600" stroke-width="6" opacity="0.8"/>
        <line x1="150" y1="295" x2="80" y2="295" stroke="#ff9800" stroke-width="4" opacity="0.6"/>
        <line x1="450" y1="300" x2="500" y2="300" stroke="#ff6600" stroke-width="6" opacity="0.8"/>
        <line x1="450" y1="295" x2="520" y2="295" stroke="#ff9800" stroke-width="4" opacity="0.6"/>
    `, '#1a1a3e', '#0d1b2a'),

    // === SÉRIES ===
    // Stranger Things : ampoules de Noël avec alphabet
    strangerThings: generateScene(`
        <line x1="50" y1="80" x2="550" y2="80" stroke="#333" stroke-width="3"/>
        <line x1="100" y1="80" x2="100" y2="110" stroke="#333" stroke-width="2"/>
        <circle cx="100" cy="120" r="12" fill="#ff0000"/>
        <line x1="200" y1="80" x2="200" y2="110" stroke="#333" stroke-width="2"/>
        <circle cx="200" cy="120" r="12" fill="#ffff00"/>
        <line x1="300" y1="80" x2="300" y2="110" stroke="#333" stroke-width="2"/>
        <circle cx="300" cy="120" r="12" fill="#00ff00"/>
        <line x1="400" y1="80" x2="400" y2="110" stroke="#333" stroke-width="2"/>
        <circle cx="400" cy="120" r="12" fill="#0088ff"/>
        <line x1="500" y1="80" x2="500" y2="110" stroke="#333" stroke-width="2"/>
        <circle cx="500" cy="120" r="12" fill="#ff00ff"/>
        <text x="100" y="170" font-size="24" fill="#aaa" text-anchor="middle" font-family="serif">R</text>
        <text x="200" y="170" font-size="24" fill="#aaa" text-anchor="middle" font-family="serif">U</text>
        <text x="300" y="170" font-size="24" fill="#aaa" text-anchor="middle" font-family="serif">N</text>
        <rect x="100" y="250" width="400" height="100" fill="#1a0a00" opacity="0.5" rx="5"/>
    `, '#0a0000', '#1a0a00'),

    // Game of Thrones : trône de fer
    got: generateScene(`
        <rect x="240" y="200" width="120" height="120" fill="#444"/>
        <rect x="250" y="150" width="100" height="60" fill="#555"/>
        <rect x="255" y="100" width="10" height="100" fill="#666"/>
        <rect x="275" y="80" width="10" height="120" fill="#666"/>
        <rect x="295" y="70" width="10" height="130" fill="#777"/>
        <rect x="315" y="80" width="10" height="120" fill="#666"/>
        <rect x="335" y="100" width="10" height="100" fill="#666"/>
        <polygon points="255,100 265,85 265,100" fill="#888"/>
        <polygon points="295,70 305,55 305,70" fill="#888"/>
        <polygon points="335,100 345,85 345,100" fill="#888"/>
        <rect x="230" y="320" width="140" height="15" fill="#333"/>
    `, '#1a1a1a', '#2d2d2d'),

    // Breaking Bad : formule chimique
    breakingBad: generateScene(`
        <rect x="200" y="150" width="200" height="120" fill="none" stroke="#4caf50" stroke-width="3" rx="10"/>
        <text x="250" y="225" font-size="60" fill="#4caf50" font-weight="bold" font-family="serif">Br</text>
        <text x="340" y="225" font-size="60" fill="#4caf50" font-weight="bold" font-family="serif">Ba</text>
        <text x="255" y="170" font-size="14" fill="#81c784">35</text>
        <text x="345" y="170" font-size="14" fill="#81c784">56</text>
        <rect x="270" y="300" width="60" height="80" fill="none" stroke="#64b5f6" stroke-width="2" rx="3"/>
        <rect x="285" y="285" width="30" height="15" fill="none" stroke="#64b5f6" stroke-width="2"/>
    `, '#1a0a00', '#1b5e20'),

    // La Casa de Papel : masque de Dali
    casaPapel: generateScene(`
        <ellipse cx="300" cy="200" rx="70" ry="85" fill="#ffccbc"/>
        <path d="M 250 180 Q 270 170 290 180" fill="none" stroke="#333" stroke-width="3"/>
        <path d="M 310 180 Q 330 170 350 180" fill="none" stroke="#333" stroke-width="3"/>
        <circle cx="270" cy="185" r="5" fill="#333"/>
        <circle cx="330" cy="185" r="5" fill="#333"/>
        <path d="M 280 230 Q 300 250 320 230" fill="none" stroke="#333" stroke-width="2"/>
        <path d="M 270 250 C 280 260 290 255 300 260 C 310 255 320 260 330 250" fill="#333"/>
        <rect x="150" y="100" width="300" height="80" fill="#d32f2f" rx="5" opacity="0.9"/>
    `, '#d32f2f', '#b71c1c'),

    // Friends : canapé orange avec cadre
    friends: generateScene(`
        <rect x="150" y="220" width="300" height="100" fill="#e65100" rx="15"/>
        <rect x="150" y="180" width="300" height="50" fill="#f57c00" rx="10"/>
        <rect x="150" y="220" width="40" height="100" fill="#ef6c00" rx="10"/>
        <rect x="410" y="220" width="40" height="100" fill="#ef6c00" rx="10"/>
        <rect x="230" y="80" width="140" height="90" fill="#ffd700" rx="5"/>
        <rect x="240" y="90" width="120" height="70" fill="#4a148c" rx="3"/>
    `, '#4a148c', '#311b92'),

    // The Walking Dead : silhouette avec arbalète
    walkingDead: generateScene(`
        <circle cx="300" cy="120" r="30" fill="#333"/>
        <rect x="285" y="150" width="30" height="80" fill="#333"/>
        <line x1="285" y1="170" x2="250" y2="210" stroke="#333" stroke-width="10" stroke-linecap="round"/>
        <line x1="315" y1="170" x2="350" y2="210" stroke="#333" stroke-width="10" stroke-linecap="round"/>
        <line x1="290" y1="230" x2="275" y2="320" stroke="#333" stroke-width="10" stroke-linecap="round"/>
        <line x1="310" y1="230" x2="325" y2="320" stroke="#333" stroke-width="10" stroke-linecap="round"/>
        <rect x="350" y="160" width="80" height="8" fill="#8d6e63"/>
        <line x1="350" y1="135" x2="350" y2="190" stroke="#8d6e63" stroke-width="4"/>
        <line x1="355" y1="164" x2="430" y2="155" stroke="#666" stroke-width="2"/>
    `, '#4a0000', '#1a0000'),

    // Peaky Blinders : casquette et lame de rasoir
    peakyBlinders: generateScene(`
        <ellipse cx="300" cy="200" rx="100" ry="40" fill="#333"/>
        <path d="M 200 200 Q 300 140 400 200" fill="#222"/>
        <rect x="200" y="195" width="200" height="10" fill="#444"/>
        <rect x="350" y="260" width="80" height="2" fill="#c0c0c0"/>
        <rect x="345" y="255" width="5" height="12" fill="#aaa"/>
        <rect x="430" y="255" width="5" height="12" fill="#aaa"/>
        <circle cx="300" cy="300" r="3" fill="#ff0000" opacity="0.7"/>
    `, '#1a1a1a', '#0a0a0a'),

    // Squid Game : formes géométriques (cercle, triangle, carré)
    squidGame: generateScene(`
        <circle cx="180" cy="200" r="50" fill="none" stroke="#e91e63" stroke-width="6"/>
        <polygon points="300,150 350,250 250,250" fill="none" stroke="#e91e63" stroke-width="6"/>
        <rect x="380" y="155" width="90" height="90" fill="none" stroke="#e91e63" stroke-width="6"/>
        <circle cx="300" cy="320" r="20" fill="#e91e63" opacity="0.3"/>
        <rect x="100" y="300" width="400" height="5" fill="#00897b" opacity="0.5"/>
    `, '#00695c', '#004d40'),

    // The Office : agrafeuse dans de la gélatine
    theOffice: generateScene(`
        <rect x="200" y="180" width="200" height="120" fill="#ffff00" opacity="0.4" rx="10"/>
        <rect x="210" y="190" width="180" height="100" fill="#ffff00" opacity="0.3" rx="5"/>
        <rect x="250" y="220" width="100" height="30" fill="#d32f2f"/>
        <rect x="260" y="210" width="80" height="15" fill="#b71c1c"/>
        <rect x="270" y="225" width="10" height="25" fill="#aaa"/>
        <text x="300" y="350" font-size="14" fill="#666" text-anchor="middle" font-family="sans-serif">That's what she said</text>
    `, '#e0e0e0', '#bdbdbd'),

    // Black Mirror : écran fissuré
    blackMirror: generateScene(`
        <rect x="150" y="100" width="300" height="200" fill="#111" rx="10"/>
        <rect x="160" y="110" width="280" height="180" fill="#1a1a2e"/>
        <line x1="300" y1="150" x2="320" y2="200" stroke="white" stroke-width="1" opacity="0.8"/>
        <line x1="320" y1="200" x2="310" y2="250" stroke="white" stroke-width="1" opacity="0.7"/>
        <line x1="300" y1="150" x2="270" y2="190" stroke="white" stroke-width="1" opacity="0.6"/>
        <line x1="320" y1="200" x2="360" y2="230" stroke="white" stroke-width="1" opacity="0.5"/>
        <line x1="310" y1="250" x2="280" y2="280" stroke="white" stroke-width="1" opacity="0.4"/>
        <circle cx="300" cy="200" r="5" fill="white" opacity="0.3"/>
        <rect x="270" y="300" width="60" height="5" fill="#333"/>
        <rect x="250" y="305" width="100" height="15" fill="#222" rx="3"/>
    `, '#000000', '#0a0a0a'),

    // Scènes supplémentaires Disney
    vaiana: generateScene(`
        <circle cx="300" cy="350" r="200" fill="#006994" opacity="0.5"/>
        <path d="M 100 320 Q 200 290 300 310 Q 400 330 500 300" fill="#00838f"/>
        <path d="M 100 340 Q 250 310 350 330 Q 450 350 550 320" fill="#006064"/>
        <path d="M 200 200 Q 250 150 300 160 Q 350 170 320 220 L 280 220 Z" fill="#f5f5f5"/>
        <circle cx="300" cy="100" r="35" fill="#ffd700" opacity="0.8"/>
        <circle cx="300" cy="100" r="25" fill="#ffab00" opacity="0.5"/>
        <path d="M 280 260 C 280 240 300 230 300 230 C 300 230 320 240 320 260" fill="#8d6e63"/>
        <path d="M 270 280 Q 300 260 330 280" fill="none" stroke="#5d4037" stroke-width="3"/>
        <ellipse cx="200" cy="280" rx="30" ry="40" fill="#4caf50"/>
        <ellipse cx="180" cy="260" rx="20" ry="30" fill="#66bb6a"/>
    `, '#0097a7', '#004d40'),

    raiponce: generateScene(`
        <rect x="250" y="200" width="100" height="150" fill="#5d4037" rx="3"/>
        <rect x="270" y="280" width="60" height="70" fill="#3e2723" rx="2"/>
        <rect x="240" y="180" width="120" height="25" fill="#795548"/>
        <rect x="260" y="100" width="15" height="100" fill="#9e9e9e"/>
        <rect x="325" y="120" width="15" height="80" fill="#9e9e9e"/>
        <path d="M 260 100 Q 300 70 340 100" fill="none" stroke="#ffd700" stroke-width="8"/>
        <path d="M 300 80 Q 350 120 320 180 Q 280 240 310 300 Q 340 350 300 380" fill="none" stroke="#ffd700" stroke-width="6"/>
        <path d="M 295 75 Q 250 100 270 160 Q 250 200 220 250" fill="none" stroke="#ffd700" stroke-width="5" opacity="0.7"/>
        <circle cx="300" cy="75" r="8" fill="#ffd700"/>
        <circle cx="250" cy="150" r="4" fill="#ffd700" opacity="0.5"/>
    `, '#2e1065', '#4a148c'),

    cars: generateScene(`
        <rect x="100" y="300" width="400" height="80" fill="#424242"/>
        <line x1="100" y1="300" x2="500" y2="300" stroke="#ffd700" stroke-width="3" stroke-dasharray="30,20"/>
        <ellipse cx="300" cy="240" rx="130" ry="55" fill="#c62828"/>
        <rect x="230" y="195" width="140" height="50" fill="#b71c1c" rx="20"/>
        <rect x="250" y="200" width="100" height="35" fill="#64b5f6" rx="10" opacity="0.8"/>
        <circle cx="210" cy="275" r="32" fill="#212121"/>
        <circle cx="390" cy="275" r="32" fill="#212121"/>
        <circle cx="210" cy="275" r="20" fill="#616161"/>
        <circle cx="390" cy="275" r="20" fill="#616161"/>
        <circle cx="210" cy="275" r="8" fill="#9e9e9e"/>
        <circle cx="390" cy="275" r="8" fill="#9e9e9e"/>
        <circle cx="330" cy="210" r="15" fill="#ffd700"/>
        <ellipse cx="170" cy="230" rx="20" ry="10" fill="#ff8c00"/>
    `, '#4caf50', '#2e7d32'),

    walle: generateScene(`
        <rect x="240" y="200" width="120" height="100" fill="#f57f17" rx="8"/>
        <rect x="245" y="205" width="110" height="90" fill="#f9a825" rx="5"/>
        <rect x="250" y="140" width="100" height="65" fill="#fbc02d" rx="15"/>
        <circle cx="275" cy="168" r="20" fill="#0277bd"/>
        <circle cx="325" cy="168" r="20" fill="#0277bd"/>
        <circle cx="275" cy="168" r="12" fill="#01579b"/>
        <circle cx="325" cy="168" r="12" fill="#01579b"/>
        <circle cx="278" cy="165" r="5" fill="white" opacity="0.6"/>
        <circle cx="328" cy="165" r="5" fill="white" opacity="0.6"/>
        <rect x="230" y="295" width="40" height="50" fill="#5d4037" rx="3"/>
        <rect x="330" y="295" width="40" height="50" fill="#5d4037" rx="3"/>
        <rect x="225" y="340" width="50" height="15" fill="#795548" rx="5"/>
        <rect x="325" y="340" width="50" height="15" fill="#795548" rx="5"/>
        <rect x="260" y="210" width="80" height="5" fill="#e65100" opacity="0.5"/>
    `, '#5d4037', '#3e2723'),

    petiteSirene: generateScene(`
        <path d="M 100 350 Q 200 320 300 340 Q 400 360 500 330" fill="#00695c" opacity="0.6"/>
        <path d="M 100 370 Q 250 340 400 360 Q 500 380 600 350" fill="#004d40" opacity="0.5"/>
        <ellipse cx="300" cy="300" rx="35" ry="90" fill="#00897b"/>
        <path d="M 265 370 Q 250 390 230 380 Q 240 400 260 390" fill="#26a69a"/>
        <path d="M 335 370 Q 350 390 370 380 Q 360 400 340 390" fill="#26a69a"/>
        <circle cx="300" cy="200" r="30" fill="#ffccbc"/>
        <path d="M 275 195 Q 265 160 285 145 Q 310 130 325 145 Q 340 160 330 195" fill="#c62828"/>
        <path d="M 285 145 Q 260 120 270 100" fill="none" stroke="#c62828" stroke-width="4"/>
        <circle cx="290" cy="205" r="4" fill="#333"/>
        <circle cx="310" cy="205" r="4" fill="#333"/>
        <path d="M 292 218 Q 300 223 308 218" fill="none" stroke="#c62828" stroke-width="1.5"/>
    `, '#01579b', '#002f6c'),

    laHaut: generateScene(`
        <rect x="255" y="210" width="90" height="120" fill="#795548" rx="3"/>
        <rect x="265" y="160" width="70" height="55" fill="#8d6e63" rx="2"/>
        <rect x="275" y="270" width="30" height="50" fill="#5d4037"/>
        <rect x="260" y="215" width="25" height="25" fill="#64b5f6" opacity="0.7"/>
        <rect x="315" y="215" width="25" height="25" fill="#64b5f6" opacity="0.7"/>
        <polygon points="255,160 300,130 345,160" fill="#a1887f"/>
        <circle cx="235" cy="95" r="18" fill="#f44336"/>
        <circle cx="255" cy="75" r="15" fill="#ff9800"/>
        <circle cx="278" cy="62" r="17" fill="#ffeb3b"/>
        <circle cx="302" cy="58" r="16" fill="#4caf50"/>
        <circle cx="325" cy="65" r="14" fill="#2196f3"/>
        <circle cx="345" cy="78" r="13" fill="#9c27b0"/>
        <circle cx="360" cy="95" r="11" fill="#e91e63"/>
        <circle cx="248" cy="110" r="10" fill="#ff5722"/>
        <line x1="300" y1="130" x2="298" y2="62" stroke="#bdbdbd" stroke-width="1.5"/>
        <line x1="300" y1="130" x2="280" y2="65" stroke="#bdbdbd" stroke-width="1"/>
        <line x1="300" y1="130" x2="320" y2="68" stroke="#bdbdbd" stroke-width="1"/>
    `, '#87ceeb', '#4fc3f7'),

    hercule: generateScene(`
        <rect x="200" y="300" width="200" height="80" fill="#4a148c" opacity="0.3"/>
        <rect x="220" y="280" width="20" height="100" fill="#e0e0e0"/>
        <rect x="360" y="280" width="20" height="100" fill="#e0e0e0"/>
        <rect x="210" y="270" width="40" height="15" fill="#e0e0e0"/>
        <rect x="350" y="270" width="40" height="15" fill="#e0e0e0"/>
        <circle cx="300" cy="150" r="40" fill="#ffccbc"/>
        <rect x="275" y="190" width="50" height="90" fill="#7b1fa2"/>
        <rect x="260" y="190" width="80" height="18" fill="#4a148c"/>
        <path d="M 260 150 Q 250 110 270 100 Q 285 90 300 95 Q 315 90 330 100 Q 350 110 340 150" fill="#ff8c00"/>
        <path d="M 275 100 Q 280 80 295 85" fill="none" stroke="#ff6d00" stroke-width="3"/>
        <path d="M 305 85 Q 320 80 325 100" fill="none" stroke="#ff6d00" stroke-width="3"/>
        <circle cx="287" cy="148" r="4" fill="#333"/>
        <circle cx="313" cy="148" r="4" fill="#333"/>
    `, '#1a237e', '#0d47a1'),

    lilo: generateScene(`
        <circle cx="300" cy="200" r="65" fill="#283593"/>
        <ellipse cx="300" cy="210" rx="60" ry="55" fill="#3949ab"/>
        <circle cx="275" cy="185" r="22" fill="#0a0a0a"/>
        <circle cx="325" cy="185" r="22" fill="#0a0a0a"/>
        <circle cx="275" cy="185" r="10" fill="white"/>
        <circle cx="325" cy="185" r="10" fill="white"/>
        <circle cx="278" cy="183" r="4" fill="#0a0a0a"/>
        <circle cx="328" cy="183" r="4" fill="#0a0a0a"/>
        <ellipse cx="300" cy="235" rx="22" ry="12" fill="#e91e63"/>
        <path d="M 280 240 Q 300 255 320 240" fill="none" stroke="#ad1457" stroke-width="2"/>
        <circle cx="255" cy="135" r="18" fill="#283593"/>
        <circle cx="345" cy="135" r="18" fill="#283593"/>
        <circle cx="240" cy="118" r="12" fill="#3949ab"/>
        <circle cx="360" cy="118" r="12" fill="#3949ab"/>
        <ellipse cx="300" cy="280" rx="10" ry="5" fill="#e91e63" opacity="0.5"/>
    `, '#76ff03', '#00c853'),

    encanto: generateScene(`
        <rect x="200" y="160" width="200" height="200" fill="#ff8f00" rx="5"/>
        <polygon points="180,160 300,70 420,160" fill="#c62828"/>
        <rect x="270" y="260" width="60" height="100" fill="#4e342e" rx="3"/>
        <rect x="215" y="175" width="45" height="50" fill="#64b5f6" rx="2"/>
        <rect x="340" y="175" width="45" height="50" fill="#64b5f6" rx="2"/>
        <rect x="215" y="240" width="45" height="50" fill="#64b5f6" rx="2"/>
        <rect x="340" y="240" width="45" height="50" fill="#64b5f6" rx="2"/>
        <circle cx="300" cy="280" r="8" fill="#ffd700"/>
        <circle cx="180" cy="120" r="22" fill="#ffeb3b" opacity="0.8"/>
        <circle cx="200" cy="90" r="15" fill="#e91e63" opacity="0.7"/>
        <circle cx="400" cy="100" r="18" fill="#9c27b0" opacity="0.7"/>
        <circle cx="420" cy="130" r="12" fill="#4caf50" opacity="0.7"/>
        <circle cx="160" cy="150" r="10" fill="#2196f3" opacity="0.6"/>
        <path d="M 300 95 L 300 70" stroke="#ffd700" stroke-width="2"/>
        <circle cx="300" cy="65" r="5" fill="#ffd700"/>
    `, '#2e7d32', '#1b5e20'),

    pocahontas: generateScene(`
        <path d="M 0 350 Q 150 320 300 340 Q 450 360 600 330" fill="#1b5e20"/>
        <rect x="260" y="100" width="50" height="260" fill="#5d4037"/>
        <rect x="350" y="130" width="40" height="230" fill="#4e342e"/>
        <ellipse cx="285" cy="100" rx="70" ry="50" fill="#388e3c"/>
        <ellipse cx="285" cy="80" rx="50" ry="35" fill="#4caf50"/>
        <ellipse cx="370" cy="130" rx="55" ry="40" fill="#388e3c"/>
        <path d="M 100 360 Q 200 340 300 355 Q 400 370 500 350" fill="#0277bd" opacity="0.6"/>
        <path d="M 100 375 Q 250 355 400 370 Q 500 385 600 365" fill="#01579b" opacity="0.5"/>
        <path d="M 420 200 Q 450 180 480 200 Q 460 210 440 200" fill="#66bb6a"/>
        <path d="M 140 280 Q 160 260 180 280 Q 160 290 140 280" fill="#81c784"/>
        <circle cx="450" cy="80" r="30" fill="#ffd700" opacity="0.6"/>
    `, '#81d4fa', '#4fc3f7'),

    brave: generateScene(`
        <circle cx="300" cy="160" r="45" fill="#e65100"/>
        <path d="M 260 150 Q 240 80 270 65 Q 295 50 310 60 Q 340 50 360 65 Q 380 80 350 150" fill="#ff8c00"/>
        <path d="M 265 160 Q 240 200 250 260 Q 245 300 260 330" fill="none" stroke="#e65100" stroke-width="7" stroke-linecap="round"/>
        <path d="M 340 160 Q 360 200 355 260 Q 360 300 345 330" fill="none" stroke="#e65100" stroke-width="7" stroke-linecap="round"/>
        <path d="M 280 170 Q 270 220 285 280" fill="none" stroke="#ff6d00" stroke-width="5" stroke-linecap="round"/>
        <path d="M 320 170 Q 330 230 320 290" fill="none" stroke="#ff6d00" stroke-width="5" stroke-linecap="round"/>
        <circle cx="285" cy="160" r="5" fill="#333"/>
        <circle cx="315" cy="160" r="5" fill="#333"/>
        <path d="M 290 178 Q 300 183 310 178" fill="none" stroke="#333" stroke-width="1.5"/>
        <ellipse cx="300" cy="320" rx="35" ry="35" fill="none" stroke="#2196f3" stroke-width="5"/>
        <circle cx="300" cy="320" r="25" fill="none" stroke="#64b5f6" stroke-width="3"/>
        <circle cx="300" cy="320" r="8" fill="#2196f3" opacity="0.5"/>
    `, '#1b5e20', '#004d40'),

    bambi: generateScene(`
        <ellipse cx="300" cy="270" rx="45" ry="65" fill="#8d6e63"/>
        <ellipse cx="300" cy="260" rx="35" ry="50" fill="#a1887f" opacity="0.5"/>
        <circle cx="300" cy="180" r="28" fill="#a1887f"/>
        <ellipse cx="278" cy="158" rx="12" ry="25" fill="#a1887f" transform="rotate(-20,278,158)"/>
        <ellipse cx="322" cy="158" rx="12" ry="25" fill="#a1887f" transform="rotate(20,322,158)"/>
        <ellipse cx="278" cy="148" rx="8" ry="18" fill="#e8ccb8" transform="rotate(-20,278,148)"/>
        <ellipse cx="322" cy="148" rx="8" ry="18" fill="#e8ccb8" transform="rotate(20,322,148)"/>
        <circle cx="288" cy="182" r="6" fill="#333"/>
        <circle cx="312" cy="182" r="6" fill="#333"/>
        <circle cx="290" cy="180" r="2" fill="white"/>
        <circle cx="314" cy="180" r="2" fill="white"/>
        <ellipse cx="300" cy="195" rx="5" ry="4" fill="#333"/>
        <circle cx="275" cy="255" r="8" fill="white" opacity="0.8"/>
        <circle cx="310" cy="270" r="6" fill="white" opacity="0.7"/>
        <circle cx="285" cy="280" r="5" fill="white" opacity="0.6"/>
        <circle cx="320" cy="250" r="7" fill="white" opacity="0.7"/>
    `, '#4caf50', '#2e7d32'),

    pinocchio: generateScene(`
        <circle cx="300" cy="170" r="40" fill="#ffccbc"/>
        <rect x="293" y="155" width="14" height="80" fill="#ff9800" rx="3"/>
        <circle cx="300" cy="155" r="9" fill="#e65100"/>
        <rect x="260" y="110" width="80" height="20" fill="#c62828" rx="3"/>
        <rect x="265" y="100" width="70" height="15" fill="#d32f2f"/>
        <path d="M 280 100 Q 300 85 320 100" fill="#b71c1c"/>
        <circle cx="283" cy="165" r="6" fill="#333"/>
        <circle cx="317" cy="165" r="6" fill="#333"/>
        <circle cx="285" cy="163" r="2" fill="white"/>
        <circle cx="319" cy="163" r="2" fill="white"/>
        <path d="M 290 190 Q 300 197 310 190" fill="none" stroke="#c62828" stroke-width="2"/>
        <ellipse cx="290" cy="180" rx="8" ry="5" fill="#ffab91" opacity="0.5"/>
        <ellipse cx="310" cy="180" rx="8" ry="5" fill="#ffab91" opacity="0.5"/>
        <path d="M 300 250 L 300 320" stroke="#8d6e63" stroke-width="4"/>
        <path d="M 280 270 L 260 300" stroke="#8d6e63" stroke-width="3"/>
        <path d="M 320 270 L 340 300" stroke="#8d6e63" stroke-width="3"/>
    `, '#64b5f6', '#1976d2'),

    cendrillon: generateScene(`
        <path d="M 240 370 Q 255 310 275 320 Q 290 290 310 320 Q 325 310 345 370" fill="#e3f2fd"/>
        <ellipse cx="295" cy="370" rx="65" ry="18" fill="#bbdefb"/>
        <rect x="283" y="305" width="25" height="65" fill="#e3f2fd"/>
        <rect x="278" y="298" width="35" height="12" fill="#90caf9"/>
        <path d="M 285 300 Q 295 280 305 300" fill="#64b5f6"/>
        <circle cx="295" cy="295" r="4" fill="#ffd700"/>
        <circle cx="250" cy="100" r="5" fill="#ffd700" opacity="0.8"/>
        <circle cx="320" cy="80" r="4" fill="#ffd700" opacity="0.7"/>
        <circle cx="200" cy="150" r="3" fill="#ffd700" opacity="0.6"/>
        <circle cx="380" cy="120" r="4" fill="#ffd700" opacity="0.7"/>
        <circle cx="270" cy="60" r="3" fill="#ffd700" opacity="0.5"/>
        <circle cx="400" cy="180" r="3" fill="#ffd700" opacity="0.4"/>
        <circle cx="180" cy="200" r="2" fill="#ffd700" opacity="0.5"/>
        <path d="M 250 100 L 260 110" stroke="#ffd700" stroke-width="1" opacity="0.5"/>
        <path d="M 320 80 L 315 90" stroke="#ffd700" stroke-width="1" opacity="0.5"/>
    `, '#1a0033', '#311b92'),

    tarzan: generateScene(`
        <rect x="130" y="60" width="45" height="340" fill="#5d4037"/>
        <rect x="350" y="80" width="40" height="320" fill="#4e342e"/>
        <rect x="470" y="100" width="30" height="300" fill="#6d4c41"/>
        <ellipse cx="152" cy="60" rx="65" ry="45" fill="#2e7d32"/>
        <ellipse cx="370" cy="80" rx="75" ry="50" fill="#388e3c"/>
        <ellipse cx="485" cy="100" rx="55" ry="35" fill="#1b5e20"/>
        <ellipse cx="152" cy="40" rx="45" ry="30" fill="#4caf50"/>
        <path d="M 175 100 Q 250 70 350 80" fill="none" stroke="#8d6e63" stroke-width="6"/>
        <path d="M 200 150 Q 280 120 370 130" fill="none" stroke="#6d4c41" stroke-width="5"/>
        <path d="M 250 200 Q 350 180 430 200" fill="none" stroke="#8d6e63" stroke-width="4" opacity="0.7"/>
        <ellipse cx="300" cy="350" rx="200" ry="30" fill="#1b5e20" opacity="0.5"/>
    `, '#1b5e20', '#004d40'),

    peterpan: generateScene(`
        <circle cx="300" cy="120" r="25" fill="#ffccbc"/>
        <polygon points="275,100 300,55 325,100" fill="#388e3c"/>
        <path d="M 318 70 L 340 50 L 330 75" fill="#c62828"/>
        <rect x="280" y="145" width="40" height="65" fill="#388e3c"/>
        <path d="M 280 150 L 250 190" stroke="#388e3c" stroke-width="8" stroke-linecap="round"/>
        <path d="M 320 150 L 350 185" stroke="#388e3c" stroke-width="8" stroke-linecap="round"/>
        <path d="M 290 210 L 280 280" stroke="#388e3c" stroke-width="7" stroke-linecap="round"/>
        <path d="M 310 210 L 320 280" stroke="#388e3c" stroke-width="7" stroke-linecap="round"/>
        <circle cx="288" cy="118" r="4" fill="#333"/>
        <circle cx="312" cy="118" r="4" fill="#333"/>
        <path d="M 350 250 Q 400 200 450 230 Q 470 240 460 260" fill="none" stroke="#ffd700" stroke-width="2"/>
        <circle cx="460" cy="260" r="6" fill="#ffd700"/>
        <circle cx="440" cy="220" r="3" fill="#ffd700" opacity="0.5"/>
        <circle cx="420" cy="245" r="2" fill="#ffd700" opacity="0.4"/>
    `, '#1a237e', '#0d47a1'),

    rebelle: generateScene(`
        <rect x="282" y="80" width="36" height="260" fill="#8d6e63"/>
        <polygon points="285,80 315,80 300,35" fill="#9e9e9e"/>
        <polygon points="288,80 312,80 300,45" fill="#bdbdbd"/>
        <rect x="278" y="75" width="44" height="12" fill="#795548"/>
        <path d="M 288 95 L 312 95 L 312 110 L 288 110 Z" fill="#c62828"/>
        <path d="M 295 110 L 300 130 L 305 110" fill="#c62828" opacity="0.7"/>
        <circle cx="300" cy="300" r="45" fill="none" stroke="#ffd700" stroke-width="5"/>
        <circle cx="300" cy="300" r="35" fill="none" stroke="#ffab00" stroke-width="3"/>
        <circle cx="300" cy="300" r="25" fill="none" stroke="#ffd700" stroke-width="2"/>
        <circle cx="300" cy="300" r="5" fill="#ffd700"/>
        <path d="M 260 300 L 255 300" stroke="#ffd700" stroke-width="2"/>
        <path d="M 340 300 L 345 300" stroke="#ffd700" stroke-width="2"/>
        <path d="M 300 260 L 300 255" stroke="#ffd700" stroke-width="2"/>
        <path d="M 300 340 L 300 345" stroke="#ffd700" stroke-width="2"/>
    `, '#263238', '#37474f'),

    bugs: generateScene(`
        <ellipse cx="300" cy="340" rx="200" ry="40" fill="#33691e" opacity="0.5"/>
        <circle cx="220" cy="220" r="35" fill="#7b1fa2"/>
        <circle cx="300" cy="250" r="30" fill="#ff9800"/>
        <circle cx="380" cy="210" r="32" fill="#4caf50"/>
        <circle cx="220" cy="220" r="8" fill="white"/>
        <circle cx="300" cy="250" r="7" fill="white"/>
        <circle cx="380" cy="210" r="8" fill="white"/>
        <circle cx="222" cy="218" r="4" fill="#1a1a1a"/>
        <circle cx="302" cy="248" r="3" fill="#1a1a1a"/>
        <circle cx="382" cy="208" r="4" fill="#1a1a1a"/>
        <line x1="215" y1="185" x2="205" y2="155" stroke="#4a148c" stroke-width="2"/>
        <line x1="225" y1="185" x2="235" y2="155" stroke="#4a148c" stroke-width="2"/>
        <circle cx="205" cy="152" r="3" fill="#4a148c"/>
        <circle cx="235" cy="152" r="3" fill="#4a148c"/>
        <ellipse cx="220" cy="260" rx="8" ry="4" fill="#6a1b9a"/>
        <ellipse cx="380" cy="245" rx="8" ry="4" fill="#2e7d32"/>
        <path d="M 350 240 L 335 260" stroke="#333" stroke-width="2"/>
        <path d="M 395 235 L 410 255" stroke="#333" stroke-width="2"/>
    `, '#8bc34a', '#558b2f'),

    vice_versa: generateScene(`
        <circle cx="150" cy="200" r="38" fill="#fdd835"/>
        <circle cx="250" cy="200" r="38" fill="#1565c0"/>
        <circle cx="350" cy="200" r="38" fill="#c62828"/>
        <circle cx="450" cy="200" r="38" fill="#2e7d32"/>
        <circle cx="300" cy="310" r="38" fill="#6a1b9a"/>
        <circle cx="150" cy="190" r="12" fill="white"/>
        <circle cx="250" cy="190" r="12" fill="white"/>
        <circle cx="350" cy="190" r="12" fill="white"/>
        <circle cx="450" cy="190" r="12" fill="white"/>
        <circle cx="300" cy="300" r="12" fill="white"/>
        <circle cx="153" cy="188" r="5" fill="#333"/>
        <circle cx="253" cy="188" r="5" fill="#333"/>
        <circle cx="353" cy="188" r="5" fill="#333"/>
        <circle cx="453" cy="188" r="5" fill="#333"/>
        <circle cx="303" cy="298" r="5" fill="#333"/>
        <path d="M 140 215 Q 150 225 160 215" fill="none" stroke="#333" stroke-width="2"/>
        <path d="M 240 215 Q 250 208 260 215" fill="none" stroke="#333" stroke-width="2"/>
        <path d="M 340 215 Q 350 225 360 215" fill="none" stroke="#333" stroke-width="2"/>
    `, '#1a1a2e', '#0f3460'),

    blanche_neige: generateScene(`
        <circle cx="300" cy="200" r="45" fill="#c62828"/>
        <ellipse cx="300" cy="225" rx="40" ry="35" fill="#b71c1c"/>
        <path d="M 300 155 Q 310 150 305 145 Q 300 140 295 145 Q 290 150 300 155" fill="#4caf50"/>
        <rect x="297" y="130" width="6" height="25" fill="#4caf50"/>
        <ellipse cx="300" cy="125" rx="18" ry="12" fill="#66bb6a"/>
        <path d="M 320 190 Q 325 200 320 205" fill="white" opacity="0.7"/>
        <circle cx="315" cy="195" r="3" fill="white" opacity="0.5"/>
        <path d="M 270 220 Q 300 240 330 220" fill="none" stroke="#8b0000" stroke-width="1.5"/>
        <ellipse cx="300" cy="340" rx="100" ry="40" fill="#1b5e20" opacity="0.3"/>
    `, '#1b5e20', '#004d40'),

    beaute_bete: generateScene(`
        <rect x="210" y="100" width="180" height="260" fill="none" stroke="#ffd700" stroke-width="3" rx="15"/>
        <rect x="215" y="105" width="170" height="250" fill="none" stroke="#ffab00" stroke-width="1" rx="12"/>
        <ellipse cx="300" cy="230" rx="25" ry="45" fill="#c62828"/>
        <path d="M 280 195 Q 300 170 320 195" fill="#c62828"/>
        <path d="M 278 195 Q 300 165 322 195" fill="#d32f2f" opacity="0.5"/>
        <rect x="296" y="270" width="8" height="60" fill="#2e7d32"/>
        <ellipse cx="300" cy="335" rx="12" ry="6" fill="#388e3c"/>
        <circle cx="300" cy="210" r="5" fill="#ffd700"/>
        <circle cx="290" cy="225" r="3" fill="#ffd700" opacity="0.6"/>
        <circle cx="310" cy="220" r="3" fill="#ffd700" opacity="0.6"/>
        <circle cx="295" cy="240" r="2" fill="#ffd700" opacity="0.4"/>
        <circle cx="250" cy="120" r="4" fill="#ffd700" opacity="0.3"/>
        <circle cx="350" cy="130" r="3" fill="#ffd700" opacity="0.3"/>
    `, '#1a0033', '#2c0054'),

    roi_lion2: generateScene(`
        <circle cx="300" cy="120" r="80" fill="#ff8c00" opacity="0.6"/>
        <circle cx="300" cy="120" r="60" fill="#ffa726" opacity="0.5"/>
        <circle cx="300" cy="120" r="40" fill="#ffd700" opacity="0.4"/>
        <rect x="100" y="280" width="400" height="120" fill="#5d4037"/>
        <path d="M 100 280 Q 200 250 300 270 Q 400 290 500 260" fill="#6d4c41"/>
        <path d="M 240 300 Q 260 270 280 300 Q 300 270 320 300 Q 340 270 360 300" fill="#795548"/>
        <rect x="285" y="300" width="30" height="60" fill="#4e342e"/>
        <ellipse cx="300" cy="360" rx="20" ry="8" fill="#3e2723"/>
    `, '#1a0a00', '#ff6b35'),

    alicemerveilles: generateScene(`
        <rect x="235" y="130" width="130" height="180" fill="#f5f5f5" rx="8"/>
        <rect x="245" y="135" width="110" height="75" fill="#c62828"/>
        <rect x="245" y="135" width="55" height="75" fill="#1a1a1a"/>
        <circle cx="280" cy="170" r="10" fill="white"/>
        <circle cx="310" cy="170" r="10" fill="white"/>
        <circle cx="280" cy="170" r="4" fill="#c62828"/>
        <circle cx="310" cy="170" r="4" fill="#c62828"/>
        <rect x="265" y="120" width="70" height="18" fill="#333" rx="3"/>
        <circle cx="270" cy="260" r="12" fill="#c62828"/>
        <circle cx="300" cy="270" r="12" fill="#c62828"/>
        <circle cx="330" cy="260" r="12" fill="#c62828"/>
        <circle cx="285" cy="285" r="10" fill="#c62828"/>
        <circle cx="315" cy="285" r="10" fill="#c62828"/>
        <path d="M 280 225 Q 300 235 320 225" fill="none" stroke="#333" stroke-width="2"/>
        <text x="300" cy="170" y="195" font-size="10" text-anchor="middle" fill="#333">♠</text>
    `, '#7b1fa2', '#4a148c'),

    dumbo: generateScene(`
        <circle cx="300" cy="210" r="50" fill="#9e9e9e"/>
        <ellipse cx="240" cy="190" rx="45" ry="65" fill="#bdbdbd"/>
        <ellipse cx="360" cy="190" rx="45" ry="65" fill="#bdbdbd"/>
        <ellipse cx="240" cy="190" rx="35" ry="50" fill="#e0e0e0" opacity="0.5"/>
        <ellipse cx="360" cy="190" rx="35" ry="50" fill="#e0e0e0" opacity="0.5"/>
        <circle cx="300" cy="210" r="40" fill="#b0bec5"/>
        <circle cx="283" cy="200" r="9" fill="#333"/>
        <circle cx="317" cy="200" r="9" fill="#333"/>
        <circle cx="285" cy="198" r="3" fill="white"/>
        <circle cx="319" cy="198" r="3" fill="white"/>
        <ellipse cx="300" cy="230" rx="14" ry="22" fill="#bdbdbd"/>
        <ellipse cx="300" cy="248" rx="8" ry="5" fill="#e0e0e0"/>
        <rect x="283" cy="148" y="155" width="34" height="12" fill="#ffd700" rx="4"/>
        <circle cx="300" cy="155" r="3" fill="#ff5722"/>
        <path d="M 285 175 Q 300 170 315 175" fill="none" stroke="#ffd700" stroke-width="1"/>
    `, '#87ceeb', '#4fc3f7'),

    jungle_book: generateScene(`
        <rect x="120" y="60" width="40" height="340" fill="#5d4037"/>
        <rect x="320" y="50" width="35" height="350" fill="#4e342e"/>
        <rect x="470" y="80" width="30" height="320" fill="#6d4c41"/>
        <ellipse cx="140" cy="60" rx="60" ry="40" fill="#2e7d32"/>
        <ellipse cx="337" cy="50" rx="70" ry="45" fill="#388e3c"/>
        <ellipse cx="485" cy="80" rx="50" ry="30" fill="#1b5e20"/>
        <ellipse cx="140" cy="35" rx="40" ry="25" fill="#4caf50"/>
        <ellipse cx="337" cy="25" rx="50" ry="30" fill="#66bb6a"/>
        <path d="M 200 280 Q 250 260 300 275 Q 350 290 400 270" fill="none" stroke="#8d6e63" stroke-width="5"/>
        <path d="M 230 310 Q 280 290 330 305 Q 380 320 430 300" fill="none" stroke="#6d4c41" stroke-width="4"/>
        <path d="M 300 280 Q 310 260 320 280 Q 310 300 300 280" fill="#4caf50"/>
        <path d="M 250 300 Q 260 285 270 300 Q 260 315 250 300" fill="#66bb6a"/>
        <circle cx="200" cy="350" r="15" fill="#ffeb3b" opacity="0.3"/>
        <circle cx="450" cy="330" r="10" fill="#ffeb3b" opacity="0.2"/>
    `, '#1b5e20', '#004d40'),

    fantasia: generateScene(`
        <polygon points="300,80 312,140 360,145 322,180 335,240 300,210 265,240 278,180 240,145 288,140" fill="#1565c0"/>
        <polygon points="300,90 310,135 350,140 318,170 328,225 300,200 272,225 282,170 250,140 290,135" fill="#1976d2" opacity="0.7"/>
        <circle cx="300" cy="70" r="15" fill="#ffd700"/>
        <circle cx="300" cy="70" r="8" fill="#ffab00"/>
        <rect x="290" y="235" width="20" height="100" fill="#5d4037"/>
        <rect x="285" y="330" width="30" height="10" fill="#3e2723" rx="3"/>
        <circle cx="250" cy="100" r="5" fill="#ffd700" opacity="0.7"/>
        <circle cx="350" cy="110" r="4" fill="#ffd700" opacity="0.6"/>
        <circle cx="230" cy="140" r="3" fill="#ffd700" opacity="0.5"/>
        <circle cx="370" cy="160" r="4" fill="#ffd700" opacity="0.5"/>
        <circle cx="270" cy="290" r="3" fill="#ffd700" opacity="0.4"/>
        <circle cx="340" cy="280" r="3" fill="#ffd700" opacity="0.3"/>
    `, '#1a0033', '#0d001a'),

    // Scènes supplémentaires Films
    batman: generateScene(`
        <circle cx="300" cy="150" r="100" fill="#ffd700" opacity="0.15"/>
        <circle cx="300" cy="150" r="70" fill="#ffd700" opacity="0.1"/>
        <path d="M 200 200 Q 220 170 250 175 Q 270 140 300 160 Q 330 140 350 175 Q 380 170 400 200 Q 380 215 360 210 Q 340 220 300 205 Q 260 220 240 210 Q 220 215 200 200" fill="#333"/>
        <path d="M 230 205 Q 265 195 300 200 Q 335 195 370 205" fill="#1a1a1a"/>
        <rect x="100" y="310" width="400" height="90" fill="#1a1a1a"/>
        <rect x="150" y="250" width="40" height="60" fill="#212121"/>
        <rect x="250" y="220" width="50" height="90" fill="#212121"/>
        <rect x="380" y="260" width="35" height="50" fill="#212121"/>
        <rect x="430" y="280" width="30" height="30" fill="#212121"/>
        <rect x="130" y="270" width="25" height="40" fill="#212121"/>
    `, '#1a1a1a', '#000000'),

    gladiator: generateScene(`
        <ellipse cx="300" cy="200" rx="90" ry="70" fill="#9e9e9e" opacity="0.3"/>
        <ellipse cx="300" cy="200" rx="80" ry="60" fill="none" stroke="#bdbdbd" stroke-width="6"/>
        <ellipse cx="300" cy="200" rx="60" ry="45" fill="none" stroke="#9e9e9e" stroke-width="3"/>
        <rect x="290" y="120" width="20" height="30" fill="#bdbdbd"/>
        <circle cx="300" cy="115" r="12" fill="#bdbdbd"/>
        <polygon points="260,270 300,250 340,270" fill="#9e9e9e"/>
        <rect x="260" y="270" width="80" height="10" fill="#bdbdbd"/>
        <line x1="260" y1="163" x2="255" y2="155" stroke="#bdbdbd" stroke-width="2"/>
        <line x1="340" y1="163" x2="345" y2="155" stroke="#bdbdbd" stroke-width="2"/>
        <rect x="295" y="280" width="10" height="50" fill="#8d6e63"/>
        <rect x="270" y="330" width="60" height="8" fill="#8d6e63"/>
        <circle cx="300" cy="200" r="8" fill="none" stroke="#bdbdbd" stroke-width="2"/>
    `, '#5d4037', '#3e2723'),

    pirates: generateScene(`
        <path d="M 100 350 Q 200 330 300 345 Q 400 360 500 340" fill="#01579b"/>
        <path d="M 100 370 Q 250 350 400 365 Q 500 375 600 360" fill="#003d5b"/>
        <rect x="280" y="120" width="40" height="220" fill="#8d6e63"/>
        <rect x="270" y="340" width="60" height="20" fill="#5d4037"/>
        <polygon points="290,120 320,120 360,200 320,210 290,210" fill="#1a1a1a"/>
        <path d="M 320 210 Q 380 190 360 120" fill="#1a1a1a"/>
        <circle cx="300" cy="80" r="28" fill="white"/>
        <circle cx="300" cy="80" r="22" fill="#f5f5f5"/>
        <circle cx="290" cy="75" r="5" fill="#333"/>
        <circle cx="310" cy="75" r="5" fill="#333"/>
        <path d="M 275 75 L 325 75" fill="none" stroke="#333" stroke-width="4"/>
        <path d="M 287 90 Q 300 100 313 90" fill="none" stroke="#333" stroke-width="2"/>
        <rect x="275" y="63" width="50" height="5" fill="#c62828"/>
    `, '#006994', '#003d5b'),

    forrestGump: generateScene(`
        <rect x="100" y="300" width="400" height="80" fill="#8d6e63"/>
        <rect x="120" y="310" width="360" height="5" fill="#6d4c41"/>
        <rect x="180" y="260" width="240" height="45" fill="#795548" rx="3"/>
        <rect x="185" y="265" width="230" height="35" fill="#5d4037" rx="2"/>
        <rect x="220" y="270" width="20" height="25" fill="#4e342e"/>
        <rect x="360" y="270" width="20" height="25" fill="#4e342e"/>
        <circle cx="300" cy="150" r="20" fill="white"/>
        <path d="M 285 150 Q 300 180 315 150" fill="none" stroke="white" stroke-width="3"/>
        <path d="M 280 145 Q 300 210 320 145" fill="none" stroke="white" stroke-width="2" opacity="0.6"/>
        <circle cx="300" cy="150" r="5" fill="#e0e0e0"/>
        <rect x="237" y="315" width="126" height="8" fill="#a1887f"/>
        <rect x="200" y="315" width="200" height="3" fill="#6d4c41"/>
    `, '#4caf50', '#2e7d32'),

    lionKingLive: generateScene(`
        <rect x="100" y="300" width="400" height="100" fill="#c8a415"/>
        <path d="M 100 300 Q 200 280 300 295 Q 400 310 500 285" fill="#b8860b"/>
        <circle cx="300" cy="120" r="55" fill="#ff6600" opacity="0.8"/>
        <circle cx="300" cy="120" r="40" fill="#ffd700" opacity="0.5"/>
        <path d="M 150 300 L 200 240 L 250 300" fill="#8b6914"/>
        <path d="M 300 300 L 360 230 L 420 300" fill="#996515"/>
        <path d="M 250 300 L 280 260 L 310 300" fill="#a07818"/>
        <rect x="440" y="250" width="18" height="50" fill="#5d4037"/>
        <ellipse cx="449" cy="240" rx="30" ry="18" fill="#4caf50"/>
        <ellipse cx="449" cy="230" rx="20" ry="12" fill="#66bb6a"/>
        <rect x="130" y="270" width="12" height="30" fill="#5d4037"/>
        <ellipse cx="136" cy="265" rx="18" ry="12" fill="#388e3c"/>
    `, '#ff8c00', '#e65100'),

    dune: generateScene(`
        <path d="M 0 280 Q 100 250 200 265 Q 300 280 400 260 Q 500 245 600 270" fill="#d4a437"/>
        <path d="M 0 310 Q 150 280 300 300 Q 450 285 600 305" fill="#c8961e"/>
        <path d="M 0 340 Q 200 310 400 330 Q 500 320 600 340" fill="#b8860b"/>
        <circle cx="300" cy="80" r="45" fill="white" opacity="0.8"/>
        <circle cx="300" cy="80" r="35" fill="#f5f5f5" opacity="0.5"/>
        <path d="M 250 300 Q 280 290 310 300 Q 340 310 370 300" fill="none" stroke="#8d6e63" stroke-width="3"/>
        <path d="M 260 290 L 255 270" stroke="#d4a437" stroke-width="2" opacity="0.5"/>
        <path d="M 340 285 L 345 265" stroke="#d4a437" stroke-width="2" opacity="0.5"/>
        <circle cx="300" cy="330" r="25" fill="#5d4037" opacity="0.4"/>
        <path d="M 280 325 Q 300 345 320 325" fill="none" stroke="#3e2723" stroke-width="4"/>
        <path d="M 285 330 Q 300 350 315 330" fill="none" stroke="#4e342e" stroke-width="2"/>
    `, '#ff8c00', '#e65100'),

    avatar: generateScene(`
        <circle cx="300" cy="180" r="50" fill="#1565c0"/>
        <circle cx="300" cy="180" r="42" fill="#1976d2" opacity="0.5"/>
        <circle cx="280" cy="170" r="14" fill="#ffd700"/>
        <circle cx="320" cy="170" r="14" fill="#ffd700"/>
        <circle cx="280" cy="170" r="6" fill="#333"/>
        <circle cx="320" cy="170" r="6" fill="#333"/>
        <path d="M 255 135 L 245 105" stroke="#1565c0" stroke-width="5"/>
        <path d="M 345 135 L 355 105" stroke="#1565c0" stroke-width="5"/>
        <ellipse cx="300" cy="200" rx="15" ry="8" fill="#0d47a1"/>
        <circle cx="270" cy="210" r="4" fill="#69f0ae" opacity="0.8"/>
        <circle cx="295" cy="220" r="3" fill="#69f0ae" opacity="0.7"/>
        <circle cx="320" cy="215" r="4" fill="#69f0ae" opacity="0.8"/>
        <circle cx="285" cy="195" r="2" fill="#69f0ae" opacity="0.6"/>
        <circle cx="310" cy="200" r="2" fill="#69f0ae" opacity="0.6"/>
        <path d="M 280 240 Q 300 250 320 240" fill="none" stroke="#69f0ae" stroke-width="1.5" opacity="0.5"/>
    `, '#1b5e20', '#004d40'),

    darkKnight: generateScene(`
        <rect x="100" y="310" width="400" height="90" fill="#333"/>
        <rect x="130" y="220" width="50" height="90" fill="#424242"/>
        <rect x="200" y="180" width="60" height="130" fill="#444"/>
        <rect x="300" y="150" width="70" height="160" fill="#4a4a4a"/>
        <rect x="400" y="200" width="45" height="110" fill="#424242"/>
        <rect x="460" y="240" width="35" height="70" fill="#3a3a3a"/>
        <circle cx="300" cy="90" r="45" fill="#ffd700" opacity="0.8"/>
        <circle cx="300" cy="90" r="35" fill="#ffab00" opacity="0.5"/>
        <path d="M 270 90 Q 280 75 290 82 Q 300 70 310 82 Q 320 75 330 90 Q 320 95 310 92 Q 300 100 290 92 Q 280 95 270 90" fill="#333"/>
        <rect x="150" y="310" width="300" height="5" fill="#ffd700" opacity="0.2"/>
    `, '#1a1a2e', '#0d1b2a'),

    fightClub: generateScene(`
        <circle cx="300" cy="200" r="80" fill="#f5f5f5" opacity="0.05"/>
        <rect x="200" y="140" width="200" height="130" fill="none" stroke="#c62828" stroke-width="5" rx="5"/>
        <rect x="205" y="145" width="190" height="120" fill="none" stroke="#c62828" stroke-width="2" rx="3" opacity="0.5"/>
        <line x1="200" y1="230" x2="400" y2="230" stroke="#c62828" stroke-width="3"/>
        <line x1="200" y1="175" x2="400" y2="175" stroke="#c62828" stroke-width="1" opacity="0.5"/>
        <circle cx="300" cy="310" r="25" fill="#f5f5f5" opacity="0.08"/>
        <circle cx="300" cy="310" r="15" fill="#f5f5f5" opacity="0.05"/>
        <rect x="255" y="290" width="90" height="3" fill="#c62828" opacity="0.3"/>
        <circle cx="230" cy="120" r="3" fill="#c62828" opacity="0.4"/>
        <circle cx="370" cy="125" r="2" fill="#c62828" opacity="0.3"/>
    `, '#1a1a1a', '#2d2d2d'),

    shining: generateScene(`
        <rect x="150" y="120" width="300" height="230" fill="#5d4037"/>
        <rect x="155" y="125" width="290" height="220" fill="#4e342e"/>
        <rect x="235" y="140" width="130" height="190" fill="#8d6e63"/>
        <rect x="240" y="145" width="120" height="180" fill="#3e2723"/>
        <circle cx="300" cy="250" r="10" fill="#ffd700"/>
        <circle cx="300" cy="250" r="5" fill="#ff8c00"/>
        <rect x="150" y="345" width="300" height="15" fill="#795548"/>
        <rect x="160" y="130" width="60" height="3" fill="#6d4c41"/>
        <rect x="380" y="130" width="60" height="3" fill="#6d4c41"/>
        <rect x="160" y="180" width="60" height="3" fill="#6d4c41"/>
        <rect x="380" y="180" width="60" height="3" fill="#6d4c41"/>
        <rect x="270" y="320" width="60" height="5" fill="#6d4c41"/>
    `, '#1a0000', '#330000'),

    leon: generateScene(`
        <circle cx="300" cy="170" r="50" fill="#f5f5f5" opacity="0.05"/>
        <circle cx="300" cy="170" r="42" fill="none" stroke="#333" stroke-width="4"/>
        <circle cx="300" cy="170" r="32" fill="none" stroke="#424242" stroke-width="3"/>
        <circle cx="300" cy="170" r="22" fill="none" stroke="#333" stroke-width="2"/>
        <circle cx="300" cy="170" r="12" fill="none" stroke="#424242" stroke-width="1.5"/>
        <circle cx="300" cy="170" r="4" fill="#333"/>
        <line x1="300" y1="125" x2="300" y2="135" stroke="#333" stroke-width="1.5"/>
        <line x1="300" y1="205" x2="300" y2="215" stroke="#333" stroke-width="1.5"/>
        <line x1="255" y1="170" x2="265" y2="170" stroke="#333" stroke-width="1.5"/>
        <line x1="335" y1="170" x2="345" y2="170" stroke="#333" stroke-width="1.5"/>
        <rect x="240" y="280" width="120" height="70" fill="#33691e" rx="3"/>
        <ellipse cx="265" cy="275" rx="22" ry="12" fill="#4caf50"/>
        <ellipse cx="300" cy="270" rx="20" ry="14" fill="#66bb6a"/>
        <ellipse cx="335" cy="275" rx="22" ry="12" fill="#4caf50"/>
        <ellipse cx="280" cy="265" rx="15" ry="8" fill="#81c784"/>
        <ellipse cx="320" cy="265" rx="15" ry="8" fill="#81c784"/>
    `, '#f5f5f5', '#e0e0e0'),

    pulpFiction: generateScene(`
        <rect x="200" y="180" width="200" height="130" fill="#333" rx="8"/>
        <rect x="205" y="185" width="190" height="80" fill="#1a1a1a" rx="5"/>
        <rect x="210" y="190" width="180" height="70" fill="#212121"/>
        <rect x="240" y="230" width="120" height="40" fill="#f9a825" rx="4"/>
        <rect x="245" y="235" width="110" height="30" fill="#f57f17" rx="3"/>
        <rect x="340" y="275" width="50" height="6" fill="#f9a825" rx="2"/>
        <rect x="346" y="271" width="6" height="14" fill="#f9a825"/>
        <rect x="200" y="310" width="200" height="8" fill="#424242" rx="2"/>
        <circle cx="220" cy="170" r="4" fill="#f9a825" opacity="0.5"/>
        <circle cx="380" cy="170" r="3" fill="#f9a825" opacity="0.4"/>
    `, '#c62828', '#8b0000'),

    joker: generateScene(`
        <circle cx="300" cy="180" r="60" fill="white"/>
        <circle cx="300" cy="180" r="55" fill="#f5f5f5"/>
        <path d="M 255 205 Q 300 260 345 205" fill="#c62828"/>
        <path d="M 260 208 Q 300 250 340 208" fill="#b71c1c"/>
        <circle cx="275" cy="170" r="16" fill="#1a237e"/>
        <circle cx="325" cy="170" r="16" fill="#1a237e"/>
        <circle cx="275" cy="168" r="8" fill="#0d1b6e"/>
        <circle cx="325" cy="168" r="8" fill="#0d1b6e"/>
        <path d="M 245 150 L 285 163" stroke="#1a237e" stroke-width="5" stroke-linecap="round"/>
        <path d="M 355 150 L 315 163" stroke="#1a237e" stroke-width="5" stroke-linecap="round"/>
        <circle cx="255" cy="145" r="5" fill="#c62828"/>
        <circle cx="345" cy="145" r="5" fill="#c62828"/>
        <path d="M 260 133 Q 255 120 265 125" fill="none" stroke="#c62828" stroke-width="2"/>
        <path d="M 340 133 Q 345 120 335 125" fill="none" stroke="#c62828" stroke-width="2"/>
    `, '#4caf50', '#1b5e20'),

    spiderman: generateScene(`
        <circle cx="300" cy="200" r="75" fill="#c62828"/>
        <circle cx="300" cy="200" r="70" fill="#b71c1c"/>
        <line x1="300" y1="130" x2="300" y2="270" stroke="#1a1a1a" stroke-width="2"/>
        <line x1="230" y1="200" x2="370" y2="200" stroke="#1a1a1a" stroke-width="2"/>
        <path d="M 300 130 Q 260 155 240 180 Q 230 195 230 200" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
        <path d="M 300 130 Q 340 155 360 180 Q 370 195 370 200" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
        <path d="M 300 270 Q 260 250 240 220 Q 230 205 230 200" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
        <path d="M 300 270 Q 340 250 360 220 Q 370 205 370 200" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>
        <ellipse cx="270" cy="190" rx="22" ry="28" fill="white"/>
        <ellipse cx="330" cy="190" rx="22" ry="28" fill="white"/>
        <ellipse cx="270" cy="190" rx="18" ry="24" fill="#e0e0e0" opacity="0.3"/>
        <ellipse cx="330" cy="190" rx="18" ry="24" fill="#e0e0e0" opacity="0.3"/>
    `, '#1565c0', '#0d47a1'),

    kingsman: generateScene(`
        <circle cx="300" cy="180" r="55" fill="none" stroke="#333" stroke-width="4"/>
        <circle cx="300" cy="180" r="50" fill="none" stroke="#424242" stroke-width="2"/>
        <circle cx="300" cy="180" r="45" fill="none" stroke="#333" stroke-width="1"/>
        <line x1="250" y1="180" x2="350" y2="180" stroke="#333" stroke-width="3"/>
        <line x1="300" y1="130" x2="300" y2="230" stroke="#333" stroke-width="1" opacity="0.5"/>
        <circle cx="300" cy="180" r="4" fill="#333"/>
        <rect x="275" y="280" width="50" height="70" fill="#1a1a1a" rx="8"/>
        <rect x="280" y="285" width="40" height="60" fill="#212121" rx="5"/>
        <rect x="293" y="265" width="14" height="20" fill="#333" rx="3"/>
        <rect x="290" y="260" width="20" height="5" fill="#424242" rx="2"/>
        <circle cx="300" cy="310" r="3" fill="#ffd700"/>
    `, '#263238', '#37474f'),

    hunger_games: generateScene(`
        <circle cx="300" cy="200" r="85" fill="none" stroke="#ffd700" stroke-width="2" opacity="0.3"/>
        <circle cx="300" cy="200" r="70" fill="none" stroke="#ffd700" stroke-width="4"/>
        <circle cx="300" cy="200" r="55" fill="none" stroke="#ffab00" stroke-width="2" opacity="0.5"/>
        <polygon points="300,135 312,170 350,175 320,200 330,235 300,215 270,235 280,200 250,175 288,170" fill="#ffd700"/>
        <polygon points="300,145 310,172 340,176 316,198 324,225 300,210 276,225 284,198 260,176 290,172" fill="#ffab00" opacity="0.5"/>
        <path d="M 275 260 Q 300 290 325 260" fill="none" stroke="#ffd700" stroke-width="4"/>
        <path d="M 280 255 Q 300 280 320 255" fill="none" stroke="#ffab00" stroke-width="2" opacity="0.6"/>
        <circle cx="300" cy="200" r="10" fill="#ffd700" opacity="0.3"/>
    `, '#1a1a1a', '#333'),

    alien: generateScene(`
        <ellipse cx="300" cy="160" rx="30" ry="70" fill="#212121"/>
        <ellipse cx="300" cy="130" rx="22" ry="45" fill="#1a1a1a"/>
        <ellipse cx="300" cy="100" rx="15" ry="25" fill="#2d2d2d"/>
        <rect x="275" y="225" width="50" height="90" fill="#1a1a1a" rx="5"/>
        <path d="M 275 250 L 245 285" stroke="#2d2d2d" stroke-width="6" stroke-linecap="round"/>
        <path d="M 325 250 L 355 285" stroke="#2d2d2d" stroke-width="6" stroke-linecap="round"/>
        <circle cx="300" cy="195" r="4" fill="#76ff03"/>
        <circle cx="288" cy="190" r="3" fill="#76ff03" opacity="0.7"/>
        <circle cx="312" cy="190" r="3" fill="#76ff03" opacity="0.7"/>
        <circle cx="295" cy="200" r="2" fill="#76ff03" opacity="0.5"/>
        <circle cx="305" cy="200" r="2" fill="#76ff03" opacity="0.5"/>
        <path d="M 275 160 Q 260 140 270 120" fill="none" stroke="#333" stroke-width="3"/>
        <path d="M 325 160 Q 340 140 330 120" fill="none" stroke="#333" stroke-width="3"/>
    `, '#263238', '#1a1a2e'),

    exorciste: generateScene(`
        <rect x="240" y="80" width="120" height="300" fill="#333"/>
        <rect x="250" y="90" width="100" height="280" fill="#1a1a1a"/>
        <rect x="280" y="80" width="40" height="300" fill="#444" opacity="0.4"/>
        <rect x="240" y="190" width="120" height="30" fill="#444" opacity="0.4"/>
        <rect x="255" y="185" width="90" height="3" fill="#555"/>
        <rect x="255" y="225" width="90" height="3" fill="#555"/>
        <circle cx="300" cy="60" r="25" fill="#ffd700" opacity="0.25"/>
        <circle cx="300" cy="60" r="15" fill="#ffd700" opacity="0.15"/>
        <circle cx="300" cy="60" r="8" fill="#ffd700" opacity="0.1"/>
        <path d="M 260 330 L 260 370" stroke="#333" stroke-width="2"/>
        <path d="M 340 330 L 340 370" stroke="#333" stroke-width="2"/>
        <rect x="245" y="365" width="110" height="10" fill="#333"/>
    `, '#000000', '#1a1a1a'),

    ET: generateScene(`
        <circle cx="300" cy="190" r="45" fill="#8d6e63"/>
        <ellipse cx="300" cy="165" rx="30" ry="20" fill="#795548"/>
        <ellipse cx="300" cy="155" rx="22" ry="12" fill="#6d4c41"/>
        <circle cx="280" cy="175" r="11" fill="#64b5f6"/>
        <circle cx="320" cy="175" r="11" fill="#64b5f6"/>
        <circle cx="280" cy="175" r="5" fill="#1565c0"/>
        <circle cx="320" cy="175" r="5" fill="#1565c0"/>
        <path d="M 290 200 Q 300 208 310 200" fill="none" stroke="#5d4037" stroke-width="1.5"/>
        <rect x="290" y="230" width="20" height="50" fill="#6d4c41" rx="5"/>
        <path d="M 280 250 L 260 270" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/>
        <circle cx="255" cy="275" r="15" fill="#ff5722" opacity="0.8"/>
        <circle cx="255" cy="275" r="10" fill="#ff8a65" opacity="0.9"/>
        <circle cx="255" cy="275" r="5" fill="white" opacity="0.7"/>
        <circle cx="220" cy="290" r="3" fill="#ff5722" opacity="0.4"/>
        <circle cx="240" cy="295" r="2" fill="#ff5722" opacity="0.3"/>
    `, '#1a237e', '#0d1b2a'),

    hook: generateScene(`
        <path d="M 300 120 Q 340 180 320 240 Q 300 300 330 340" fill="none" stroke="#bdbdbd" stroke-width="8"/>
        <path d="M 302 122 Q 338 180 318 238 Q 298 298 328 338" fill="none" stroke="#9e9e9e" stroke-width="4"/>
        <circle cx="335" cy="350" r="18" fill="none" stroke="#bdbdbd" stroke-width="5"/>
        <path d="M 335 332 Q 350 340 345 355" fill="none" stroke="#bdbdbd" stroke-width="4"/>
        <rect x="278" y="70" width="44" height="55" fill="#8d6e63" rx="3"/>
        <rect x="275" y="65" width="50" height="12" fill="#ffd700"/>
        <rect x="280" y="55" width="40" height="12" fill="#c62828"/>
        <circle cx="300" cy="45" r="8" fill="#ffd700"/>
        <rect x="295" y="125" width="10" height="15" fill="#e0e0e0"/>
        <circle cx="285" cy="90" r="3" fill="#ffd700" opacity="0.6"/>
        <circle cx="315" cy="88" r="3" fill="#ffd700" opacity="0.6"/>
    `, '#c62828', '#8b0000'),

    // Scènes supplémentaires Séries
    narcos: generateScene(`
        <ellipse cx="300" cy="200" rx="75" ry="50" fill="#4caf50"/>
        <ellipse cx="300" cy="200" rx="60" ry="38" fill="#66bb6a"/>
        <ellipse cx="300" cy="200" rx="45" ry="26" fill="#81c784"/>
        <line x1="260" y1="200" x2="340" y2="200" stroke="#1b5e20" stroke-width="2"/>
        <line x1="300" y1="160" x2="300" y2="240" stroke="#1b5e20" stroke-width="2"/>
        <line x1="265" y1="175" x2="335" y2="225" stroke="#1b5e20" stroke-width="1" opacity="0.5"/>
        <line x1="335" y1="175" x2="265" y2="225" stroke="#1b5e20" stroke-width="1" opacity="0.5"/>
        <circle cx="300" cy="200" r="8" fill="#33691e"/>
        <rect x="220" y="290" width="160" height="40" fill="#212121" rx="3"/>
        <rect x="225" y="295" width="150" height="30" fill="#1a1a1a" rx="2"/>
        <rect x="240" y="300" width="120" height="20" fill="#333" rx="2"/>
    `, '#1a1a1a', '#333'),

    vikings: generateScene(`
        <ellipse cx="300" cy="200" rx="55" ry="65" fill="#9e9e9e"/>
        <ellipse cx="300" cy="200" rx="50" ry="58" fill="#757575"/>
        <rect x="245" y="180" width="110" height="10" fill="#bdbdbd"/>
        <rect x="240" y="175" width="120" height="5" fill="#e0e0e0"/>
        <polygon points="255,175 270,125 275,175" fill="#9e9e9e"/>
        <polygon points="325,175 330,125 340,175" fill="#9e9e9e"/>
        <polygon points="260,125 270,100 280,125" fill="#bdbdbd"/>
        <polygon points="320,125 330,100 340,125" fill="#bdbdbd"/>
        <rect x="295" y="90" width="10" height="85" fill="#666"/>
        <circle cx="300" cy="85" r="8" fill="#bdbdbd"/>
        <circle cx="285" cy="215" r="10" fill="#212121"/>
        <circle cx="315" cy="215" r="10" fill="#212121"/>
        <rect x="280" y="240" width="40" height="15" fill="#9e9e9e" rx="3"/>
    `, '#5d4037', '#3e2723'),

    witcher: generateScene(`
        <circle cx="300" cy="200" r="60" fill="none" stroke="#bdbdbd" stroke-width="4"/>
        <circle cx="300" cy="200" r="50" fill="none" stroke="#9e9e9e" stroke-width="2"/>
        <polygon points="300,145 318,180 355,185 328,210 335,248 300,228 265,248 272,210 245,185 282,180" fill="none" stroke="#bdbdbd" stroke-width="3"/>
        <polygon points="300,155 314,180 343,184 322,205 327,235 300,220 273,235 278,205 257,184 286,180" fill="none" stroke="#9e9e9e" stroke-width="1.5" opacity="0.5"/>
        <circle cx="300" cy="200" r="25" fill="none" stroke="#bdbdbd" stroke-width="2"/>
        <circle cx="300" cy="200" r="15" fill="none" stroke="#9e9e9e" stroke-width="1.5"/>
        <circle cx="300" cy="200" r="6" fill="#bdbdbd"/>
        <line x1="300" y1="175" x2="300" y2="186" stroke="#bdbdbd" stroke-width="1.5"/>
        <line x1="300" y1="214" x2="300" y2="225" stroke="#bdbdbd" stroke-width="1.5"/>
        <line x1="276" y1="200" x2="285" y2="200" stroke="#bdbdbd" stroke-width="1.5"/>
        <line x1="315" y1="200" x2="324" y2="200" stroke="#bdbdbd" stroke-width="1.5"/>
    `, '#1a1a1a', '#2d2d2d'),

    ozark: generateScene(`
        <rect x="100" y="250" width="400" height="150" fill="#1565c0" opacity="0.4"/>
        <path d="M 100 250 Q 200 220 300 240 Q 400 260 500 230" fill="#1b5e20"/>
        <path d="M 100 260 Q 250 230 350 250 Q 450 270 550 240" fill="#2e7d32" opacity="0.8"/>
        <rect x="270" y="180" width="60" height="70" fill="#5d4037" rx="2"/>
        <rect x="275" y="165" width="50" height="20" fill="#795548"/>
        <polygon points="265,165 300,140 335,165" fill="#8d6e63"/>
        <rect x="285" y="210" width="30" height="40" fill="#3e2723"/>
        <rect x="350" y="200" width="40" height="50" fill="#4e342e"/>
        <rect x="345" y="190" width="50" height="15" fill="#6d4c41"/>
        <circle cx="300" cy="100" r="30" fill="#ffd700" opacity="0.2"/>
        <circle cx="300" cy="100" r="20" fill="#ffd700" opacity="0.15"/>
        <path d="M 150 380 Q 250 360 350 375 Q 450 390 550 370" fill="#0d47a1" opacity="0.3"/>
    `, '#0d47a1', '#003366'),

    mandalorian: generateScene(`
        <ellipse cx="300" cy="190" rx="60" ry="72" fill="#616161"/>
        <ellipse cx="300" cy="185" rx="55" ry="65" fill="#757575"/>
        <rect x="250" y="175" width="100" height="8" fill="#424242"/>
        <polygon points="250,183 260,260 340,260 350,183" fill="#9e9e9e"/>
        <rect x="265" y="260" width="70" height="25" fill="#757575" rx="3"/>
        <ellipse cx="300" cy="200" rx="45" ry="22" fill="#333" opacity="0.6"/>
        <rect x="280" y="265" width="40" height="8" fill="#424242"/>
        <path d="M 250 183 Q 240 175 245 165" fill="none" stroke="#616161" stroke-width="3"/>
        <path d="M 350 183 Q 360 175 355 165" fill="none" stroke="#616161" stroke-width="3"/>
        <rect x="285" y="100" width="30" height="75" fill="#616161"/>
        <ellipse cx="300" cy="95" rx="20" ry="8" fill="#757575"/>
    `, '#5d4037', '#3e2723'),

    lastOfUs: generateScene(`
        <circle cx="300" cy="200" r="70" fill="#4caf50" opacity="0.2"/>
        <circle cx="300" cy="200" r="55" fill="#4caf50" opacity="0.15"/>
        <path d="M 260 150 Q 270 130 290 140 Q 310 125 320 140 Q 340 130 345 155 Q 350 175 340 195 Q 330 215 310 210 Q 290 220 275 210 Q 255 200 250 180 Q 248 160 260 150" fill="#66bb6a" opacity="0.5"/>
        <path d="M 270 160 Q 280 145 295 152 Q 310 140 320 155 Q 330 148 332 165 Q 335 180 325 195 Q 315 205 300 200 Q 280 208 270 195 Q 260 180 265 168 Z" fill="#81c784" opacity="0.4"/>
        <circle cx="300" cy="180" r="22" fill="none" stroke="#ff5722" stroke-width="4"/>
        <circle cx="300" cy="180" r="15" fill="none" stroke="#ff5722" stroke-width="2" opacity="0.6"/>
        <path d="M 285 180 L 295 175 L 295 185 Z" fill="#ff5722" opacity="0.8"/>
        <rect x="275" y="265" width="50" height="70" fill="#795548" rx="3"/>
        <rect x="280" y="270" width="40" height="60" fill="#5d4037" rx="2"/>
    `, '#263238', '#1a1a1a'),

    dark: generateScene(`
        <rect x="210" y="130" width="180" height="230" fill="#333" rx="8"/>
        <rect x="215" y="135" width="170" height="220" fill="#212121" rx="5"/>
        <circle cx="300" cy="250" r="48" fill="#1a1a1a"/>
        <circle cx="300" cy="250" r="42" fill="none" stroke="#ffd700" stroke-width="2.5"/>
        <circle cx="300" cy="250" r="35" fill="none" stroke="#ffd700" stroke-width="1" opacity="0.5"/>
        <line x1="300" y1="215" x2="300" y2="250" stroke="#ffd700" stroke-width="2.5"/>
        <line x1="300" y1="250" x2="322" y2="268" stroke="#ffd700" stroke-width="2"/>
        <circle cx="300" cy="250" r="4" fill="#ffd700"/>
        <circle cx="300" cy="215" r="2" fill="#ffd700"/>
        <circle cx="322" cy="268" r="2" fill="#ffd700"/>
        <path d="M 260 170 Q 300 155 340 170" fill="none" stroke="#ffd700" stroke-width="1.5" opacity="0.4"/>
        <circle cx="280" cy="170" r="3" fill="#ffd700" opacity="0.5"/>
        <circle cx="320" cy="170" r="3" fill="#ffd700" opacity="0.5"/>
    `, '#000000', '#1a0a00'),

    chernobyl: generateScene(`
        <polygon points="300,80 275,260 325,260" fill="#9e9e9e"/>
        <polygon points="300,90 280,250 320,250" fill="#bdbdbd" opacity="0.5"/>
        <rect x="250" y="255" width="100" height="50" fill="#757575"/>
        <rect x="255" y="260" width="90" height="40" fill="#616161"/>
        <rect x="230" y="300" width="140" height="25" fill="#888"/>
        <rect x="235" y="305" width="130" height="15" fill="#666"/>
        <circle cx="300" cy="130" r="15" fill="#ffd700" opacity="0.4"/>
        <circle cx="300" cy="130" r="25" fill="#ffd700" opacity="0.2"/>
        <circle cx="300" cy="130" r="38" fill="#ffd700" opacity="0.1"/>
        <circle cx="300" cy="130" r="55" fill="#ffd700" opacity="0.05"/>
        <path d="M 290 180 L 295 190 L 285 190 Z" fill="#ffd700" opacity="0.3"/>
        <path d="M 310 180 L 315 190 L 305 190 Z" fill="#ffd700" opacity="0.3"/>
        <rect x="295" y="60" width="10" height="25" fill="#c62828"/>
    `, '#4a4a00', '#1a1a00'),

    lupin: generateScene(`
        <ellipse cx="300" cy="155" rx="50" ry="22" fill="#1a1a1a"/>
        <rect x="250" y="150" width="100" height="12" fill="#333"/>
        <rect x="255" y="143" width="90" height="10" fill="#212121"/>
        <rect x="250" y="190" width="100" height="100" fill="#1a1a1a" rx="5"/>
        <rect x="255" y="195" width="90" height="90" fill="#212121" rx="3"/>
        <rect x="285" y="270" width="30" height="8" fill="#c62828" rx="2"/>
        <circle cx="270" cy="225" r="18" fill="white" opacity="0.95"/>
        <circle cx="330" cy="225" r="18" fill="white" opacity="0.95"/>
        <circle cx="270" cy="225" r="12" fill="#e0e0e0"/>
        <circle cx="330" cy="225" r="12" fill="#e0e0e0"/>
        <circle cx="270" cy="225" r="6" fill="#333"/>
        <circle cx="330" cy="225" r="6" fill="#333"/>
        <line x1="288" y1="225" x2="312" y2="225" stroke="#333" stroke-width="2"/>
        <path d="M 280 250 Q 300 260 320 250" fill="none" stroke="#333" stroke-width="1.5"/>
    `, '#f5f5f5', '#e0e0e0'),

    bridgerton: generateScene(`
        <rect x="180" y="130" width="240" height="230" fill="#fff8e1" rx="12"/>
        <rect x="185" y="135" width="230" height="220" fill="#fffde7" rx="10"/>
        <path d="M 180 130 Q 300 80 420 130" fill="#f8bbd0"/>
        <path d="M 185 135 Q 300 90 415 135" fill="#fce4ec" opacity="0.5"/>
        <circle cx="240" cy="190" r="14" fill="#e91e63" opacity="0.5"/>
        <circle cx="290" cy="175" r="16" fill="#e91e63" opacity="0.6"/>
        <circle cx="340" cy="185" r="13" fill="#e91e63" opacity="0.5"/>
        <circle cx="360" cy="195" r="10" fill="#e91e63" opacity="0.4"/>
        <circle cx="220" cy="200" r="9" fill="#f48fb1" opacity="0.4"/>
        <circle cx="270" cy="220" r="11" fill="#f48fb1" opacity="0.45"/>
        <circle cx="320" cy="215" r="12" fill="#f48fb1" opacity="0.4"/>
        <path d="M 230 280 Q 300 260 370 280" fill="none" stroke="#e91e63" stroke-width="2" opacity="0.4"/>
        <path d="M 250 300 Q 300 285 350 300" fill="none" stroke="#f48fb1" stroke-width="1.5" opacity="0.3"/>
        <circle cx="300" cy="310" r="5" fill="#e91e63" opacity="0.3"/>
    `, '#1a237e', '#311b92'),

    money_heist_kr: generateScene(`
        <ellipse cx="300" cy="195" rx="55" ry="65" fill="white"/>
        <ellipse cx="300" cy="195" rx="50" ry="60" fill="#f5f5f5"/>
        <path d="M 255 155 Q 300 110 345 155" fill="#1a1a1a"/>
        <path d="M 260 158 Q 300 118 340 158" fill="#212121"/>
        <circle cx="280" cy="195" r="8" fill="#333"/>
        <circle cx="320" cy="195" r="8" fill="#333"/>
        <circle cx="280" cy="193" r="3" fill="#1a1a1a"/>
        <circle cx="320" cy="193" r="3" fill="#1a1a1a"/>
        <path d="M 275 225 Q 300 242 325 225" stroke="#333" fill="none" stroke-width="2.5"/>
        <path d="M 280 228 Q 300 238 320 228" stroke="#424242" fill="none" stroke-width="1.5"/>
        <rect x="210" y="270" width="180" height="90" fill="#c62828"/>
        <rect x="215" y="275" width="170" height="80" fill="#b71c1c"/>
        <rect x="220" y="280" width="160" height="5" fill="#8b0000" opacity="0.5"/>
    `, '#c62828', '#8b0000'),

    succession: generateScene(`
        <rect x="200" y="120" width="200" height="250" fill="#37474f" rx="8"/>
        <rect x="205" y="125" width="190" height="240" fill="#263238" rx="5"/>
        <rect x="215" y="140" width="170" height="200" fill="#1a2327" rx="3"/>
        <rect x="225" y="310" width="150" height="8" fill="#ffd700" opacity="0.4"/>
        <circle cx="300" cy="230" r="45" fill="none" stroke="#ffd700" stroke-width="2" opacity="0.3"/>
        <circle cx="300" cy="230" r="30" fill="none" stroke="#ffd700" stroke-width="1" opacity="0.2"/>
        <rect x="270" y="180" width="60" height="80" fill="none" stroke="#ffd700" stroke-width="2" rx="3"/>
        <line x1="270" y1="220" x2="330" y2="220" stroke="#ffd700" stroke-width="1" opacity="0.5"/>
        <line x1="300" y1="180" x2="300" y2="260" stroke="#ffd700" stroke-width="1" opacity="0.5"/>
    `, '#1a1a2e', '#0d1b2a'),

    mercredi: generateScene(`
        <circle cx="300" cy="170" r="45" fill="#f5f5f5"/>
        <circle cx="300" cy="170" r="40" fill="#e8e8e8"/>
        <rect x="250" y="118" width="100" height="35" fill="#1a1a1a"/>
        <path d="M 250 128 L 250 95 L 275 118" fill="#1a1a1a"/>
        <path d="M 350 128 L 350 95 L 325 118" fill="#1a1a1a"/>
        <path d="M 260 130 Q 275 110 280 125" fill="#1a1a1a"/>
        <path d="M 340 130 Q 325 110 320 125" fill="#1a1a1a"/>
        <circle cx="280" cy="175" r="10" fill="#1a1a1a"/>
        <circle cx="320" cy="175" r="10" fill="#1a1a1a"/>
        <circle cx="280" cy="173" r="4" fill="#333"/>
        <circle cx="320" cy="173" r="4" fill="#333"/>
        <path d="M 285 200 L 315 200" stroke="#333" stroke-width="2.5"/>
        <rect x="240" y="215" width="120" height="140" fill="#1a1a1a" rx="3"/>
        <rect x="245" y="220" width="110" height="130" fill="#212121" rx="2"/>
        <rect x="275" y="230" width="50" height="3" fill="#f5f5f5" opacity="0.3"/>
    `, '#4a148c', '#1a0033'),

    arcane: generateScene(`
        <circle cx="230" cy="200" r="50" fill="#2196f3" opacity="0.4"/>
        <circle cx="370" cy="200" r="50" fill="#ff5722" opacity="0.4"/>
        <circle cx="230" cy="200" r="35" fill="#1976d2" opacity="0.3"/>
        <circle cx="370" cy="200" r="35" fill="#e64a19" opacity="0.3"/>
        <rect x="220" y="260" width="160" height="70" fill="none" stroke="#ffd700" stroke-width="3" rx="8"/>
        <rect x="225" y="265" width="150" height="60" fill="none" stroke="#ffab00" stroke-width="1.5" rx="5" opacity="0.5"/>
        <line x1="300" y1="150" x2="300" y2="260" stroke="#ffd700" stroke-width="2.5" stroke-dasharray="8,4"/>
        <circle cx="300" cy="200" r="18" fill="#ffd700" opacity="0.25"/>
        <circle cx="300" cy="200" r="10" fill="#ffd700" opacity="0.15"/>
        <circle cx="230" cy="200" r="5" fill="#64b5f6" opacity="0.6"/>
        <circle cx="370" cy="200" r="5" fill="#ff8a65" opacity="0.6"/>
        <path d="M 250 280 Q 300 270 350 280" fill="none" stroke="#ffd700" stroke-width="1" opacity="0.4"/>
    `, '#1a1a2e', '#1b0033'),

    euphoria: generateScene(`
        <circle cx="300" cy="200" r="75" fill="none" stroke="#e91e63" stroke-width="2" opacity="0.4"/>
        <circle cx="300" cy="200" r="60" fill="none" stroke="#e91e63" stroke-width="3"/>
        <circle cx="300" cy="200" r="45" fill="none" stroke="#9c27b0" stroke-width="2.5"/>
        <circle cx="300" cy="200" r="30" fill="none" stroke="#7b1fa2" stroke-width="2"/>
        <circle cx="300" cy="200" r="15" fill="#e91e63" opacity="0.35"/>
        <circle cx="300" cy="200" r="8" fill="#e91e63" opacity="0.5"/>
        <circle cx="240" cy="145" r="10" fill="#4fc3f7" opacity="0.6"/>
        <circle cx="360" cy="155" r="8" fill="#ffd700" opacity="0.6"/>
        <circle cx="255" cy="265" r="9" fill="#76ff03" opacity="0.5"/>
        <circle cx="350" cy="260" r="7" fill="#ff5722" opacity="0.5"/>
        <circle cx="225" cy="200" r="6" fill="#ffd700" opacity="0.4"/>
        <circle cx="375" cy="195" r="5" fill="#4fc3f7" opacity="0.4"/>
        <path d="M 240 145 Q 260 130 280 145" fill="none" stroke="#4fc3f7" stroke-width="1" opacity="0.3"/>
    `, '#1a0033', '#4a148c'),

    house_dragon: generateScene(`
        <path d="M 220 200 Q 260 120 300 150 Q 340 120 380 200" fill="#b71c1c"/>
        <path d="M 230 195 Q 265 130 300 155 Q 335 130 370 195" fill="#d32f2f" opacity="0.5"/>
        <ellipse cx="300" cy="260" rx="55" ry="35" fill="#333"/>
        <ellipse cx="300" cy="255" rx="48" ry="28" fill="#424242"/>
        <circle cx="275" cy="248" r="10" fill="#ffd700"/>
        <circle cx="325" cy="248" r="10" fill="#ffd700"/>
        <circle cx="275" cy="246" r="5" fill="#ff6600"/>
        <circle cx="325" cy="246" r="5" fill="#ff6600"/>
        <path d="M 220 200 L 185 165 Q 175 155 185 150" fill="none" stroke="#b71c1c" stroke-width="5"/>
        <path d="M 380 200 L 415 165 Q 425 155 415 150" fill="none" stroke="#b71c1c" stroke-width="5"/>
        <path d="M 275 270 Q 300 288 325 270" fill="none" stroke="#ff6600" stroke-width="3"/>
        <path d="M 280 275 Q 300 280 320 275" fill="none" stroke="#ff8c00" stroke-width="1.5" opacity="0.5"/>
        <path d="M 300 170 L 295 160 L 305 160 Z" fill="#b71c1c"/>
    `, '#1a1a1a', '#2d0000'),

    emily_paris: generateScene(`
        <rect x="275" y="80" width="50" height="240" fill="#9e9e9e"/>
        <rect x="270" y="75" width="60" height="8" fill="#bdbdbd"/>
        <rect x="265" y="65" width="70" height="14" fill="#ccc"/>
        <rect x="258" y="55" width="84" height="14" fill="#e0e0e0"/>
        <polygon points="258,55 300,20 342,55" fill="#f5f5f5"/>
        <rect x="280" y="125" width="15" height="20" fill="#fff8e1" opacity="0.6"/>
        <rect x="305" y="125" width="15" height="20" fill="#fff8e1" opacity="0.6"/>
        <rect x="280" y="180" width="15" height="20" fill="#fff8e1" opacity="0.6"/>
        <rect x="305" y="180" width="15" height="20" fill="#fff8e1" opacity="0.6"/>
        <rect x="290" y="280" width="20" height="40" fill="#5d4037"/>
        <rect x="180" y="310" width="240" height="50" fill="#5d4037"/>
        <ellipse cx="300" cy="310" rx="110" ry="15" fill="#4caf50"/>
        <ellipse cx="300" cy="305" rx="80" ry="10" fill="#66bb6a" opacity="0.5"/>
    `, '#ffcdd2', '#f8bbd0'),

    loki: generateScene(`
        <rect x="265" y="90" width="22" height="70" fill="#ffd700"/>
        <rect x="313" y="90" width="22" height="70" fill="#ffd700"/>
        <rect x="260" y="80" width="28" height="15" fill="#ffab00"/>
        <rect x="312" y="80" width="28" height="15" fill="#ffab00"/>
        <path d="M 255 160 Q 300 185 345 160" fill="#ffd700"/>
        <path d="M 260 155 Q 300 178 340 155" fill="#ffab00" opacity="0.5"/>
        <polygon points="276,80 276,55 260,80" fill="#ffd700"/>
        <polygon points="324,80 324,55 340,80" fill="#ffd700"/>
        <circle cx="300" cy="260" r="45" fill="#1b5e20"/>
        <circle cx="300" cy="260" r="38" fill="#2e7d32"/>
        <circle cx="300" cy="260" r="30" fill="#388e3c" opacity="0.5"/>
        <polygon points="300,220 277,280 323,280" fill="#ffd700" opacity="0.4"/>
        <polygon points="300,228 283,275 317,275" fill="#ffd700" opacity="0.3"/>
        <circle cx="300" cy="255" r="5" fill="#ffd700" opacity="0.5"/>
    `, '#1b5e20', '#004d40'),

    alice_borderland: generateScene(`
        <rect x="210" y="130" width="180" height="150" fill="white" rx="8"/>
        <rect x="215" y="135" width="170" height="140" fill="#f5f5f5" rx="5"/>
        <rect x="210" y="125" width="180" height="10" fill="#e0e0e0" rx="4"/>
        <circle cx="250" cy="185" r="6" fill="#c62828"/>
        <circle cx="280" cy="185" r="6" fill="#c62828"/>
        <circle cx="310" cy="185" r="6" fill="#c62828"/>
        <circle cx="340" cy="185" r="6" fill="#c62828"/>
        <circle cx="265" cy="215" r="5" fill="#c62828" opacity="0.6"/>
        <circle cx="295" cy="215" r="5" fill="#c62828" opacity="0.6"/>
        <circle cx="325" cy="215" r="5" fill="#c62828" opacity="0.6"/>
        <rect x="250" y="295" width="100" height="8" fill="#333"/>
        <rect x="260" y="300" width="80" height="15" fill="#1a1a1a"/>
        <path d="M 300 235 L 285 255 L 300 250 L 315 255 Z" fill="#1a1a1a"/>
    `, '#1b5e20', '#004d40'),

    umbrella: generateScene(`
        <path d="M 185 210 Q 250 120 300 130 Q 350 120 415 210" fill="#1565c0"/>
        <path d="M 190 210 Q 250 130 300 138 Q 350 130 410 210" fill="#1976d2" opacity="0.5"/>
        <path d="M 235 210 Q 268 180 300 185 Q 332 180 365 210" fill="#0d47a1" opacity="0.3"/>
        <line x1="185" y1="210" x2="415" y2="210" stroke="#0d47a1" stroke-width="4"/>
        <rect x="296" y="210" width="8" height="110" fill="#5d4037"/>
        <path d="M 304 320 Q 325 340 305 350 Q 295 355 290 345" fill="none" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>
        <circle cx="300" cy="125" r="5" fill="#0d47a1"/>
        <line x1="300" y1="120" x2="300" y2="105" stroke="#0d47a1" stroke-width="3"/>
        <path d="M 220 210 Q 230 195 240 210" fill="none" stroke="#0d47a1" stroke-width="1.5" opacity="0.5"/>
        <path d="M 290 210 Q 300 195 310 210" fill="none" stroke="#0d47a1" stroke-width="1.5" opacity="0.5"/>
        <path d="M 360 210 Q 370 195 380 210" fill="none" stroke="#0d47a1" stroke-width="1.5" opacity="0.5"/>
    `, '#311b92', '#1a0033'),
};


const questions = {
    disney: [
        { image: scenes.roiLion, answer: "Le Roi Lion", choices: ["Le Roi Lion", "Aladdin", "Mulan", "Tarzan"] },
        { image: scenes.reineNeiges, answer: "La Reine des Neiges", choices: ["Raiponce", "La Reine des Neiges", "Vaiana", "Cendrillon"] },
        { image: scenes.toyStory, answer: "Toy Story", choices: ["Cars", "Toy Story", "Monstres et Cie", "Nemo"] },
        { image: scenes.ratatouille, answer: "Ratatouille", choices: ["Ratatouille", "Les Indestructibles", "Wall-E", "Là-Haut"] },
        { image: scenes.aladdin, answer: "Aladdin", choices: ["Peter Pan", "Aladdin", "Hercule", "Pocahontas"] },
        { image: scenes.coco, answer: "Coco", choices: ["Encanto", "Coco", "Luca", "Soul"] },
        { image: scenes.nemo, answer: "Le Monde de Nemo", choices: ["Le Monde de Nemo", "Vaiana", "La Petite Sirène", "Atlantide"] },
        { image: scenes.mulan, answer: "Mulan", choices: ["Pocahontas", "Mulan", "Brave", "Raiponce"] },
        { image: scenes.monstres, answer: "Monstres et Cie", choices: ["Monstres et Cie", "Vice-Versa", "Toy Story 2", "1001 Pattes"] },
        { image: scenes.zootopie, answer: "Zootopie", choices: ["Les Mondes de Ralph", "Zootopie", "Volt", "Robin des Bois"] },
        { image: scenes.vaiana, answer: "Vaiana", choices: ["Vaiana", "La Petite Sirène", "Atlantide", "Le Monde de Nemo"] },
        { image: scenes.raiponce, answer: "Raiponce", choices: ["Raiponce", "Cendrillon", "La Belle au Bois Dormant", "La Reine des Neiges"] },
        { image: scenes.cars, answer: "Cars", choices: ["Cars", "Turbo", "Speed Racer", "Planes"] },
        { image: scenes.walle, answer: "Wall-E", choices: ["Wall-E", "Robots", "Big Hero 6", "Les Indestructibles"] },
        { image: scenes.petiteSirene, answer: "La Petite Sirène", choices: ["La Petite Sirène", "Vaiana", "Le Monde de Nemo", "Atlantide"] },
        { image: scenes.laHaut, answer: "Là-Haut", choices: ["Là-Haut", "Toy Story 3", "Monstres Academy", "Vice-Versa"] },
        { image: scenes.hercule, answer: "Hercule", choices: ["Hercule", "Aladdin", "Tarzan", "Le Bossu de Notre-Dame"] },
        { image: scenes.lilo, answer: "Lilo et Stitch", choices: ["Lilo et Stitch", "Les Indestructibles", "Monstres et Cie", "Zootopie"] },
        { image: scenes.encanto, answer: "Encanto", choices: ["Encanto", "Coco", "Luca", "Vaiana"] },
        { image: scenes.pocahontas, answer: "Pocahontas", choices: ["Pocahontas", "Mulan", "Brave", "Tarzan"] },
        { image: scenes.brave, answer: "Rebelle", choices: ["Rebelle", "Mulan", "Raiponce", "Vaiana"] },
        { image: scenes.bambi, answer: "Bambi", choices: ["Bambi", "Frère des Ours", "Le Roi Lion", "Le Livre de la Jungle"] },
        { image: scenes.pinocchio, answer: "Pinocchio", choices: ["Pinocchio", "Gepetto", "Peter Pan", "Dumbo"] },
        { image: scenes.cendrillon, answer: "Cendrillon", choices: ["Cendrillon", "La Belle au Bois Dormant", "Raiponce", "Blanche-Neige"] },
        { image: scenes.tarzan, answer: "Tarzan", choices: ["Tarzan", "Le Livre de la Jungle", "Frère des Ours", "Pocahontas"] },
        { image: scenes.peterpan, answer: "Peter Pan", choices: ["Peter Pan", "Aladdin", "Robin des Bois", "Pinocchio"] },
        { image: scenes.rebelle, answer: "Rebelle", choices: ["Rebelle", "Mulan", "Pocahontas", "Brave"] },
        { image: scenes.bugs, answer: "1001 Pattes", choices: ["1001 Pattes", "Bee Movie", "Fourmiz", "Monstres et Cie"] },
        { image: scenes.vice_versa, answer: "Vice-Versa", choices: ["Vice-Versa", "Soul", "Là-Haut", "Coco"] },
        { image: scenes.blanche_neige, answer: "Blanche-Neige", choices: ["Blanche-Neige", "Cendrillon", "La Belle au Bois Dormant", "Raiponce"] },
        { image: scenes.beaute_bete, answer: "La Belle et la Bête", choices: ["La Belle et la Bête", "La Petite Sirène", "Cendrillon", "Raiponce"] },
        { image: scenes.roi_lion2, answer: "Le Roi Lion 2", choices: ["Le Roi Lion 2", "Le Roi Lion", "Frère des Ours", "Bambi"] },
        { image: scenes.alicemerveilles, answer: "Alice au Pays des Merveilles", choices: ["Alice au Pays des Merveilles", "Peter Pan", "Pinocchio", "Cendrillon"] },
        { image: scenes.dumbo, answer: "Dumbo", choices: ["Dumbo", "Bambi", "Pinocchio", "Les 101 Dalmatiens"] },
        { image: scenes.jungle_book, answer: "Le Livre de la Jungle", choices: ["Le Livre de la Jungle", "Tarzan", "Bambi", "Frère des Ours"] },
        { image: scenes.fantasia, answer: "Fantasia", choices: ["Fantasia", "Pinocchio", "Dumbo", "Alice au Pays des Merveilles"] },
        { image: scenes.roiLion, answer: "Le Roi Lion", choices: ["Le Roi Lion", "Bambi", "Frère des Ours", "Le Livre de la Jungle"] },
        { image: scenes.toyStory, answer: "Toy Story", choices: ["Toy Story", "Monstres et Cie", "Cars", "Les Indestructibles"] },
        { image: scenes.nemo, answer: "Le Monde de Nemo", choices: ["Le Monde de Nemo", "Le Monde de Dory", "La Petite Sirène", "Vaiana"] },
        { image: scenes.aladdin, answer: "Aladdin", choices: ["Aladdin", "Hercule", "Le Bossu de Notre-Dame", "Pocahontas"] },
        { image: scenes.coco, answer: "Coco", choices: ["Coco", "Soul", "Encanto", "Luca"] },
        { image: scenes.monstres, answer: "Monstres et Cie", choices: ["Monstres et Cie", "Monstres Academy", "Vice-Versa", "1001 Pattes"] },
        { image: scenes.reineNeiges, answer: "La Reine des Neiges", choices: ["La Reine des Neiges", "La Reine des Neiges 2", "Raiponce", "Vaiana"] },
        { image: scenes.mulan, answer: "Mulan", choices: ["Mulan", "Pocahontas", "Rebelle", "Raiponce"] },
        { image: scenes.walle, answer: "Wall-E", choices: ["Wall-E", "Big Hero 6", "Les Indestructibles", "Toy Story"] },
        { image: scenes.ratatouille, answer: "Ratatouille", choices: ["Ratatouille", "Là-Haut", "Soul", "Luca"] },
        { image: scenes.laHaut, answer: "Là-Haut", choices: ["Là-Haut", "Wall-E", "Vice-Versa", "Soul"] },
        { image: scenes.vaiana, answer: "Vaiana", choices: ["Vaiana", "Rebelle", "Mulan", "Pocahontas"] },
        { image: scenes.encanto, answer: "Encanto", choices: ["Encanto", "Coco", "Soul", "Luca"] },
        { image: scenes.hercule, answer: "Hercule", choices: ["Hercule", "Tarzan", "Le Bossu de Notre-Dame", "Aladdin"] },
    ],
    films: [
        { image: scenes.matrix, answer: "Matrix", choices: ["Inception", "Matrix", "Tron", "Blade Runner"] },
        { image: scenes.jurassicPark, answer: "Jurassic Park", choices: ["King Kong", "Jurassic Park", "Godzilla", "Avatar"] },
        { image: scenes.harryPotter, answer: "Harry Potter", choices: ["Le Seigneur des Anneaux", "Harry Potter", "Narnia", "Eragon"] },
        { image: scenes.interstellar, answer: "Interstellar", choices: ["Gravity", "Interstellar", "Seul sur Mars", "Ad Astra"] },
        { image: scenes.starWars, answer: "Star Wars", choices: ["Star Trek", "Star Wars", "Dune", "Battlestar Galactica"] },
        { image: scenes.titanic, answer: "Titanic", choices: ["Titanic", "Pearl Harbor", "Dunkerque", "1917"] },
        { image: scenes.avengers, answer: "Avengers", choices: ["Justice League", "Avengers", "X-Men", "Les Gardiens de la Galaxie"] },
        { image: scenes.seigneurAnneaux, answer: "Le Seigneur des Anneaux", choices: ["Le Hobbit", "Le Seigneur des Anneaux", "Game of Thrones", "Willow"] },
        { image: scenes.inception, answer: "Inception", choices: ["Inception", "Shutter Island", "Tenet", "Memento"] },
        { image: scenes.retourFutur, answer: "Retour vers le Futur", choices: ["Retour vers le Futur", "L'Effet Papillon", "Terminator", "Looper"] },
        { image: scenes.batman, answer: "Batman", choices: ["Batman", "Spider-Man", "Superman", "Iron Man"] },
        { image: scenes.gladiator, answer: "Gladiator", choices: ["Gladiator", "300", "Troie", "Ben-Hur"] },
        { image: scenes.pirates, answer: "Pirates des Caraïbes", choices: ["Pirates des Caraïbes", "Master and Commander", "Barbe Noire", "Sinbad"] },
        { image: scenes.forrestGump, answer: "Forrest Gump", choices: ["Forrest Gump", "Le Terminal", "Philadelphia", "Big"] },
        { image: scenes.dune, answer: "Dune", choices: ["Dune", "Star Wars", "Mad Max", "Blade Runner"] },
        { image: scenes.avatar, answer: "Avatar", choices: ["Avatar", "John Carter", "Valerian", "Star Trek"] },
        { image: scenes.darkKnight, answer: "The Dark Knight", choices: ["The Dark Knight", "Batman Begins", "Joker", "V pour Vendetta"] },
        { image: scenes.fightClub, answer: "Fight Club", choices: ["Fight Club", "Seven", "Gone Girl", "Zodiac"] },
        { image: scenes.shining, answer: "Shining", choices: ["Shining", "Psychose", "L'Exorciste", "Amityville"] },
        { image: scenes.leon, answer: "Léon", choices: ["Léon", "Nikita", "Le Cinquième Élément", "Taken"] },
        { image: scenes.pulpFiction, answer: "Pulp Fiction", choices: ["Pulp Fiction", "Kill Bill", "Reservoir Dogs", "Django Unchained"] },
        { image: scenes.joker, answer: "Joker", choices: ["Joker", "The Dark Knight", "V pour Vendetta", "Ça"] },
        { image: scenes.spiderman, answer: "Spider-Man", choices: ["Spider-Man", "Avengers", "Deadpool", "Ant-Man"] },
        { image: scenes.kingsman, answer: "Kingsman", choices: ["Kingsman", "James Bond", "Mission Impossible", "Jason Bourne"] },
        { image: scenes.hunger_games, answer: "Hunger Games", choices: ["Hunger Games", "Divergente", "Le Labyrinthe", "Battle Royale"] },
        { image: scenes.alien, answer: "Alien", choices: ["Alien", "Predator", "La Chose", "Event Horizon"] },
        { image: scenes.exorciste, answer: "L'Exorciste", choices: ["L'Exorciste", "Shining", "Conjuring", "Insidious"] },
        { image: scenes.ET, answer: "E.T.", choices: ["E.T.", "Rencontres du 3e Type", "Cocoon", "Super 8"] },
        { image: scenes.hook, answer: "Hook", choices: ["Hook", "Peter Pan", "Pirates des Caraïbes", "L'Île au Trésor"] },
        { image: scenes.matrix, answer: "Matrix", choices: ["Matrix", "Dark City", "Minority Report", "eXistenZ"] },
        { image: scenes.harryPotter, answer: "Harry Potter", choices: ["Harry Potter", "Les Animaux Fantastiques", "Percy Jackson", "Narnia"] },
        { image: scenes.starWars, answer: "Star Wars", choices: ["Star Wars", "Star Trek", "Stargate", "Alien"] },
        { image: scenes.avengers, answer: "Avengers", choices: ["Avengers", "Justice League", "Les Gardiens de la Galaxie", "Suicide Squad"] },
        { image: scenes.seigneurAnneaux, answer: "Le Seigneur des Anneaux", choices: ["Le Seigneur des Anneaux", "Le Hobbit", "Willow", "Narnia"] },
        { image: scenes.inception, answer: "Inception", choices: ["Inception", "Tenet", "Matrix", "Dark City"] },
        { image: scenes.titanic, answer: "Titanic", choices: ["Titanic", "Poséidon", "Dunkerque", "Pearl Harbor"] },
        { image: scenes.interstellar, answer: "Interstellar", choices: ["Interstellar", "2001 l'Odyssée de l'Espace", "Gravity", "Arrival"] },
        { image: scenes.jurassicPark, answer: "Jurassic Park", choices: ["Jurassic Park", "Jurassic World", "King Kong", "Godzilla"] },
        { image: scenes.retourFutur, answer: "Retour vers le Futur", choices: ["Retour vers le Futur", "Terminator", "12 Singes", "Looper"] },
        { image: scenes.batman, answer: "Batman", choices: ["Batman", "The Dark Knight Rises", "Batman v Superman", "Joker"] },
        { image: scenes.gladiator, answer: "Gladiator", choices: ["Gladiator", "Spartacus", "300", "Troie"] },
        { image: scenes.pirates, answer: "Pirates des Caraïbes", choices: ["Pirates des Caraïbes", "Hook", "Sinbad", "L'Île au Trésor"] },
        { image: scenes.dune, answer: "Dune", choices: ["Dune", "Interstellar", "Arrival", "Blade Runner 2049"] },
        { image: scenes.avatar, answer: "Avatar", choices: ["Avatar", "Pocahontas version SF", "Valerian", "John Carter"] },
        { image: scenes.shining, answer: "Shining", choices: ["Shining", "Amityville", "Paranormal Activity", "Insidious"] },
        { image: scenes.leon, answer: "Léon", choices: ["Léon", "John Wick", "Hitman", "Le Transporteur"] },
        { image: scenes.pulpFiction, answer: "Pulp Fiction", choices: ["Pulp Fiction", "Snatch", "Lock Stock", "Sin City"] },
        { image: scenes.joker, answer: "Joker", choices: ["Joker", "Split", "Nightcrawler", "Taxi Driver"] },
        { image: scenes.spiderman, answer: "Spider-Man", choices: ["Spider-Man", "Venom", "The Amazing Spider-Man", "Into the Spider-Verse"] },
        { image: scenes.hunger_games, answer: "Hunger Games", choices: ["Hunger Games", "Ready Player One", "Divergente", "Le Labyrinthe"] },
    ],
    series: [
        { image: scenes.strangerThings, answer: "Stranger Things", choices: ["Dark", "Stranger Things", "The OA", "Locke & Key"] },
        { image: scenes.got, answer: "Game of Thrones", choices: ["Vikings", "Game of Thrones", "The Witcher", "House of the Dragon"] },
        { image: scenes.breakingBad, answer: "Breaking Bad", choices: ["Better Call Saul", "Breaking Bad", "Ozark", "Narcos"] },
        { image: scenes.casaPapel, answer: "La Casa de Papel", choices: ["Lupin", "La Casa de Papel", "Vis-à-vis", "Elite"] },
        { image: scenes.friends, answer: "Friends", choices: ["How I Met Your Mother", "Friends", "The Big Bang Theory", "Seinfeld"] },
        { image: scenes.walkingDead, answer: "The Walking Dead", choices: ["Fear the Walking Dead", "The Walking Dead", "Z Nation", "The Last of Us"] },
        { image: scenes.peakyBlinders, answer: "Peaky Blinders", choices: ["Peaky Blinders", "Boardwalk Empire", "Taboo", "Gangs of London"] },
        { image: scenes.squidGame, answer: "Squid Game", choices: ["Alice in Borderland", "Squid Game", "Battle Royale", "3%"] },
        { image: scenes.theOffice, answer: "The Office", choices: ["Parks and Recreation", "The Office", "Brooklyn Nine-Nine", "Community"] },
        { image: scenes.blackMirror, answer: "Black Mirror", choices: ["Westworld", "Black Mirror", "Love Death & Robots", "Electric Dreams"] },
        { image: scenes.narcos, answer: "Narcos", choices: ["Narcos", "Breaking Bad", "Ozark", "El Chapo"] },
        { image: scenes.vikings, answer: "Vikings", choices: ["Vikings", "Game of Thrones", "The Last Kingdom", "Norsemen"] },
        { image: scenes.witcher, answer: "The Witcher", choices: ["The Witcher", "Le Seigneur des Anneaux", "Game of Thrones", "Wheel of Time"] },
        { image: scenes.ozark, answer: "Ozark", choices: ["Ozark", "Breaking Bad", "Better Call Saul", "Narcos"] },
        { image: scenes.mandalorian, answer: "The Mandalorian", choices: ["The Mandalorian", "Star Wars Rebels", "Boba Fett", "Andor"] },
        { image: scenes.lastOfUs, answer: "The Last of Us", choices: ["The Last of Us", "The Walking Dead", "Station Eleven", "28 Days Later"] },
        { image: scenes.dark, answer: "Dark", choices: ["Dark", "Stranger Things", "The OA", "12 Monkeys"] },
        { image: scenes.chernobyl, answer: "Chernobyl", choices: ["Chernobyl", "The 100", "Jericho", "The Rain"] },
        { image: scenes.lupin, answer: "Lupin", choices: ["Lupin", "La Casa de Papel", "Sherlock", "Gentleman Jack"] },
        { image: scenes.bridgerton, answer: "Bridgerton", choices: ["Bridgerton", "Downton Abbey", "The Crown", "Outlander"] },
        { image: scenes.money_heist_kr, answer: "La Casa de Papel Corée", choices: ["La Casa de Papel Corée", "Squid Game", "All of Us Are Dead", "Alice in Borderland"] },
        { image: scenes.succession, answer: "Succession", choices: ["Succession", "Billions", "Industry", "The Morning Show"] },
        { image: scenes.mercredi, answer: "Mercredi", choices: ["Mercredi", "Sabrina", "Buffy", "The Addams Family"] },
        { image: scenes.arcane, answer: "Arcane", choices: ["Arcane", "Castlevania", "Cyberpunk", "Invincible"] },
        { image: scenes.euphoria, answer: "Euphoria", choices: ["Euphoria", "Skins", "13 Reasons Why", "Elite"] },
        { image: scenes.house_dragon, answer: "House of the Dragon", choices: ["House of the Dragon", "Game of Thrones", "Le Seigneur des Anneaux", "The Witcher"] },
        { image: scenes.emily_paris, answer: "Emily in Paris", choices: ["Emily in Paris", "Sex and the City", "Gossip Girl", "Younger"] },
        { image: scenes.loki, answer: "Loki", choices: ["Loki", "WandaVision", "Moon Knight", "Hawkeye"] },
        { image: scenes.alice_borderland, answer: "Alice in Borderland", choices: ["Alice in Borderland", "Squid Game", "3%", "Sweet Home"] },
        { image: scenes.umbrella, answer: "Umbrella Academy", choices: ["Umbrella Academy", "The Boys", "Invincible", "Titans"] },
        { image: scenes.strangerThings, answer: "Stranger Things", choices: ["Stranger Things", "Dark", "The Rain", "Locke & Key"] },
        { image: scenes.got, answer: "Game of Thrones", choices: ["Game of Thrones", "House of the Dragon", "Vikings", "The Witcher"] },
        { image: scenes.breakingBad, answer: "Breaking Bad", choices: ["Breaking Bad", "Better Call Saul", "Ozark", "Weeds"] },
        { image: scenes.casaPapel, answer: "La Casa de Papel", choices: ["La Casa de Papel", "Lupin", "Elite", "Narcos"] },
        { image: scenes.friends, answer: "Friends", choices: ["Friends", "Seinfeld", "The Big Bang Theory", "New Girl"] },
        { image: scenes.walkingDead, answer: "The Walking Dead", choices: ["The Walking Dead", "The Last of Us", "Z Nation", "Fear TWD"] },
        { image: scenes.peakyBlinders, answer: "Peaky Blinders", choices: ["Peaky Blinders", "Gangs of London", "Boardwalk Empire", "Sons of Anarchy"] },
        { image: scenes.squidGame, answer: "Squid Game", choices: ["Squid Game", "Alice in Borderland", "3%", "The Platform"] },
        { image: scenes.blackMirror, answer: "Black Mirror", choices: ["Black Mirror", "Love Death & Robots", "Westworld", "Upload"] },
        { image: scenes.narcos, answer: "Narcos", choices: ["Narcos", "Narcos Mexico", "El Chapo", "ZeroZeroZero"] },
        { image: scenes.mandalorian, answer: "The Mandalorian", choices: ["The Mandalorian", "Obi-Wan Kenobi", "Andor", "Ahsoka"] },
        { image: scenes.lastOfUs, answer: "The Last of Us", choices: ["The Last of Us", "Station Eleven", "The Walking Dead", "Y: The Last Man"] },
        { image: scenes.dark, answer: "Dark", choices: ["Dark", "1899", "Stranger Things", "Devs"] },
        { image: scenes.witcher, answer: "The Witcher", choices: ["The Witcher", "Wheel of Time", "Shadow and Bone", "His Dark Materials"] },
        { image: scenes.mercredi, answer: "Mercredi", choices: ["Mercredi", "Chilling Adventures of Sabrina", "Riverdale", "You"] },
        { image: scenes.arcane, answer: "Arcane", choices: ["Arcane", "Cyberpunk Edgerunners", "Invincible", "Castlevania"] },
        { image: scenes.loki, answer: "Loki", choices: ["Loki", "Moon Knight", "She-Hulk", "Ms. Marvel"] },
        { image: scenes.house_dragon, answer: "House of the Dragon", choices: ["House of the Dragon", "Game of Thrones", "Vikings Valhalla", "The Last Kingdom"] },
        { image: scenes.ozark, answer: "Ozark", choices: ["Ozark", "Better Call Saul", "Breaking Bad", "Fargo"] },
        { image: scenes.umbrella, answer: "Umbrella Academy", choices: ["Umbrella Academy", "Doom Patrol", "The Boys", "Invincible"] },
    ]
};

// ========== VARIABLES DE JEU ==========
let currentCategory = '';
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let totalQuestions = 15;

// ========== CHOIX DU NOMBRE DE QUESTIONS ==========
function setQuestionCount(count) {
    totalQuestions = count;
    document.querySelectorAll('.count-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// ========== NAVIGATION ==========
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function goHome() {
    showScreen('home-screen');
}

// ========== DÉMARRAGE DU JEU ==========
function startGame(category) {
    currentCategory = category;
    currentIndex = 0;
    score = 0;

    // Sélectionner les questions selon la catégorie
    if (category === 'all') {
        const allQuestions = [
            ...questions.disney,
            ...questions.films,
            ...questions.series
        ];
        currentQuestions = shuffleArray(allQuestions).slice(0, totalQuestions);
    } else {
        currentQuestions = shuffleArray([...questions[category]]).slice(0, totalQuestions);
    }

    // Mettre à jour l'interface
    const categoryNames = {
        disney: '🏰 Disney',
        films: '🎥 Films',
        series: '📺 Séries',
        all: '🎲 Toutes'
    };
    document.getElementById('category-badge').textContent = categoryNames[category];
    document.getElementById('total-questions').textContent = currentQuestions.length;

    showScreen('game-screen');
    showQuestion();
}

function retryGame() {
    startGame(currentCategory);
}

// ========== AFFICHAGE DES QUESTIONS ==========
function showQuestion() {
    if (currentIndex >= currentQuestions.length) {
        showResults();
        return;
    }

    const question = currentQuestions[currentIndex];

    // Image
    const img = document.getElementById('game-image');
    img.src = question.image;
    img.alt = "Devine cette image !";

    // Score
    document.getElementById('current-score').textContent = score;

    // Barre de progression
    const progress = ((currentIndex) / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';

    // Choix mélangés
    const shuffledChoices = shuffleArray([...question.choices]);
    const choicesContainer = document.getElementById('choices');
    choicesContainer.innerHTML = '';

    shuffledChoices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice;
        btn.onclick = () => selectAnswer(btn, choice, question.answer);
        choicesContainer.appendChild(btn);
    });

    // Reset feedback
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').style.color = '#fff';
}

// ========== SÉLECTION DE RÉPONSE ==========
function selectAnswer(btn, selected, correct) {
    const allBtns = document.querySelectorAll('.choice-btn');

    // Désactiver tous les boutons
    allBtns.forEach(b => b.classList.add('disabled'));

    if (selected === correct) {
        btn.classList.add('correct');
        score++;
        document.getElementById('current-score').textContent = score;
        document.getElementById('feedback').textContent = '✅ Bravo !';
        document.getElementById('feedback').style.color = '#43e97b';
    } else {
        btn.classList.add('wrong');
        // Montrer la bonne réponse
        allBtns.forEach(b => {
            if (b.textContent === correct) {
                b.classList.add('correct');
            }
        });
        document.getElementById('feedback').textContent = `❌ C'était : ${correct}`;
        document.getElementById('feedback').style.color = '#f5576c';
    }

    // Passer à la question suivante après un délai
    setTimeout(() => {
        currentIndex++;
        showQuestion();
    }, 1800);
}

// ========== RÉSULTATS ==========
function showResults() {
    const percentage = Math.round((score / currentQuestions.length) * 100);

    let emoji, title;
    if (percentage === 100) {
        emoji = '🏆';
        title = 'Parfait ! Tu es un expert !';
    } else if (percentage >= 80) {
        emoji = '🌟';
        title = 'Excellent ! Presque parfait !';
    } else if (percentage >= 60) {
        emoji = '👍';
        title = 'Bien joué !';
    } else if (percentage >= 40) {
        emoji = '🤔';
        title = 'Pas mal, tu peux mieux faire !';
    } else {
        emoji = '😅';
        title = 'Il faut réviser !';
    }

    document.getElementById('result-emoji').textContent = emoji;
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-score').textContent =
        `${score} / ${currentQuestions.length} (${percentage}%)`;

    // Barre de progression à 100%
    document.getElementById('progress-fill').style.width = '100%';

    showScreen('result-screen');
}

// ========== UTILITAIRES ==========
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
