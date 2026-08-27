import { SampleMedicine } from '../types.ts';

// Helper to create cleanly rendered SVG data URLs for sample pharmaceutical items
function createSvgDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_MEDICINES: SampleMedicine[] = [
  {
    id: 'sample-paracetamol',
    name: 'Paracetamol 500mg (Blister Strip)',
    category: 'Analgesic & Antipyretic',
    type: 'strip',
    description: 'Standard foil blister pack showing 500mg tablets, manufacturer batch & clear text.',
    imageDataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="foil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e2e8f0" />
            <stop offset="30%" stop-color="#cbd5e1" />
            <stop offset="70%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#94a3b8" />
          </linearGradient>
          <filter id="pocketShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.2"/>
          </filter>
        </defs>
        <rect width="600" height="400" fill="#f1f5f9"/>
        <!-- Blister Strip Background -->
        <rect x="50" y="50" width="500" height="300" rx="16" fill="url(#foil)" stroke="#64748b" stroke-width="2"/>
        <line x1="50" y1="200" x2="550" y2="200" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="2"/>
        <line x1="216" y1="50" x2="216" y2="350" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="2"/>
        <line x1="383" y1="50" x2="383" y2="350" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="2"/>
        
        <!-- Blister Pockets (Tablets) -->
        <ellipse cx="133" cy="125" rx="45" ry="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" filter="url(#pocketShadow)"/>
        <ellipse cx="300" cy="125" rx="45" ry="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" filter="url(#pocketShadow)"/>
        <ellipse cx="466" cy="125" rx="45" ry="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" filter="url(#pocketShadow)"/>
        <ellipse cx="133" cy="275" rx="45" ry="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" filter="url(#pocketShadow)"/>
        <ellipse cx="300" cy="275" rx="45" ry="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" filter="url(#pocketShadow)"/>
        <ellipse cx="466" cy="275" rx="45" ry="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" filter="url(#pocketShadow)"/>

        <!-- Pill Imprints -->
        <line x1="105" y1="125" x2="161" y2="125" stroke="#94a3b8" stroke-width="2"/>
        <line x1="272" y1="125" x2="328" y2="125" stroke="#94a3b8" stroke-width="2"/>
        <line x1="438" y1="125" x2="494" y2="125" stroke="#94a3b8" stroke-width="2"/>
        <line x1="105" y1="275" x2="161" y2="275" stroke="#94a3b8" stroke-width="2"/>
        <line x1="272" y1="275" x2="328" y2="275" stroke="#94a3b8" stroke-width="2"/>
        <line x1="438" y1="275" x2="494" y2="275" stroke="#94a3b8" stroke-width="2"/>

        <!-- Foil Imprint Text -->
        <text x="65" y="75" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">PARACETAMOL TABLETS IP 500mg</text>
        <text x="65" y="92" font-family="sans-serif" font-size="10" fill="#475569">Each uncoated tablet contains: Paracetamol IP 500mg</text>
        <text x="65" y="190" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0369a1">OTC • Batch #PC-8842 • Exp: 11/2028</text>
        
        <text x="65" y="225" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">PARACETAMOL TABLETS IP 500mg</text>
        <text x="65" y="242" font-family="sans-serif" font-size="10" fill="#475569">Mfg Lic No: 28/UA/2019 • Apex Pharma Labs</text>
        <text x="65" y="340" font-family="sans-serif" font-size="10" font-weight="bold" fill="#b91c1c">WARNING: Overdose may cause severe liver damage</text>
      </svg>
    `),
  },
  {
    id: 'sample-amoxicillin',
    name: 'Amoxicillin 250mg/5mL (Oral Suspension Bottle)',
    category: 'Antibiotic (Penicillin)',
    type: 'bottle',
    description: 'Prescription oral antibiotic liquid bottle with detailed dosage label & Rx mark.',
    imageDataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="amberGlass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#78350f" />
            <stop offset="40%" stop-color="#92400e" />
            <stop offset="70%" stop-color="#b45309" />
            <stop offset="100%" stop-color="#78350f" />
          </linearGradient>
          <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="50%" stop-color="#e2e8f0" />
            <stop offset="100%" stop-color="#94a3b8" />
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="#f8fafc"/>
        
        <!-- Bottle Cap -->
        <rect x="250" y="30" width="100" height="45" rx="6" fill="url(#capGrad)" stroke="#64748b" stroke-width="2"/>
        <line x1="260" y1="30" x2="260" y2="75" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="280" y1="30" x2="280" y2="75" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="300" y1="30" x2="300" y2="75" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="320" y1="30" x2="320" y2="75" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="340" y1="30" x2="340" y2="75" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="270" y="75" width="60" height="25" fill="#78350f"/>

        <!-- Bottle Body -->
        <path d="M 220 100 Q 200 130 200 160 L 200 360 Q 200 375 220 375 L 380 375 Q 400 375 400 360 L 400 160 Q 400 130 380 100 Z" fill="url(#amberGlass)" stroke="#451a03" stroke-width="2"/>

        <!-- White Pharmaceutical Label -->
        <rect x="210" y="140" width="180" height="200" rx="4" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
        <rect x="210" y="140" width="180" height="8" fill="#dc2626"/>
        
        <text x="220" y="165" font-family="sans-serif" font-size="16" font-weight="900" fill="#dc2626">Rx ONLY</text>
        <text x="220" y="190" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Amoxicillin</text>
        <text x="220" y="210" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0284c7">for Oral Suspension USP</text>
        <text x="220" y="235" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">250 mg / 5 mL</text>
        <text x="220" y="255" font-family="sans-serif" font-size="9" fill="#64748b">100 mL when reconstituted</text>
        
        <line x1="220" y1="265" x2="380" y2="265" stroke="#cbd5e1" stroke-width="1"/>
        <text x="220" y="280" font-family="sans-serif" font-size="8" fill="#334155">Shake well before using.</text>
        <text x="220" y="293" font-family="sans-serif" font-size="8" fill="#334155">Keep tightly closed in refrigerator.</text>
        <text x="220" y="315" font-family="sans-serif" font-size="8" font-weight="bold" fill="#b91c1c">Penicillin-derived antibiotic.</text>
        <text x="220" y="330" font-family="sans-serif" font-size="7" fill="#64748b">Sandoz Inc. • NDC 0781-6042-46</text>
      </svg>
    `),
  },
  {
    id: 'sample-ibuprofen',
    name: 'Ibuprofen 400mg (Medicine Packaging Box)',
    category: 'NSAID (Anti-inflammatory)',
    type: 'box',
    description: 'Carton box showing trade name, active ingredients, dosage & warnings.',
    imageDataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#f1f5f9" />
          </linearGradient>
          <linearGradient id="blueBanner" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7" />
            <stop offset="100%" stop-color="#0369a1" />
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="#e2e8f0"/>
        
        <!-- 3D Box Perspective -->
        <!-- Front Face -->
        <rect x="120" y="70" width="360" height="260" rx="8" fill="url(#boxGrad)" stroke="#94a3b8" stroke-width="2"/>
        
        <!-- Header Banner -->
        <path d="M 120 78 Q 120 70 128 70 L 472 70 Q 480 70 480 78 L 480 135 L 120 135 Z" fill="url(#blueBanner)"/>
        
        <text x="145" y="105" font-family="sans-serif" font-size="24" font-weight="900" fill="#ffffff" letter-spacing="1">IBUPROFEN</text>
        <text x="145" y="125" font-family="sans-serif" font-size="13" font-weight="bold" fill="#e0f2fe">Film-Coated Tablets • 400 mg</text>
        
        <!-- Box Content Details -->
        <text x="145" y="165" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Pain &amp; Inflammation Relief</text>
        <text x="145" y="188" font-family="sans-serif" font-size="11" fill="#475569">✓ Headache &amp; Dental Pain</text>
        <text x="145" y="206" font-family="sans-serif" font-size="11" fill="#475569">✓ Muscular Pain &amp; Backache</text>
        <text x="145" y="224" font-family="sans-serif" font-size="11" fill="#475569">✓ Fever Reduction &amp; Cold Symptoms</text>

        <!-- Red Warning Box -->
        <rect x="145" y="245" width="310" height="45" rx="4" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5"/>
        <text x="155" y="262" font-family="sans-serif" font-size="9" font-weight="bold" fill="#b91c1c">WARNING: NSAID • Take with or after food</text>
        <text x="155" y="278" font-family="sans-serif" font-size="8" fill="#7f1d1d">Do not use if you have stomach ulcers or kidney issues.</text>

        <text x="145" y="315" font-family="sans-serif" font-size="10" font-weight="bold" fill="#64748b">20 Film-Coated Tablets | OTC Medicine</text>
        <text x="360" y="315" font-family="sans-serif" font-size="10" fill="#94a3b8">Bayer HealthCare</text>
      </svg>
    `),
  },
  {
    id: 'sample-unclear',
    name: 'Unclear / Unmarked Blurry Tablet (Testing Safety)',
    category: 'Safety Demo',
    type: 'unclear',
    description: 'An unmarked, blurry white tablet alone on a surface with no packaging or text.',
    imageDataUrl: createSvgDataUrl(`
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
          <filter id="blurFilter">
            <feGaussianBlur stdDeviation="7"/>
          </filter>
        </defs>
        <rect width="600" height="400" fill="#cbd5e1"/>
        <!-- Blurry wood / table texture -->
        <rect x="50" y="50" width="500" height="300" fill="#94a3b8" filter="url(#blurFilter)"/>
        <!-- Blurry Unmarked Pill -->
        <circle cx="300" cy="200" r="60" fill="#f8fafc" filter="url(#blurFilter)"/>
        <text x="160" y="380" font-family="sans-serif" font-size="13" font-weight="bold" fill="#475569">Blurred Pill Alone (No text, packaging or label)</text>
      </svg>
    `),
  },
];
