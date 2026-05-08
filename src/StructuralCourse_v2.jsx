import { useState } from "react";

const PHASES = [
  // ══════════════════════════════════════════════════════════════════════════
  //  BASE MECHANICS — FASES 0-4 (Mecánica de Materiales Fundamental)
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 0,
    phase: "FASE 0",
    title: "El Lenguaje de las Fuerzas",
    sub: "Vectores, momentos y equilibrio estático",
    color: "#00C8FF",
    rgb: "0,200,255",
    icon: "⚡",
    exam: false,
    base: true,
    lessons: [
      {
        id: "0.1",
        title: "Vectores y Sistemas de Fuerzas",
        dur: "45 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Vectors and Force Systems — Professor Leonard", url: "https://www.youtube.com/results?search_query=vectors+force+systems+statics+professor+leonard" },
          { lang: "🇪🇸", title: "Vectores y Fuerzas — Unicoos", url: "https://www.youtube.com/results?search_query=vectores+fuerzas+estatica+unicoos" },
        ],
        keyPoints: [
          "Una fuerza es un <strong>vector</strong>: tiene magnitud, dirección y sentido",
          "Descomposición: <strong>Fₓ = F·cos θ</strong> · <strong>Fᵧ = F·sin θ</strong>",
          "Resultante: <strong>R = √(Rₓ²+Rᵧ²)</strong> con Rₓ = ΣFₓ y Rᵧ = ΣFᵧ",
          "Unidades SI: <strong>Newton (N)</strong> · Imperial: <strong>lbf</strong>",
          "Momento de una fuerza: <strong>M = F × d</strong> (d = brazo perpendicular)",
          "Antihorario = positivo (+) · Horario = negativo (−)",
        ],
        theory: [
          { t: "h2", v: "¿Qué es una Fuerza?" },
          { t: "p", v: "Una fuerza es una interacción que puede cambiar el estado de movimiento o deformar un cuerpo. Tiene tres propiedades que debes siempre especificar: magnitud (cuánto), dirección (hacia dónde) y sentido (en qué sentido de esa dirección)." },
          { t: "h3", v: "Vector de fuerza en 2D y 3D" },
          { t: "formula", accent: "#00C8FF", main: "F⃗ = Fₓ î + Fᵧ ĵ", sub: "En 2D · Para 3D agrega F_z k̂" },
          { t: "h3", v: "Descomposición en componentes" },
          { t: "formula-row", accent: "#00C8FF", items: [
            { fm: "Fₓ = F·cos θ", fd: "Componente horizontal" },
            { fm: "Fᵧ = F·sin θ", fd: "Componente vertical" },
            { fm: "|F| = √(Fₓ²+Fᵧ²)", fd: "Magnitud resultante" },
          ]},
          { t: "h3", v: "Suma de fuerzas — Resultante" },
          { t: "p", v: "Para encontrar la fuerza única equivalente a un grupo de fuerzas, suma componente a componente:" },
          { t: "formula-row", accent: "#00C8FF", items: [
            { fm: "Rₓ = ΣFₓ", fd: "Suma en X" },
            { fm: "Rᵧ = ΣFᵧ", fd: "Suma en Y" },
            { fm: "θ = arctan(Rᵧ/Rₓ)", fd: "Ángulo resultante" },
          ]},
          { t: "h2", v: "Momento de una Fuerza" },
          { t: "p", v: "El momento es la tendencia de una fuerza a rotar un cuerpo. Es fundamental para entender por qué los largueros del ala son tan robustos en la raíz." },
          { t: "formula", accent: "#00C8FF", main: "M = F × d", sub: "d = distancia perpendicular (brazo de momento) [m o mm]" },
          { t: "bullet", v: "<strong>Antihorario (+):</strong> convención estándar en ingeniería" },
          { t: "bullet", v: "<strong>Horario (−):</strong> negativo" },
          { t: "bullet", v: "En 3D: M⃗ = r⃗ × F⃗ (producto vectorial)" },
          { t: "h2", v: "Equilibrio Estático" },
          { t: "p", v: "Un cuerpo está en equilibrio cuando no se mueve ni rota. Las tres condiciones que deben cumplirse simultáneamente son:" },
          { t: "formula-row", accent: "#00C8FF", items: [
            { fm: "ΣFₓ = 0", fd: "Equilibrio horizontal" },
            { fm: "ΣFᵧ = 0", fd: "Equilibrio vertical" },
            { fm: "ΣM_p = 0", fd: "Equilibrio rotacional" },
          ]},
          { t: "h3", v: "El Diagrama de Cuerpo Libre (DCL / FBD)" },
          { t: "bullet", v: "<strong>Paso 1:</strong> Aisla el cuerpo — 'corta' todos los apoyos y conexiones" },
          { t: "bullet", v: "<strong>Paso 2:</strong> Reemplaza cada apoyo con sus reacciones desconocidas (fuerza o momento)" },
          { t: "bullet", v: "<strong>Paso 3:</strong> Incluye TODAS las fuerzas externas: cargas, peso propio, reacciones" },
          { t: "bullet", v: "<strong>Paso 4:</strong> Aplica ΣFₓ=0, ΣFᵧ=0, ΣM=0 y resuelve" },
          { t: "h3", v: "Truco del momento" },
          { t: "p", v: "Suma momentos en el punto donde actúa una reacción desconocida → su brazo = 0 → desaparece de la ecuación → encuentras la otra reacción directamente. Siempre elige el punto que elimina más incógnitas." },
          { t: "h3", v: "Tipos de apoyos y sus reacciones" },
          { t: "table", headers: ["Apoyo", "Reacciones", "Grados de libertad bloqueados"],
            rows: [
              ["Articulación (pin)", "Rₓ y Rᵧ", "Traslación x e y"],
              ["Rodillo (roller)", "Solo R perpendicular", "Traslación perpendicular"],
              ["Empotrado (fixed)", "Rₓ, Rᵧ y M", "Traslación x, y y rotación"],
            ]
          },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Una fuerza de 500 N actúa a 35° sobre la horizontal en un remache. Calcula sus componentes Fₓ y Fᵧ. ¿Cuánto es la magnitud de la fuerza resultante si se suma otra fuerza F₂ = (200 î − 100 ĵ) N?",
            hint: "Fₓ = F·cos35°, Fᵧ = F·sin35°. Luego suma componentes y calcula |R|.",
            sol: "F₁ₓ = 500·cos35° = 500×0.819 = 409.6 N\nF₁ᵧ = 500·sin35° = 500×0.574 = 286.8 N\n\nRₓ = 409.6 + 200 = 609.6 N\nRᵧ = 286.8 + (−100) = 186.8 N\n\n|R| = √(609.6² + 186.8²) = √(371,612 + 34,894) = √406,506 = 637.6 N\nθ = arctan(186.8/609.6) = 17.0° sobre la horizontal",
          },
          {
            level: "🟡 Medio",
            q: "Larguero de 8 m simplemente apoyado en A y B. Carga puntual P = 40 kN a 3 m de A, más carga distribuida w = 5 kN/m en la mitad derecha (de 4 m a 8 m). Calcula las reacciones en A y B usando DCL.",
            hint: "Reemplaza w por su resultante (W = w×L_dist) actuando en el centroide. Suma momentos en A para encontrar RB.",
            sol: "Resultante de la carga distribuida: W = 5×4 = 20 kN actuando a x = 4 + 2 = 6 m de A\n\nΣM_A = 0:\nRB×8 − 40×3 − 20×6 = 0\nRB×8 = 120 + 120 = 240\nRB = 30 kN ↑\n\nΣFᵧ = 0:\nRA + 30 − 40 − 20 = 0\nRA = 30 kN ↑\n\nVerificación ΣM_B = 0:\n−RA×8 + 40×5 + 20×2 = −240 + 200 + 40 = 0 ✓",
          },
          {
            level: "🔴 Difícil",
            q: "Una costilla del ala está empotrada en A (x=0) y tiene: carga distribuida triangular que va de w₀=8 kN/m en A hasta 0 en B (x=2 m), más una carga puntual P=12 kN hacia abajo a x=1.5 m. Calcula las 3 reacciones en el empotrado (Ax, Ay, MA).",
            hint: "Carga triangular: resultante = ½·w₀·L actuando a L/3 desde A. Con empotrado tienes 3 incógnitas y 3 ecuaciones.",
            sol: "Resultante carga triangular: W = ½×8×2 = 8 kN actuando a x = 2/3×2 = 4/3 m ≈ 1.333 m de A\n(La carga triangular tiene su centroide a L/3 desde la base mayor)\n\nΣFₓ = 0: Ax = 0\n\nΣFᵧ = 0: Ay − 8 − 12 = 0 → Ay = 20 kN ↑\n\nΣM_A = 0 (momentos positivos antihorarios):\nMA − 8×1.333 − 12×1.5 = 0\nMA = 10.664 + 18 = 28.664 kN·m (antihorario)\n\nVerificación: el empotrado genera MA antihorario para contrarrestar los momentos de las cargas (ambas generan momentos horarios respecto a A) ✓",
          },
        ],
      },
      {
        id: "0.2",
        title: "Esfuerzo Normal, Cortante y Ley de Hooke",
        dur: "55 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Stress and Strain — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=stress+strain+normal+shear+efficient+engineer" },
          { lang: "🇺🇸", title: "Hooke's Law and Young's Modulus — Engineer4Free", url: "https://www.youtube.com/results?search_query=hooke+law+young+modulus+engineer4free" },
          { lang: "🇪🇸", title: "Esfuerzo y Deformación — Mecánica de Materiales", url: "https://www.youtube.com/results?search_query=esfuerzo+deformacion+mecanica+materiales+español" },
        ],
        keyPoints: [
          "Esfuerzo normal: <strong>σ = F/A</strong> — perpendicular a la sección · [MPa = N/mm²]",
          "Esfuerzo cortante: <strong>τ = V/A</strong> — paralelo a la sección",
          "Deformación unitaria normal: <strong>ε = ΔL/L₀</strong> — adimensional",
          "Deformación cortante: <strong>γ = Δx/h</strong> — cambio en el ángulo recto",
          "Ley de Hooke: <strong>σ = E·ε</strong> — solo válida en zona elástica",
          "Coeficiente de Poisson: <strong>ν = −ε_transversal/ε_axial</strong> · Al: ν ≈ 0.33",
          "Factor de seguridad: <strong>FS = σ_falla / σ_admisible</strong> · mínimo aeronáutico: 1.5",
        ],
        theory: [
          { t: "h2", v: "Esfuerzo Normal — σ (sigma)" },
          { t: "p", v: "El esfuerzo normal es la fuerza interna por unidad de área que actúa perpendicular a una sección transversal. Es la medida de 'cuánto está siendo cargado' el material." },
          { t: "formula", accent: "#00C8FF", main: "σ = F / A", sub: "F = fuerza perpendicular al plano [N] · A = área de la sección [mm²] · σ [MPa = N/mm²]" },
          { t: "bullet", v: "<strong>Tensión (+):</strong> la fuerza jala — el material se estira — sección se adelgaza" },
          { t: "bullet", v: "<strong>Compresión (−):</strong> la fuerza empuja — el material se aplasta — sección se engrosa" },
          { t: "h3", v: "En el ala durante el vuelo (clave para tu proyecto)" },
          { t: "bullet", v: "<strong>Skin superior → compresión</strong> (el ala se dobla hacia arriba por la sustentación)" },
          { t: "bullet", v: "<strong>Skin inferior → tensión</strong>" },
          { t: "bullet", v: "<strong>Eje neutro del larguero → σ = 0</strong> (no contribuye a resistir flexión)" },
          { t: "h2", v: "Esfuerzo Cortante — τ (tau)" },
          { t: "formula", accent: "#00C8FF", main: "τ = V / A", sub: "V = fuerza tangencial al plano [N] · Actúa paralelo a la sección" },
          { t: "p", v: "El alma (web) del larguero trabaja principalmente a cortante. Por eso las almas son relativamente delgadas pero altas — el área cortante importante es la del alma." },
          { t: "h2", v: "Deformación Unitaria — ε (epsilon) y γ (gamma)" },
          { t: "formula-row", accent: "#00C8FF", items: [
            { fm: "ε = ΔL / L₀", fd: "Deformación normal · adimensional" },
            { fm: "γ = Δx / h ≈ φ", fd: "Deformación cortante [rad]" },
          ]},
          { t: "h2", v: "Ley de Hooke y Módulo de Young" },
          { t: "formula-row", accent: "#00C8FF", items: [
            { fm: "σ = E · ε", fd: "Ley de Hooke (zona elástica)" },
            { fm: "τ = G · γ", fd: "Ley de Hooke en cortante" },
            { fm: "G = E/[2(1+ν)]", fd: "Módulo de corte" },
          ]},
          { t: "table", headers: ["Material", "E (GPa)", "G (GPa)", "ν", "σ_y (MPa)"],
            rows: [
              ["Al 2024-T3", "73", "27.4", "0.33", "324"],
              ["Al 7075-T6", "72", "27.0", "0.33", "503"],
              ["Ti-6Al-4V", "114", "44", "0.34", "880"],
              ["Acero 4340", "200", "77", "0.30", "1470"],
              ["CFRP (UD)", "135", "5.5", "0.30", "1500"],
            ]
          },
          { t: "h2", v: "Coeficiente de Poisson" },
          { t: "formula", accent: "#00C8FF", main: "ν = −ε_transversal / ε_axial", sub: "Al estirarse en x, el material se contrae en y y z · Aluminio: ν ≈ 0.33" },
          { t: "h2", v: "Factor de Seguridad" },
          { t: "formula", accent: "#00C8FF", main: "FS = σ_falla / σ_admisible", sub: "Aeronáutica (FAR/CS 25): FS_límite = 1.0 · FS_último = 1.5 · Usar siempre FS ≥ 1.5" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Una barra de Al 2024-T3 (E = 73 GPa) de sección 30×20 mm y longitud 600 mm soporta F = 90 kN de tensión. Calcula: a) σ, b) ε, c) δ (elongación), d) FS respecto a la fluencia.",
            hint: "A = 30×20. σ = F/A. ε = σ/E. δ = ε×L. FS = σ_y/σ.",
            sol: "a) A = 30×20 = 600 mm²\nσ = 90,000/600 = 150 MPa\n\nb) ε = 150/73,000 = 2.055×10⁻³\n\nc) δ = 2.055×10⁻³ × 600 = 1.233 mm\n\nd) FS = 324/150 = 2.16 > 1.5 ✓",
          },
          {
            level: "🟡 Medio",
            q: "Un bloque de Al 2024-T3 (E=73 GPa, ν=0.33) de 100×50×30 mm soporta compresión axial de 200 kN en la dirección de 100 mm. Calcula: a) σ axial, b) ε axial, c) ε transversal (en las otras dos dimensiones), d) nuevas dimensiones del bloque.",
            hint: "Área = 50×30. ε_transversal = −ν × ε_axial. Δdimensión = ε_transversal × dimensión_original.",
            sol: "a) A = 50×30 = 1500 mm²\nσ = −200,000/1500 = −133.3 MPa (compresión)\n\nb) ε_axial = −133.3/73,000 = −1.826×10⁻³\n\nc) ε_transversal = −ν × ε_axial = −0.33 × (−1.826×10⁻³) = +6.026×10⁻⁴\n(El material se expande en las direcciones transversales)\n\nd) Nuevas dimensiones:\n L: 100 + (−1.826×10⁻³)×100 = 100 − 0.183 = 99.817 mm\nb: 50 + 6.026×10⁻⁴×50 = 50 + 0.030 = 50.030 mm\nt: 30 + 6.026×10⁻⁴×30 = 30 + 0.018 = 30.018 mm",
          },
          {
            level: "🔴 Difícil",
            q: "Un remache de acero (G = 77 GPa, d = 8 mm) conecta dos planchas. La fuerza cortante aplicada es V = 25 kN. Calcula: a) τ_avg, b) deformación cortante γ, c) si el desplazamiento relativo entre planchas medido es δ = 0.015 mm y la longitud efectiva del remache es L = 10 mm, ¿coincide con el γ calculado? d) FS si τ_adm = 0.6×σ_y (σ_y = 640 MPa para el acero).",
            hint: "A = πd²/4. τ = V/A. γ = τ/G. γ_medido = δ/L. FS = τ_adm/τ.",
            sol: "a) A = π×8²/4 = 50.27 mm²\nτ = 25,000/50.27 = 497.4 MPa\n\nb) γ = τ/G = 497.4/77,000 = 6.46×10⁻³ rad\n\nc) γ_medido = δ/L = 0.015/10 = 1.5×10⁻³ rad\n¡No coincide! La diferencia sugiere que el remache ya está en zona plástica o que la deformación medida incluye solo parte del desplazamiento.\nTambién: τ = 497.4 MPa es muy alto.\n\nd) τ_adm = 0.6×640 = 384 MPa\nFS = 384/497.4 = 0.77 < 1 → ¡EL REMACHE FALLA!\nSolución: usar 2 remaches en paralelo → τ = 497.4/2 = 248.7 MPa → FS = 384/248.7 = 1.54 ✓",
          },
        ],
      },
    ],
  },

  {
    id: "A",
    phase: "FASE 1",
    title: "Propiedades de Secciones",
    sub: "Centroide, Momento de Inercia y Section Modulus",
    color: "#FF6B35",
    rgb: "255,107,53",
    icon: "📐",
    exam: false,
    base: true,
    lessons: [
      {
        id: "A.1",
        title: "Centroide, Momento de Inercia y Teorema de Steiner",
        dur: "65 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Centroids and Moment of Inertia — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=centroids+moment+inertia+efficient+engineer" },
          { lang: "🇺🇸", title: "Parallel Axis Theorem — Engineer4Free", url: "https://www.youtube.com/results?search_query=parallel+axis+theorem+moment+inertia+engineer4free" },
          { lang: "🇪🇸", title: "Centroide y Momento de Inercia — Paso a Paso", url: "https://www.youtube.com/results?search_query=centroide+momento+inercia+teorema+ejes+paralelos" },
        ],
        keyPoints: [
          "Centroide: <strong>ȳ = ΣAᵢyᵢ / ΣAᵢ</strong> — suma ponderada por áreas",
          "Eje neutro pasa por el centroide (materiales homogéneos)",
          "<strong>I_rect = bh³/12</strong> — la altura al cubo importa enormemente",
          "Teorema de Steiner: <strong>I = I_c + A·d²</strong> — alejar material del eje neutro multiplica I",
          "Perfil I: concentra material lejos del eje neutro — eficiencia máxima en flexión",
          "Section modulus: <strong>S = I/c</strong> · σ_max = M/S",
        ],
        theory: [
          { t: "h2", v: "Centroide — El Centro Geométrico" },
          { t: "p", v: "El centroide es el punto donde se concentraría toda el área sin cambiar el primer momento del área. En vigas homogéneas, el eje neutro (donde σ_flexión = 0) pasa por el centroide." },
          { t: "formula", accent: "#FF6B35", main: "ȳ = Σ(Aᵢ · yᵢ) / ΣAᵢ", sub: "yᵢ = distancia del centroide de la parte i a la referencia · Análogo para x̄" },
          { t: "h3", v: "Procedimiento para secciones compuestas" },
          { t: "bullet", v: "<strong>1.</strong> Divide la sección en partes simples (rectángulos, círculos, triángulos)" },
          { t: "bullet", v: "<strong>2.</strong> Calcula área y coordenada centroidal de cada parte" },
          { t: "bullet", v: "<strong>3.</strong> Aplica ȳ = ΣAᵢyᵢ / ΣAᵢ" },
          { t: "bullet", v: "<strong>4.</strong> Para agujeros: réstalos como áreas negativas" },
          { t: "h2", v: "Momento de Inercia — I" },
          { t: "p", v: "I mide cómo está distribuida el área respecto al eje. Es la resistencia geométrica a la flexión. A mayor I, menor esfuerzo para el mismo momento." },
          { t: "formula", accent: "#FF6B35", main: "I = ∫ y² dA", sub: "Unidades: mm⁴ · Siempre positivo" },
          { t: "h3", v: "Fórmulas para secciones simples" },
          { t: "table", headers: ["Sección", "I centroidal", "Observación"],
            rows: [
              ["Rectángulo b×h", "bh³/12", "h = dimensión perpendicular al eje de flexión"],
              ["Círculo diámetro d", "πd⁴/64", "J_polar = πd⁴/32 = 2I"],
              ["Triángulo b×h", "bh³/36", "Centroide a h/3 de la base"],
              ["Tubo D_ext, D_int", "π(D⁴−d⁴)/64", "Muy eficiente: material lejos del eje"],
            ]
          },
          { t: "h2", v: "Teorema de Steiner (Eje Paralelo)" },
          { t: "formula", accent: "#FF6B35", main: "I_nuevo = I_centroidal + A · d²", sub: "d = distancia entre el eje centroidal y el nuevo eje · El término Ad² crece con d²" },
          { t: "p", v: "Este teorema explica por qué el perfil I es tan eficiente: los patines están lejos del eje neutro (d grande) → su contribución Ad² es enorme aunque su I propio sea pequeño." },
          { t: "h2", v: "Section Modulus y Esfuerzo Máximo de Flexión" },
          { t: "formula-row", accent: "#FF6B35", items: [
            { fm: "S = I / c", fd: "Section modulus [mm³]" },
            { fm: "σ_max = M·c / I", fd: "Esfuerzo en fibra extrema" },
            { fm: "σ_max = M / S", fd: "Forma compacta" },
          ]},
          { t: "h3", v: "¿Por qué el perfil I es el más eficiente?" },
          { t: "bullet", v: "El material en el eje neutro (y=0) tiene σ=0 → no contribuye a resistir el momento" },
          { t: "bullet", v: "Al alejar los patines del eje neutro, I aumenta con d² → más I con menos material" },
          { t: "bullet", v: "Un perfil I puede tener I 5-10× mayor que un rectángulo de la misma área" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Sección T: patín 120×10 mm (arriba), alma 10×80 mm (debajo del patín, total h=90mm). Calcula el centroide ȳ desde la base y el I total respecto al eje neutro.",
            hint: "Toma referencia desde la base. ȳ = ΣAᵢyᵢ/ΣAᵢ. Luego usa Steiner para I de cada parte respecto al centroide total.",
            sol: "A₁ (patín) = 120×10 = 1200 mm², y₁ = 80 + 5 = 85 mm desde la base\nA₂ (alma) = 10×80 = 800 mm², y₂ = 40 mm desde la base\nA_total = 2000 mm²\n\nȳ = (1200×85 + 800×40)/2000 = (102,000 + 32,000)/2000 = 67 mm desde la base\n\nI_patín = (120×10³/12) + 1200×(85−67)² = 10,000 + 1200×324 = 10,000 + 388,800 = 398,800 mm⁴\nI_alma = (10×80³/12) + 800×(67−40)² = 426,667 + 800×729 = 426,667 + 583,200 = 1,009,867 mm⁴\nI_total = 398,800 + 1,009,867 = 1,408,667 mm⁴ ≈ 1.41×10⁶ mm⁴",
          },
          {
            level: "🟡 Medio",
            q: "Perfil I de larguero: 2 patines 80×12 mm + alma 6×200 mm (altura total = 224 mm). Calcula: a) I total, b) Section modulus S, c) Momento máximo admisible si σ_adm = 150 MPa.",
            hint: "Sección simétrica → centroide al centro. d_patín = 100+6 = 106 mm. S = I/c donde c = 112 mm.",
            sol: "I_alma = 6×200³/12 = 40,000,000 mm⁴\nd_patín = 100 + 6 = 106 mm (del eje neutro al centroide del patín)\nI_patín_par = 2×[(80×12³/12) + 80×12×106²]\n= 2×[11,520 + 1,079,424] = 2×1,090,944 = 2,181,888 mm⁴\n\nI_total = 40,000,000 + 2,181,888 = 42,181,888 mm⁴ ≈ 42.2×10⁶ mm⁴\n\nb) c = 224/2 = 112 mm\nS = I/c = 42,181,888/112 = 376,624 mm³ ≈ 376.6×10³ mm³\n\nc) M_adm = σ_adm × S = 150 × 376,624 = 56,493,600 N·mm ≈ 56.5 kN·m",
          },
          {
            level: "🔴 Difícil",
            q: "Sección cajón de ala: rectángulo exterior 200×120 mm, espesor de paredes t = 4 mm (uniforme). Calcula: a) I de la sección cajón, b) Compara con una viga rectangular sólida del mismo peso lineal (misma área), c) ¿Cuántas veces más eficiente es la sección cajón?",
            hint: "I_cajón = I_exterior − I_interior. A_cajón = A_ext − A_int. Iguala áreas para encontrar h×b de la sección sólida equivalente.",
            sol: "a) I_cajón:\nI_ext = (200×120³)/12 no -- base es 200, alto es 120\nEspera: aclarando orientación — el ala flexiona verticalmente, así que h=120mm es la altura relevante:\nI_ext = (200)(120³)/12 = 28,800,000 mm⁴\nDimensiones interiores: 200−8=192 mm × 120−8=112 mm\nI_int = (192)(112³)/12 = (192)(1,404,928)/12 = 22,479,360 mm⁴\nI_cajón = 28,800,000 − 22,479,360 = 6,320,640 mm⁴\n\nb) Área cajón = 200×120 − 192×112 = 24,000 − 21,504 = 2,496 mm²\nPara sección sólida cuadrada misma área: √2,496 ≈ 49.96 mm → aprox 50×50 mm\nI_sólido = (50⁴)/12 = 520,833 mm⁴\n\nc) Razón: 6,320,640/520,833 = 12.1×\nLa sección cajón es 12 veces más eficiente en flexión → fundamental en diseño de alas",
          },
        ],
      },
    ],
  },

  {
    id: "B",
    phase: "FASE 2",
    title: "Vigas bajo Carga",
    sub: "Diagramas V-M, flexión σ=My/I y deflexión",
    color: "#A855F7",
    rgb: "168,85,247",
    icon: "📊",
    exam: false,
    base: true,
    lessons: [
      {
        id: "B.1",
        title: "Diagramas de Cortante y Momento Flector",
        dur: "60 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Shear Force and Bending Moment Diagrams — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=shear+force+bending+moment+diagram+efficient+engineer" },
          { lang: "🇺🇸", title: "V and M Diagrams Step by Step — Engineer4Free", url: "https://www.youtube.com/results?search_query=shear+moment+diagram+step+by+step+engineer4free" },
          { lang: "🇪🇸", title: "Diagramas de Cortante y Momento — Completo", url: "https://www.youtube.com/results?search_query=diagramas+cortante+momento+flector+vigas+español" },
        ],
        keyPoints: [
          "dV/dx = −w(x) · dM/dx = V(x) — relaciones diferenciales clave",
          "M_max ocurre donde <strong>V = 0</strong> — punto crítico de diseño",
          "Carga puntual → <strong>salto abrupto en V</strong>",
          "Carga distribuida → V cambia linealmente, M cambia parabólicamente",
          "El ala es un voladizo: V_max y M_max en la raíz, V=M=0 en la punta",
          "σ_max = Mc/I — siempre en la fibra más alejada del eje neutro",
        ],
        theory: [
          { t: "h2", v: "Diagramas de Cortante (V) y Momento Flector (M)" },
          { t: "p", v: "Estos diagramas son la 'radiografía' de la viga — muestran la variación de las fuerzas internas a lo largo de su longitud. Son indispensables para identificar la sección crítica de diseño." },
          { t: "formula-row", accent: "#A855F7", items: [
            { fm: "dV/dx = −w(x)", fd: "Carga distribuida genera cambio en V" },
            { fm: "dM/dx = V(x)", fd: "V es la derivada de M" },
          ]},
          { t: "h3", v: "Consecuencias importantes" },
          { t: "bullet", v: "Carga distribuida uniforme (w=cte) → V varía <strong>linealmente</strong> → M varía <strong>parabólicamente</strong>" },
          { t: "bullet", v: "Carga puntual → <strong>salto</strong> en V igual al valor de la carga" },
          { t: "bullet", v: "Momento puntual externo → <strong>salto</strong> en M" },
          { t: "bullet", v: "M es máximo (o mínimo) donde V = 0 — este es el punto crítico" },
          { t: "h3", v: "Procedimiento por secciones" },
          { t: "bullet", v: "<strong>1.</strong> Calcula reacciones con DCL global" },
          { t: "bullet", v: "<strong>2.</strong> Corta la viga en cada región entre cargas" },
          { t: "bullet", v: "<strong>3.</strong> Aplica equilibrio al trozo izquierdo: V y M son las incógnitas" },
          { t: "bullet", v: "<strong>4.</strong> Dibuja los diagramas verificando los saltos en las cargas" },
          { t: "h3", v: "El Ala como Viga en Voladizo" },
          { t: "p", v: "El ala está empotrada en la raíz (fuselaje) y libre en la punta. Bajo carga de sustentación distribuida:" },
          { t: "bullet", v: "<strong>En la punta:</strong> V = 0, M = 0 (extremo libre)" },
          { t: "bullet", v: "<strong>En la raíz:</strong> V = carga total del ala · M = momento máximo → zona crítica del larguero" },
          { t: "h2", v: "Esfuerzo de Flexión — La Ecuación Más Importante" },
          { t: "formula", accent: "#A855F7", main: "σ = M · y / I", sub: "y = distancia al eje neutro · Distribución lineal: cero en eje neutro, máximo en bordes" },
          { t: "formula-row", accent: "#A855F7", items: [
            { fm: "σ_max = M·c / I", fd: "c = distancia máxima al eje neutro" },
            { fm: "S = I/c  [mm³]", fd: "Section modulus" },
            { fm: "σ_max = M/S", fd: "Forma compacta" },
          ]},
          { t: "h2", v: "Deflexión de Vigas" },
          { t: "p", v: "La ecuación diferencial de la curva elástica es:" },
          { t: "formula", accent: "#A855F7", main: "EI · d²v/dx² = M(x)", sub: "v = deflexión vertical · Integrar dos veces usando condiciones de frontera" },
          { t: "table", headers: ["Caso", "δ_max", "Posición"],
            rows: [
              ["Voladizo, carga puntual P en punta", "PL³/3EI", "En la punta"],
              ["Voladizo, carga distribuida w", "wL⁴/8EI", "En la punta"],
              ["Simplemente apoyado, P al centro", "PL³/48EI", "Al centro"],
              ["Simplemente apoyado, carga w", "5wL⁴/384EI", "Al centro"],
            ]
          },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Larguero simplemente apoyado, L=5m, carga puntual P=30 kN al centro. a) Dibuja V y M (valores en puntos clave), b) Calcula σ_max si el perfil I tiene I=15×10⁶ mm⁴ y c=120 mm.",
            hint: "RA=RB=P/2. V: salto de +P/2 a −P/2 en el centro. M_max = PL/4 (al centro). σ = Mc/I.",
            sol: "a) RA = RB = 30/2 = 15 kN\nV: desde A → +15 kN (constante) → en el centro salto de −30 → −15 kN → en B llega a 0\nM: sube linealmente de 0 en A hasta M_max en el centro → baja a 0 en B\nM_max = PL/4 = 30,000×5,000/4 = 37,500,000 N·mm = 37.5 kN·m\n\nb) σ_max = Mc/I = 37,500,000×120/15,000,000 = 300 MPa\nFS = 324/300 = 1.08 → muy ajustado, necesita revisión",
          },
          {
            level: "🟡 Medio",
            q: "Larguero del ala (voladizo), L=4 m, Al 2024-T3. Carga distribuida w=6 kN/m (sustentación). Diseña el perfil I mínimo (FS=1.8) si los patines son 60×t_f mm y el alma es 4 mm × 180 mm. Calcula también la deflexión en la punta.",
            hint: "M_max = wL²/2 en la raíz. σ_adm = σ_y/FS. I_requerido = M_max×c/σ_adm. Ajusta t_f.",
            sol: "M_max = 6,000×4,000²/2 = 48,000,000 N·mm = 48 kN·m\nσ_adm = 324/1.8 = 180 MPa\nc = (180+t_f)/2 ≈ 90 mm (usando altura total ≈180mm)\nI_req = M_max×c/σ_adm = 48×10⁶×90/180 = 24×10⁶ mm⁴\n\nI_alma = 4×180³/12 = 19,440,000 mm⁴\nI_necesario de patines = 24,000,000 − 19,440,000 = 4,560,000 mm⁴\n2×[60×t_f×91²] = 4,560,000 (donde d ≈ 91 mm con t_f pequeño)\n60×t_f = 4,560,000/(2×8,281) = 275.3 mm²\nt_f = 275.3/60 = 4.6 mm → usar t_f = 5 mm\n\nDelta = wL⁴/(8EI) = 6×4,000⁴/(8×73,000×24×10⁶)\n= 6×256×10¹²/(8×73,000×24×10⁶) = 1,536×10¹²/14,016×10⁹ = 109.6 mm ← grande, revisar",
          },
          {
            level: "🔴 Difícil",
            q: "Larguero en voladizo L=6 m con carga distribuida triangular: w(x) = w₀(1−x/L) donde w₀=10 kN/m en la raíz (x=0) y 0 en la punta. a) Obtén V(x) y M(x) por integración, b) Localiza M_max y calcula su valor, c) Calcula σ_max si I=60×10⁶ mm⁴, c=150 mm.",
            hint: "w(x) = w₀(1−x/L). dV/dx = −w(x). Integra con condición V(L)=0. Luego dM/dx=V con M(L)=0.",
            sol: "a) dV/dx = −w₀(1−x/L)\nIntegrando: V(x) = −w₀[x − x²/(2L)] + C₁\nCondición: V(L) = 0 → 0 = −w₀[L − L/2] + C₁ → C₁ = w₀L/2\nV(x) = w₀[L/2 − x + x²/(2L)]\n\nV_raíz (x=0): V(0) = w₀L/2 = 10,000×6,000/2 = 30,000 N = 30 kN ✓ (= carga total)\n\nV = 0: w₀[L/2 − x + x²/(2L)] = 0\nL/2 − x + x²/(2L) = 0 → x²/(2L) − x + L/2 = 0\nx² − 2Lx + L² = 0 → (x−L)² = 0 → x = L = 6 m (en la punta)\nEsto indica que V=0 solo en la punta → M_max en la RAÍZ (x=0)\n\nb) dM/dx = V\nIntegrando: M(x) = w₀[Lx/2 − x²/2 + x³/(6L)] + C₂\nCondición: M(L) = 0 → 0 = w₀[L²/2 − L²/2 + L²/6] + C₂ → C₂ = −w₀L²/6\nM(x) = w₀[Lx/2 − x²/2 + x³/(6L) − L²/6]\n\nM_raíz = M(0) = w₀×(−L²/6) = −10,000×36,000,000/6 = −60,000,000 N·mm = −60 kN·m\n(Negativo: la viga se dobla hacia arriba, el eje neutro está en compresión arriba)\n\nc) σ_max = |M|×c/I = 60×10⁶×150/60×10⁶ = 150 MPa\nFS = 324/150 = 2.16 ✓",
          },
        ],
      },
    ],
  },

  {
    id: "C",
    phase: "FASE 3",
    title: "Torsión y Estado Combinado",
    sub: "Torsión circular, secciones delgadas y esfuerzos combinados",
    color: "#22C55E",
    rgb: "34,197,94",
    icon: "🌀",
    exam: false,
    base: true,
    lessons: [
      {
        id: "C.1",
        title: "Torsión en Barras y Círculo de Mohr",
        dur: "60 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Torsion of Shafts — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=torsion+shafts+circular+efficient+engineer" },
          { lang: "🇺🇸", title: "Mohr's Circle Full Tutorial — Engineer4Free", url: "https://www.youtube.com/results?search_query=mohr+circle+stress+transformation+engineer4free" },
          { lang: "🇪🇸", title: "Torsión y Círculo de Mohr — Mecánica Materiales", url: "https://www.youtube.com/results?search_query=torsion+circulo+mohr+mecanica+materiales+español" },
        ],
        keyPoints: [
          "Torsión circular: <strong>τ = Tr/J</strong> · Giro: <strong>φ = TL/GJ</strong>",
          "J_sólido = πd⁴/32 · J_tubo = π(D⁴−d⁴)/32",
          "Sección cajón cerrada: <strong>τ = T/(2A_m·t)</strong> — 1000× más eficiente que sección abierta",
          "Esfuerzos principales: <strong>σ₁,₂ = (σₓ+σᵧ)/2 ± R</strong> donde R = τ_max",
          "En planos principales: τ = 0 · En planos de τ_max: σ = C (valor medio)",
          "Von Mises: <strong>σ_VM = √(σₓ²−σₓσᵧ+σᵧ²+3τ²) ≤ σ_y</strong>",
        ],
        theory: [
          { t: "h2", v: "Torsión en Barras Circulares" },
          { t: "formula", accent: "#22C55E", main: "τ = T · r / J", sub: "T = torque [N·mm] · r = radio al punto · J = momento polar de inercia [mm⁴]" },
          { t: "formula-row", accent: "#22C55E", items: [
            { fm: "J_sólido = πd⁴/32", fd: "Sección circular sólida" },
            { fm: "J_tubo = π(D⁴−d⁴)/32", fd: "Sección tubular" },
            { fm: "φ = TL / GJ", fd: "Ángulo de giro [rad]" },
          ]},
          { t: "h3", v: "Torsión máxima y mínima en la sección" },
          { t: "bullet", v: "<strong>τ_max:</strong> en la superficie exterior (r máximo) → zona crítica" },
          { t: "bullet", v: "<strong>τ = 0:</strong> en el centro (r = 0) → el material del centro no contribuye" },
          { t: "bullet", v: "Esto justifica usar tubos en lugar de barras sólidas — igual resistencia, menos peso" },
          { t: "h2", v: "Secciones Delgadas Cerradas — Fórmula de Bredt" },
          { t: "p", v: "Para la caja de ala (sección cajón cerrada de pared delgada):" },
          { t: "formula", accent: "#22C55E", main: "q = T / (2A_m)   →   τ = q / t = T / (2A_m·t)", sub: "q = flujo de cortante [N/mm] · A_m = área encerrada por la línea media · t = espesor local" },
          { t: "h2", v: "Transformación de Esfuerzos y Círculo de Mohr" },
          { t: "p", v: "En un punto con esfuerzos σₓ, σᵧ, τₓᵧ, los esfuerzos en un plano girado θ son:" },
          { t: "formula", accent: "#22C55E", main: "σ₁,₂ = (σₓ+σᵧ)/2 ± √[((σₓ−σᵧ)/2)² + τₓᵧ²]", sub: "En planos principales: τ = 0 · σ₁ = máximo normal · σ₂ = mínimo normal" },
          { t: "formula", accent: "#22C55E", main: "τ_max = √[((σₓ−σᵧ)/2)² + τₓᵧ²] = (σ₁−σ₂)/2", sub: "Ocurre en planos a 45° de los principales" },
          { t: "h3", v: "Construcción del Círculo de Mohr" },
          { t: "bullet", v: "<strong>Centro:</strong> C = ((σₓ+σᵧ)/2, 0)" },
          { t: "bullet", v: "<strong>Radio:</strong> R = τ_max = distancia de C al punto A(σₓ, τₓᵧ)" },
          { t: "bullet", v: "<strong>σ₁:</strong> C + R (intersección derecha del eje σ)" },
          { t: "bullet", v: "<strong>σ₂:</strong> C − R (intersección izquierda)" },
          { t: "bullet", v: "<strong>Rotación:</strong> 2θ en el círculo = θ en el elemento real" },
          { t: "h2", v: "Criterio de Von Mises (Para Tu Proyecto)" },
          { t: "formula", accent: "#22C55E", main: "σ_VM = √(σₓ²−σₓσᵧ+σᵧ²+3τₓᵧ²) ≤ σ_y", sub: "Para estado plano de esfuerzos · Más preciso que Tresca para metales dúctiles (aluminio)" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Estado de esfuerzos en el skin del ala: σₓ = 100 MPa, σᵧ = 30 MPa, τₓᵧ = 45 MPa. Calcula: a) σ₁ y σ₂, b) τ_max, c) σ_VM, d) FS con Al 2024-T3 (σ_y = 324 MPa).",
            hint: "C = (σₓ+σᵧ)/2. R = √(((σₓ−σᵧ)/2)²+τ²). σ_VM = √(σₓ²−σₓσᵧ+σᵧ²+3τ²).",
            sol: "C = (100+30)/2 = 65 MPa\nR = √((100−30)/2)² + 45²) = √(35² + 45²) = √(1225+2025) = √3250 = 57.0 MPa\n\na) σ₁ = 65+57 = 122 MPa · σ₂ = 65−57 = 8 MPa\nb) τ_max = R = 57 MPa\nc) σ_VM = √(100²−100×30+30²+3×45²) = √(10000−3000+900+6075) = √13975 = 118.2 MPa\nd) FS = 324/118.2 = 2.74 ✓",
          },
          {
            level: "🟡 Medio",
            q: "Eje tubular de Ti-6Al-4V (G=44 GPa, σ_y=880 MPa): D=60mm, d=40mm, L=800mm, T=1.2 kN·m. Calcula: a) J, b) τ_max, c) φ, d) Si simultáneamente σ axial = 200 MPa (tracción), aplica Von Mises para verificar falla.",
            hint: "J = π(D⁴−d⁴)/32. τ = T×D/2/J. Von Mises: σ_VM = √(σ_axial² + 3τ²).",
            sol: "a) J = π(60⁴−40⁴)/32 = π(12,960,000−2,560,000)/32 = π×10,400,000/32 = 1,021,018 mm⁴\n\nb) τ_max = T×r_ext/J = 1,200,000×30/1,021,018 = 35.26 MPa\n\nc) φ = TL/GJ = 1,200,000×800/(44,000×1,021,018) = 960,000,000/44,924,792 = 0.02137 rad = 1.22°\n\nd) Von Mises con σ_axial = 200 MPa, σᵧ = 0, τ = 35.26 MPa:\nσ_VM = √(200²−200×0+0+3×35.26²) = √(40,000+3,730) = √43,730 = 209.1 MPa\nFS = 880/209.1 = 4.21 ✓ Muy seguro",
          },
          {
            level: "🔴 Difícil",
            q: "Un punto en la raíz del larguero tiene: σ_flexión = −180 MPa (compresión, patín superior), τ_cortante = 55 MPa, τ_torsión = 35 MPa (se superponen los cortantes). Evalúa: a) Estado de esfuerzos real (τ_total = τ_cortante + τ_torsión si mismo sentido), b) Construye el Círculo de Mohr, c) Von Mises vs FS=1.5 con Al 7075-T6 (σ_y=503 MPa), d) ¿Falla el patín? ¿Qué modo es crítico?",
            hint: "σₓ = −180 MPa, σᵧ = 0, τ = τ_cortante + τ_torsión = 90 MPa. C y R para el círculo.",
            sol: "a) Estado: σₓ = −180 MPa, σᵧ = 0, τ_total = 55+35 = 90 MPa\n\nb) C = (−180+0)/2 = −90 MPa\nR = √((−180−0)/2)² + 90²) = √(90² + 90²) = 90√2 = 127.3 MPa\nσ₁ = −90 + 127.3 = 37.3 MPa (pequeña tensión)\nσ₂ = −90 − 127.3 = −217.3 MPa (compresión dominante)\nτ_max = 127.3 MPa\n\nc) σ_VM = √((−180)²−(−180)(0)+0+3×90²)\n= √(32,400+0+24,300) = √56,700 = 238.1 MPa\nFS_requerido = 1.5 → σ_adm = 503/1.5 = 335.3 MPa\n238.1 MPa < 335.3 MPa → No falla por Von Mises ✓\nFS_real = 503/238.1 = 2.11\n\nd) Modo crítico: σ₂ = −217.3 MPa (compresión) → riesgo de PANDEO LOCAL del patín\n(No es falla de material, es inestabilidad — necesita verificación de pandeo separada)",
          },
        ],
      },
    ],
  },

  {
    id: "D",
    phase: "FASE 4",
    title: "Pandeo y Fatiga",
    sub: "Euler, pandeo de placas y conceptos de fatiga en estructuras",
    color: "#F59E0B",
    rgb: "245,158,11",
    icon: "🏗️",
    exam: false,
    base: true,
    lessons: [
      {
        id: "D.1",
        title: "Pandeo de Euler, Pandeo de Placas y Fatiga",
        dur: "65 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Buckling of Columns — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=buckling+columns+euler+efficient+engineer" },
          { lang: "🇺🇸", title: "Fatigue in Metals — Crash Course", url: "https://www.youtube.com/results?search_query=fatigue+metals+S-N+curve+aerospace" },
          { lang: "🇪🇸", title: "Pandeo de Columnas y Placas — Explicación", url: "https://www.youtube.com/results?search_query=pandeo+columnas+euler+placas+español" },
        ],
        keyPoints: [
          "Pandeo: falla por <strong>inestabilidad</strong>, no por exceso de esfuerzo",
          "<strong>P_cr = π²EI/(KL)²</strong> · K=0.5 (emp-emp) · K=1 (pin-pin) · K=2 (voladizo)",
          "Pandeo de placas: <strong>σ_cr = kπ²E/[12(1−ν²)(b/t)²]</strong>",
          "Las costillas reducen la longitud libre L del skin → aumentan P_cr",
          "Fatiga: falla bajo cargas cíclicas repetidas, incluso σ < σ_y",
          "Límite de fatiga: esfuerzo por debajo del cual el material no falla en fatiga",
        ],
        theory: [
          { t: "h2", v: "Pandeo (Buckling) — El Peligro Silencioso" },
          { t: "p", v: "El pandeo es un modo de falla por inestabilidad: la estructura colapsa abruptamente sin exceder el límite de fluencia. Es especialmente crítico en columnas largas y en el skin del ala bajo compresión." },
          { t: "formula", accent: "#F59E0B", main: "P_cr = π²·E·I / (K·L)²", sub: "Carga crítica de Euler · I = momento de inercia mínimo · KL = longitud efectiva" },
          { t: "formula", accent: "#F59E0B", main: "σ_cr = P_cr/A = π²E/(KL/r)²", sub: "r = √(I/A) = radio de giro · KL/r = esbeltez de la columna" },
          { t: "h3", v: "Factor K según condiciones de apoyo" },
          { t: "table", headers: ["Condición", "K", "KL (longitud efectiva)"],
            rows: [
              ["Articulado–articulado (pin-pin)", "1.0", "L"],
              ["Empotrado–empotrado", "0.5", "0.5L"],
              ["Empotrado–libre (voladizo)", "2.0", "2L"],
              ["Empotrado–articulado", "0.7", "0.7L"],
            ]
          },
          { t: "h2", v: "Pandeo de Placas — El Skin del Ala" },
          { t: "formula", accent: "#F59E0B", main: "σ_cr = k·π²·E / [12(1−ν²)·(b/t)²]", sub: "k = coeficiente de pandeo (k=4 para 4 bordes simplem. apoyados) · b = ancho del panel · t = espesor" },
          { t: "p", v: "Esto explica por qué las costillas están espaciadas regularmente: dividen el skin en paneles más pequeños (b menor → σ_cr mayor). El diseño de estructuras aeronáuticas balancea σ_cr con el peso de las costillas adicionales." },
          { t: "h2", v: "Fatiga en Estructuras Aeronáuticas" },
          { t: "p", v: "Las aeronaves someten su estructura a millones de ciclos de carga (presurización, ráfagas, maniobras). La fatiga es la causa de la mayoría de los fallos estructurales en aviación." },
          { t: "bullet", v: "<strong>Curva S-N:</strong> esfuerzo vs. ciclos hasta la falla · escala log-log" },
          { t: "bullet", v: "<strong>Límite de fatiga (acero):</strong> ≈ 0.5×σ_y — por debajo de este valor no hay falla en fatiga" },
          { t: "bullet", v: "<strong>Aluminio:</strong> NO tiene límite de fatiga definido — siempre falla si hay suficientes ciclos" },
          { t: "bullet", v: "<strong>Concentradores de esfuerzo:</strong> agujeros de remaches y ventanas multiplican el esfuerzo local por factor Kt" },
          { t: "bullet", v: "<strong>Diseño safe-life:</strong> la estructura se retira después de un número definido de ciclos" },
          { t: "bullet", v: "<strong>Diseño damage-tolerant:</strong> la estructura puede operar con una grieta hasta la siguiente inspección" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Patín superior de larguero (comprimido): Al 2024-T3 (E=73 GPa), sección 80×10 mm, longitud entre costillas L=300 mm, condición pin-pin (K=1). a) Calcula P_cr y σ_cr. b) ¿Pandea el patín si la carga compresiva es 50 kN?",
            hint: "I_mín del patín (la dirección más débil fuera del plano): I = (10)(80)³/12 o (80)(10)³/12 — toma el menor.",
            sol: "I_mín = (80)(10³)/12 = 6,667 mm⁴ (pandeo fuera del plano del alma — dimensión 10mm controla)\n\nP_cr = π²×73,000×6,667/(1×300)² = π²×486,691,000/90,000 = 53,414 N = 53.4 kN\n\nA = 80×10 = 800 mm²\nσ_cr = P_cr/A = 53,414/800 = 66.8 MPa\n\nb) P_aplicado = 50 kN < P_cr = 53.4 kN → No pandea (FS = 53.4/50 = 1.07 → muy ajustado, considerar reducir espaciado)",
          },
          {
            level: "🟡 Medio",
            q: "Panel de skin de Al 2024-T3 (E=73 GPa, ν=0.33), 250×150 mm (a×b), t=1.8 mm, compresión σ_aplicado=60 MPa. Bordes simplemente apoyados (k=4). a) Calcula σ_cr, b) FS contra pandeo, c) ¿Qué espesor mínimo necesitarías para FS=2.0?",
            hint: "σ_cr = 4π²E/[12(1−ν²)(b/t)²] con b=150mm. Para FS=2: σ_cr_req = 2×60=120 MPa, despeja t.",
            sol: "a) σ_cr = 4×π²×73,000/[12×(1−0.33²)×(150/1.8)²]\n= 4×9.87×73,000/[12×0.891×6,944.4]\n= 2,882,220/74,281\n= 38.8 MPa\n\nb) FS = 38.8/60 = 0.65 < 1 → ¡PANDEA! El panel es insuficiente.\n\nc) σ_cr_req = 2×60 = 120 MPa\n120 = 4π²×73,000/[12×0.891×(150/t)²]\n(150/t)² = 4×9.87×73,000/(120×12×0.891) = 2,882,220/1,282.5 = 2,248.6\n150/t = 47.4 → t_min = 150/47.4 = 3.16 mm → usar t = 3.2 mm",
          },
          {
            level: "🔴 Difícil",
            q: "Un panel de Al 2024-T3 tiene un agujero circular de d=20mm en el centro (para un remache o acceso). El panel es de 200×200 mm, t=2mm, bajo tensión uniforme σ=80 MPa. El factor de concentración de esfuerzo para agujero circular en placa infinita es Kt=3. a) ¿Cuál es el esfuerzo local máximo? b) ¿Falla estáticamente? c) Si σ_límite_fatiga = 0.35×σ_y para aluminio con Kt, ¿cuántos ciclos puede soportar aproximadamente? (σ_y=324 MPa, usar curva S-N logarítmica: N ≈ 10^((σ_u−σ_local)/(0.1×σ_u)) ×10⁶ con σ_u=483 MPa)",
            hint: "σ_local = Kt × σ_nominal. Falla estática: σ_local vs σ_y. Fatiga: σ_local vs σ_límite. Para vida S-N aplica la fórmula dada.",
            sol: "a) σ_local = Kt × σ_nominal = 3 × 80 = 240 MPa\n\nb) Falla estática: 240 MPa < 324 MPa (σ_y) → No falla estáticamente ✓\nFS = 324/240 = 1.35 → bajo pero no falla\n\nc) σ_límite_fatiga_efectivo = 0.35 × 324 = 113.4 MPa\nσ_local = 240 MPa > 113.4 MPa → FATIGA POSIBLE\n\nUsando curva S-N aproximada:\nN ≈ 10^((483−240)/(0.1×483)) × 10⁶\n= 10^(243/48.3) × 10⁶\n= 10^5.031 × 10⁶\n= 107,400 × 10⁶ ... eso parece alto\n\nReinterpretando: N ≈ 10^((σ_u−σ)/(0.1σ_u)) en escala de 10³ a 10⁷ ciclos:\nN ≈ 10^(243/48.3) = 10^5.03 ≈ 107,151 ciclos\n\nConclusión: ~100,000 ciclos — un avión comercial hace ~1000 ciclos/año → vida de ~100 años. Pero con vuelos de corta duración (737: ~4000 ciclos/año) → vida ≈ 25 años. Los agujeros de remaches son críticos para la vida a fatiga.",
          },
        ],
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  SYLLABUS — TEMAS 1-10
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 1,
    phase: "TEMA 1",
    title: "Introducción a las Estructuras Aeronáuticas",
    sub: "Tipos de aeronaves, elementos estructurales y materiales aeronáuticos",
    color: "#38BDF8",
    rgb: "56,189,248",
    icon: "✈️",
    exam: false,
    lessons: [
      {
        id: "1.1",
        title: "Tipos de Aeronaves y Configuraciones Estructurales",
        dur: "35 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Aircraft Structural Components Overview", url: "https://www.youtube.com/results?search_query=aircraft+structural+components+overview+aerospace" },
          { lang: "🇪🇸", title: "Estructuras de Aeronaves — Introducción", url: "https://www.youtube.com/results?search_query=estructuras+aeronaves+introduccion+tipos" },
        ],
        keyPoints: [
          "Monocoque: solo el skin carga — raro en aviación moderna",
          "<strong>Semimonocoque:</strong> skin + frames + stringers + largueros — estándar actual",
          "Frames (cuadernas): forma del fuselaje + resistencia a presurización",
          "Stringers (larguerillos): rigidez longitudinal del fuselaje",
          "Largueros (spars): elemento principal del ala — resisten flexión y cortante",
          "Costillas (ribs): forma aerodinámica del ala + soporte anti-pandeo del skin",
          "Flujo de cargas: aero → skin → costillas → largueros → raíz → fuselaje",
        ],
        theory: [
          { t: "h2", v: "Configuraciones Estructurales Principales" },
          { t: "h3", v: "1. Monocoque" },
          { t: "p", v: "El revestimiento es el único elemento estructural. Simple pero ineficiente — si el skin se daña, toda la capacidad estructural se pierde. Solo en pequeñas aeronaves." },
          { t: "h3", v: "2. Semimonocoque (la estándar en aviación comercial)" },
          { t: "p", v: "El skin trabaja con estructura interna. Si el skin se daña localmente, la estructura interna redistribuye las cargas. Es el concepto 'fail-safe'." },
          { t: "h3", v: "Elementos del Fuselaje" },
          { t: "bullet", v: "<strong>Frames/Cuadernas:</strong> secciones transversales → resisten presurización y cargas locales" },
          { t: "bullet", v: "<strong>Stringers/Larguerillos:</strong> elementos longitudinales → resisten momento flector del fuselaje" },
          { t: "bullet", v: "<strong>Skin:</strong> cierra la sección → resiste torsión y cortante" },
          { t: "h3", v: "Elementos del Ala" },
          { t: "bullet", v: "<strong>Larguero frontal:</strong> ≈60–70% de las cargas de flexión" },
          { t: "bullet", v: "<strong>Larguero trasero:</strong> ≈30–40% + soporte de flaps y spoilers" },
          { t: "bullet", v: "<strong>Costillas normales:</strong> forma aerodinámica + soporte del skin entre largueros" },
          { t: "bullet", v: "<strong>Costillas de raíz:</strong> transfieren cargas al fuselaje — las más robustas del ala" },
          { t: "bullet", v: "<strong>Skin:</strong> cierra la caja → resistencia a torsión aerodinámica" },
          { t: "h3", v: "Filosofías de Diseño Estructural" },
          { t: "table", headers: ["Filosofía", "Descripción", "Ejemplo"],
            rows: [
              ["Safe-life", "Retiro por calendario/ciclos antes de falla", "Tren de aterrizaje"],
              ["Fail-safe", "Redundancia: si un elemento falla, otros cargan", "Largueros del ala"],
              ["Damage-tolerant", "Opera con daño hasta la próxima inspección", "Fuselaje presurizado"],
            ]
          },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Explica la diferencia entre monocoque y semimonocoque. ¿Por qué el 737 usa semimonocoque y un Cessna 172 puede usar monocoque en partes?", hint: "Piensa en carga total, redundancia y reparabilidad.", sol: "Monocoque: el skin lleva todas las cargas. Sin estructura interna → si el skin se daña, la estructura falla. Adecuado para aeronaves pequeñas con cargas bajas.\n\nSemimonocoque: skin + frames + stringers + largueros trabajan juntos. Si el skin se daña localmente, la estructura interna redistribuye cargas → diseño fail-safe. El Boeing 737 lleva 150+ pasajeros → cargas enormes → necesita redundancia.\n\nEn el Cessna 172: las alas usan estructura tipo cajón semimonocoque, pero partes del fuselaje son casi monocoque dado que las cargas son mucho menores." },
          { level: "🟡 Medio", q: "Un fuselaje de 4 m de diámetro opera a diferencial de presión de 60 kPa. Calcula la tensión circunferencial por unidad de longitud (fuerza hoop) y explica qué elemento estructural la resiste principalmente.", hint: "T_hoop = p × r [N/m por unidad de longitud]. Los frames resisten esta tensión.", sol: "T_hoop = p × r = 60,000 Pa × 2 m = 120,000 N/m = 120 kN/m\n\nEsto significa que en cada metro de fuselaje, cada frame circunferencial debe poder resistir una fuerza de 120 kN actuando radialmente hacia afuera.\n\nLos frames (cuadernas) resisten esta carga — actúan como aros que se oponen a la expansión radial del fuselaje. El skin contribuye con la tensión circunferencial (hoop stress) pero los frames son los elementos primarios anti-presurización." },
          { level: "🔴 Difícil", q: "Traza el flujo de cargas completo desde el punto de aplicación de la sustentación hasta la base de la aeronave para un ala comercial (ej: A320). Incluye todos los elementos estructurales y explica el mecanismo de transferencia en cada uno.", hint: "Empieza por el skin superior, sigue a costillas, largueros, raíz del ala, y luego fuselaje.", sol: "1. SUSTENTACIÓN (presión aerodinámica) → actúa sobre la superficie del skin superior e inferior como presión distribuida.\n\n2. SKIN → transfiere la presión como carga distribuida a las costillas (actuando como placa entre costillas).\n\n3. COSTILLAS → reciben la carga del skin y la concentran en los puntos de unión con los largueros (shear clips). Las costillas actúan como vigas transversales cortas.\n\n4. LARGUEROS (frontal y trasero) → reciben la carga de todas las costillas como carga distribuida → actúan como vigas en voladizo desde la raíz. Desarrollan momento flector (resistido por patines) y cortante (resistido por el alma).\n\n5. RAÍZ DEL ALA → los patines de los largueros se conectan a los 'wing box fittings' del fuselaje mediante pernos de alto esfuerzo. La transferencia incluye: M_flexión → fuerza axial en patines → tension/compresión en los fittings. V_cortante → fuerza cortante en los fittings.\n\n6. FUSELAJE → los frames y la piel del fuselaje distribuyen las cargas del ala hacia la estructura general de la aeronave." },
        ],
      },
      {
        id: "1.2",
        title: "Materiales Aeronáuticos y Selección",
        dur: "40 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Aerospace Materials Overview — CFRP, Al, Ti", url: "https://www.youtube.com/results?search_query=aerospace+materials+carbon+fiber+aluminum+titanium+selection" },
          { lang: "🇪🇸", title: "Materiales en Aviación — Aluminio y Compuestos", url: "https://www.youtube.com/results?search_query=materiales+aviacion+aluminio+titanio+composites" },
        ],
        keyPoints: [
          "Criterio clave: <strong>resistencia específica σ_y/ρ</strong> — mayor es mejor",
          "Al 2024-T3: el más usado en estructura — balance excelente resistencia/maquinabilidad",
          "Al 7075-T6: mayor σ_y pero menor tenacidad a fractura — skin superior del ala",
          "Ti-6Al-4V: zonas calientes, alta resistencia — más caro que Al",
          "CFRP [0/±45/90]s: Boeing 787 y A350 son >50% compuesto — resistencia específica 8× Al",
          "La selección involucra: resistencia, peso, costo, fatiga, corrosión y manufactura",
        ],
        theory: [
          { t: "h2", v: "Criterio de Selección — Resistencia Específica" },
          { t: "formula", accent: "#38BDF8", main: "σ_esp = σ_y / ρ   [N·m/kg]", sub: "Cuanto mayor, más eficiente es el material para estructura ligera" },
          { t: "table", headers: ["Material", "E (GPa)", "σ_y (MPa)", "ρ (g/cm³)", "σ_esp (kN·m/kg)", "Uso típico"],
            rows: [
              ["Al 2024-T3", "73", "324", "2.78", "116.5", "Skin, largueros, costillas"],
              ["Al 7075-T6", "72", "503", "2.81", "178.9", "Skin superior ala, compresión"],
              ["Ti-6Al-4V", "114", "880", "4.43", "198.6", "Fittings, zonas calientes, bordes"],
              ["Acero 4340", "200", "1470", "7.85", "187.3", "Tren aterrizaje, pernos críticos"],
              ["CFRP [0/±45/90]s", "~45", "400", "1.60", "250.0", "Estructura primaria moderna"],
              ["CFRP UD (fibra)", "135", "1500", "1.60", "937.5", "Largueros de composites"],
            ]
          },
          { t: "h3", v: "Tratamientos Térmicos del Aluminio" },
          { t: "bullet", v: "<strong>T3:</strong> solubilización + trabajo en frío + envejecimiento natural → buena ductilidad y tenacidad" },
          { t: "bullet", v: "<strong>T6:</strong> solubilización + envejecimiento artificial → mayor σ_y pero menor ductilidad" },
          { t: "bullet", v: "<strong>T4:</strong> solubilización + envejecimiento natural (sin trabajo en frío)" },
          { t: "h3", v: "Tendencias en la Industria" },
          { t: "bullet", v: "<strong>Boeing 787:</strong> 50% CFRP · 20% Al · 15% Ti · 10% acero · 5% otros" },
          { t: "bullet", v: "<strong>Airbus A350:</strong> 53% CFRP — el más alto de la industria" },
          { t: "bullet", v: "<strong>Boeing 737 MAX:</strong> ~7% CFRP — mayormente aluminio (diseño conservador)" },
          { t: "bullet", v: "Tendencia: más CFRP en estructura primaria → menor consumo de combustible" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Calcula la resistencia específica del Al 2024-T3 y CFRP UD. ¿Cuántas veces más eficiente es el CFRP?", hint: "σ_esp = σ_y/ρ en unidades consistentes.", sol: "Al 2024-T3: σ_esp = 324×10⁶/2780 = 116,547 N·m/kg = 116.5 kN·m/kg\nCFRP UD: σ_esp = 1500×10⁶/1600 = 937,500 N·m/kg = 937.5 kN·m/kg\nRazón: 937.5/116.5 = 8.05×\nEl CFRP UD es ~8 veces más eficiente en resistencia por peso." },
          { level: "🟡 Medio", q: "Un panel de skin necesita soportar N_x = 400 N/mm (carga por unidad de ancho) con FS=2.0. Calcula el espesor mínimo para Al 2024-T3 y CFRP [0/±45/90]s (σ_adm = 200 MPa). ¿Cuál es el peso por m² de cada opción?", hint: "t = N_x/(σ_adm). Peso/m² = ρ × t.", sol: "Aluminio: σ_adm = 324/2 = 162 MPa · t_Al = 400/162 = 2.47 mm\nPeso/m² = 2780 × 0.00247 = 6.87 kg/m²\n\nCFRP: σ_adm = 200 MPa · t_CFRP = 400/200 = 2.0 mm\nPeso/m² = 1600 × 0.002 = 3.20 kg/m²\n\nAhorro: (6.87−3.20)/6.87 = 53.4% de reducción de peso\nEsto equivale a menos combustible y mayor alcance." },
          { level: "🔴 Difícil", q: "Justifica por qué el tren de aterrizaje usa acero (σ_y=1470 MPa) y no aluminio ni CFRP, a pesar de que el acero tiene peor resistencia específica que ambos. Considera: a) resistencia al impacto, b) rigidez, c) zona de deformación plástica, d) costo y manufactura.", hint: "Piensa más allá de la resistencia específica — el tren de aterrizaje tiene requisitos únicos.", sol: "El tren de aterrizaje requiere absorber energía en el aterrizaje — no es un problema de resistencia específica:\n\na) RESISTENCIA AL IMPACTO: el aterrizaje es una carga de impacto dinámica. El acero tiene alta energía de fractura (área bajo la curva σ-ε). El Al 7075-T6 es muy resistente pero frágil (poca área bajo la curva). El CFRP es catastrófico en impacto — falla sin advertencia.\n\nb) RIGIDEZ: E_acero=200 GPa >> E_Al=73 GPa >> E_CFRP_plano=45 GPa. El tren necesita rigidez para absorber cargas laterales en maniobras y frenado.\n\nc) DEFORMACIÓN PLÁSTICA: el acero se deforma plásticamente antes de fracturarse → absorbe energía de impacto → fallo 'dúctil' visible. El CFRP falla de forma catastrófica sin deformación visible previa.\n\nd) MANUFACTURA: las geometrías complejas del tren (cilindros, bisagras, pasadores) se mecanizan fácilmente del acero. CFRP no puede hacerse en esas geometrías.\n\nConclusión: para el tren de aterrizaje, la seguridad ante impacto y la manufactura pesan más que la resistencia específica." },
        ],
      },
      {
        id: "1.3",
        title: "Transferencia de Cargas y Función de Cada Elemento",
        dur: "30 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Structural Load Paths in Aircraft", url: "https://www.youtube.com/results?search_query=structural+load+paths+aircraft+wing+fuselage" },
          { lang: "🇪🇸", title: "Camino de Cargas en Estructuras de Aeronaves", url: "https://www.youtube.com/results?search_query=camino+cargas+estructuras+aeronaves+español" },
        ],
        keyPoints: [
          "El camino de cargas define cómo fluye la fuerza desde su punto de aplicación hasta los apoyos",
          "Largueros: resisten flexión (patines) y cortante (alma)",
          "Costillas: transfieren carga del skin a los largueros · soporte anti-pandeo",
          "Skin: carga distribuida → cortante y torsión como sección cajón",
          "Diseño fail-safe: redundancia de caminos de carga",
          "Concepto de sección efectiva en estructuras de pared delgada",
        ],
        theory: [
          { t: "h2", v: "Caminos de Carga en el Ala" },
          { t: "p", v: "El diseño estructural aeronáutico exige trazar el camino que siguen las cargas desde donde se aplican hasta los puntos de apoyo (raíz del ala, fuselaje). Cada elemento tiene un papel específico en ese camino." },
          { t: "h3", v: "Camino de la Sustentación" },
          { t: "bullet", v: "<strong>Presión aerodinámica</strong> actúa sobre el skin superior e inferior" },
          { t: "bullet", v: "Skin → transmite a costillas como carga distribuida (el skin actúa como placa entre costillas)" },
          { t: "bullet", v: "Costillas → concentran la carga en los puntos de unión con los largueros (shear clips y fittings)" },
          { t: "bullet", v: "Largueros → actúan como vigas en voladizo desde la raíz · desarrollan M y V máximos en la raíz" },
          { t: "bullet", v: "Raíz del ala → fittings de alta resistencia transfieren M (como par de fuerzas en patines) y V al fuselaje" },
          { t: "h3", v: "Función Detallada de Cada Elemento" },
          { t: "table", headers: ["Elemento", "Carga principal resistida", "Esfuerzo dominante"],
            rows: [
              ["Patín del larguero", "Momento flector M", "σ = Mc/I (axial)"],
              ["Alma del larguero", "Cortante V", "τ = VQ/It"],
              ["Skin superior", "Compresión por flexión + cortante por torsión", "σ (comp) + τ"],
              ["Skin inferior", "Tensión por flexión + cortante por torsión", "σ (ten) + τ"],
              ["Costillas", "Carga transversal + soporte del skin", "Flexión local"],
              ["Caja cajón", "Torsión aerodinámica completa", "τ = T/(2A_m·t)"],
            ]
          },
          { t: "h2", v: "Filosofías de Diseño Estructural" },
          { t: "bullet", v: "<strong>Safe-life:</strong> retiro antes de la falla predicha — tren de aterrizaje, ejes de rotor" },
          { t: "bullet", v: "<strong>Fail-safe:</strong> si un elemento falla, otros llevan la carga — largueros múltiples, stringers" },
          { t: "bullet", v: "<strong>Damage-tolerant:</strong> opera con daño conocido hasta la próxima inspección — fuselaje presurizado" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Traza el camino completo de la fuerza de sustentación L desde el skin del ala hasta el fuselaje. Nombra cada elemento y el tipo de esfuerzo que genera en él.", hint: "Skin → costillas → largueros → raíz → fuselaje.", sol: "1. PRESIÓN AERODINÁMICA actúa sobre el skin → genera carga distribuida p(x,y) sobre la superficie.\n2. SKIN → actúa como placa entre costillas → transmite carga transversal a las costillas por flexión del skin.\n3. COSTILLAS → actúan como vigas cortas → concentran la carga en los nodos de unión con los largueros → los patines del larguero reciben fuerzas concentradas cada espaciado de costilla.\n4. LARGUEROS → integran las cargas de todas las costillas → actúan como vigas en voladizo → en la raíz: V_máx = ΣL_semi, M_máx = ΣL_i × x_i.\n5. FITTING DE RAÍZ → convierte M_flector en par de fuerzas axiales (tensión en patín inf, compresión en patín sup) y transmite V como fuerza cortante al fuselaje.\n6. FUSELAJE (frames) → distribuye las cargas del ala a la estructura del fuselaje completo." },
          { level: "🟡 Medio", q: "¿Por qué se usan dos largueros en el ala en lugar de uno solo más resistente? Da 3 argumentos estructurales y 1 argumento de mantenimiento.", hint: "Piensa en redundancia, torsión, y acceso para inspección.", sol: "Argumento estructural 1 — RESISTENCIA A TORSIÓN: Un solo larguero no puede resistir la torsión aerodinámica (el momento de pitch). Dos largueros + skin = caja cajón cerrada → τ = T/(2A_m·t). Con un larguero la sección es abierta → rigidez torsional ~1000× menor.\n\nArgumento estructural 2 — REDUNDANCIA (FAIL-SAFE): Si el larguero frontal falla parcialmente (grieta de fatiga), el trasero lleva la carga hasta la próxima inspección. Con un solo larguero no hay redundancia → falla catastrófica.\n\nArgumento estructural 3 — DISTRIBUCIÓN DE CARGAS: El larguero frontal lleva ~65% de la carga de flexión y el trasero ~35%. Dos largueros más ligeros pesan menos que uno que lleve el 100% y son más fáciles de fabricar.\n\nArgumento de mantenimiento: El espacio entre los dos largueros forma el 'wet bay' (tanque de combustible integral). La inspección visual del skin y los largueros se hace desde el interior del tanque por paneles de acceso en la parte inferior del ala." },
          { level: "🔴 Difícil", q: "El ala de tu proyecto (Boeing/Airbus seleccionado) tiene semienverguera b=12m, carga de sustentación distribuida triangular desde w₀ en la raíz hasta 0 en la punta, masa del ala = 4,500 kg. Si n=2.5g y MTOW=70,000 kg: a) Calcula L_total del avión, b) L por semiala (restar peso del ala), c) Calcula w₀ para distribución triangular, d) Calcula M_raíz y V_raíz como cargas de diseño últimas.", hint: "L_semi = n×W_semi − W_ala×g. Carga triangular: L = w₀×b/2, M_raíz = L×b/3.", sol: "a) L_total = n×W = 2.5×70,000×9.81 = 1,716,750 N = 1,717 kN\n\nb) L_semiala = L_total/2 − W_ala×g/2 = 858,375 − 4,500×9.81/2 = 858,375 − 22,073 = 836,302 N = 836.3 kN (por semiala)\n\nc) Distribución triangular: L_semi = ½×w₀×b\n836,302 = ½×w₀×12,000 mm\nw₀ = 836,302/6,000 = 139.4 N/mm = 139.4 kN/m en la raíz\n\nd) V_raíz = L_semi = 836.3 kN (toda la sustentación de la semiala)\nM_raíz = L_semi × b/3 = 836,302 × 4,000 mm = 3,345 kN·m (centroide del triángulo a b/3=4m de la raíz)\n\nCargas últimas (×1.5): V_ult = 1,254 kN · M_ult = 5,017 kN·m\nEstos son los valores de diseño que debe resistir el larguero principal." },
        ],
      },
    ],
  },

  {
    id: 2,
    phase: "TEMA 2",
    title: "Cargas en Estructuras Aeronáuticas",
    sub: "Aerodinámicas, inerciales, térmicas y transferencia de cargas",
    color: "#FB923C",
    rgb: "251,146,60",
    icon: "⚡",
    exam: false,
    lessons: [
      {
        id: "2.1",
        title: "Clasificación de Cargas, Factor n y Diagrama V-n",
        dur: "45 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Aircraft Loads and Load Factor — FAA", url: "https://www.youtube.com/results?search_query=aircraft+loads+load+factor+n+diagram+FAA" },
          { lang: "🇪🇸", title: "Cargas en Estructuras de Aeronaves", url: "https://www.youtube.com/results?search_query=cargas+estructuras+aeronaves+factor+carga" },
        ],
        keyPoints: [
          "<strong>Cargas límite:</strong> máximas esperadas en operación · FS=1.0",
          "<strong>Cargas últimas:</strong> 1.5× cargas límite · sin falla estructural",
          "Factor de carga: <strong>n = L/W</strong> · n=1 (vuelo nivelado) · n=2.5 (maniobra max comercial)",
          "Cargas aerodinámicas: L, D, M — función de velocidad y ángulo de ataque",
          "Cargas inerciales: peso propio, fuerzas de inercia en maniobras (n×W)",
          "Cargas de presurización: tensión circunferencial en fuselaje",
          "Diagrama V-n: envolvente de vuelo — define los casos de carga de diseño",
        ],
        theory: [
          { t: "h2", v: "Clasificación de Cargas" },
          { t: "h3", v: "Por origen físico" },
          { t: "bullet", v: "<strong>Aerodinámicas:</strong> sustentación L, arrastre D, momentos de pitch · dependen de V² y ángulo de ataque" },
          { t: "bullet", v: "<strong>Inerciales:</strong> peso W=mg, fuerzas de inercia en maniobras (n−1)×W" },
          { t: "bullet", v: "<strong>Térmicas:</strong> gradientes de temperatura en bordes de ataque, nacelles → esfuerzos térmicos" },
          { t: "bullet", v: "<strong>Presurización:</strong> Δp entre cabina y exterior → tensión en fuselaje" },
          { t: "bullet", v: "<strong>Aterrizaje:</strong> cargas de impacto vertical (tren) · hasta 3g en aterrizaje duro" },
          { t: "h2", v: "Factor de Carga n y Envolvente FAR/CS 25" },
          { t: "formula", accent: "#FB923C", main: "n = L / W = a_total / g", sub: "n=1 → vuelo nivelado · n=2.5 → maniobra máxima (avión comercial) · n=−1 → negativo" },
          { t: "formula", accent: "#FB923C", main: "P_última = 1.5 × P_límite", sub: "Requisito mínimo FAR/CS 25 para aviación comercial certificada" },
          { t: "h3", v: "Cargas de Diseño según Condición de Vuelo" },
          { t: "table", headers: ["Condición", "Factor n", "Descripción"],
            rows: [
              ["Vuelo nivelado", "1.0", "Normal · L = W"],
              ["Maniobra positiva max", "+2.5", "Giro 66°, pull-up — rige diseño del ala"],
              ["Maniobra negativa", "−1.0", "Vuelo invertido · raro en comercial"],
              ["Ráfaga severa", "+2.0 a +3.5", "Ráfaga a V_cruise según FAR 25.341"],
              ["Aterrizaje duro", "2.0–3.0g", "Rige diseño del tren de aterrizaje"],
            ]
          },
          { t: "h2", v: "Transferencia de Cargas en el Ala" },
          { t: "p", v: "La distribución de sustentación a lo largo del ala no es uniforme. Para un ala elíptica (distribución óptima), la sustentación varía como la mitad de una elipse. Para diseño conservador, se usan distribuciones trapezoidales." },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Airbus A320: MTOW = 78,000 kg. Durante una maniobra de pull-up a n=2.5g, calcula: a) Sustentación total, b) Carga última de diseño, c) Fuerza en la raíz de CADA semiala (asume distribución simétrica).", hint: "L = n×W. P_ult = 1.5×L. Cada semiala lleva L/2.", sol: "W = 78,000 × 9.81 = 765,180 N = 765.2 kN\n\na) L = n×W = 2.5 × 765,180 = 1,912,950 N = 1,913 kN\n\nb) P_ult = 1.5 × 1,913 = 2,870 kN\n\nc) Fuerza por semiala = 1,913/2 = 956.5 kN\nMomento en raíz de semiala ≈ 956.5 kN × (envergadura_semi/3) ≈ 956.5 × (17.56/3) = 5,594 kN·m\n(Envergadura A320 = 35.1 m → semi = 17.56 m · carga equivalente actúa aprox a L/3 de la raíz)" },
          { level: "🟡 Medio", q: "Distribución de sustentación trapezoidal en semiala: w_raíz = 20 kN/m, w_punta = 5 kN/m, semienvergadura b=8 m. Calcula: a) Sustentación total de la semiala, b) Posición del centroide de la carga (distancia de la raíz), c) Momento flector en la raíz.", hint: "Divide en rectángulo + triángulo. Sustentación total = área del trapecio. x̄ ponderado.", sol: "Trapecio = rectángulo (w_punta×b) + triángulo (Δw×b/2)\n\na) L_semi = ½×(w_raíz + w_punta)×b = ½×(20+5)×8 = 100 kN\n\nb) Posición del centroide:\nRectángulo: L_rect = 5×8 = 40 kN · x_rect = 4 m\nTriángulo: L_tri = ½×15×8 = 60 kN · x_tri = 8/3 = 2.667 m (desde la raíz, donde la carga es mayor)\nWait — el triángulo decrece desde raíz hacia punta → centroide a 1/3×b desde la raíz\nx̄ = (40×4 + 60×8/3)/(100) = (160 + 160)/100 = 3.2 m desde la raíz\n\nc) M_raíz = L_semi × x̄ = 100 × 3.2 = 320 kN·m" },
          { level: "🔴 Difícil", q: "Una ráfaga de viento ascendente de intensidad U_de = 15 m/s golpea el A320 (MTOW=78,000 kg, S=122 m², a=5.5/rad, ρ=0.9 kg/m³) volando a V_c=230 m/s (EAS). Calcula: a) Incremento de sustentación ΔL por la ráfaga (FAR 25: ΔL = ½ρV²S×a×Kde×U_de/V donde Kde≈0.85), b) Nuevo factor de carga, c) ¿Excede el n_límite = 2.5?", hint: "ΔL = 0.5ρV²S × a × (Kde×U_de/V). n = (W + ΔL)/W.", sol: "ΔL = ½ × ρ × V × S × a × Kde × U_de\n= ½ × 0.9 × 230 × 122 × 5.5 × 0.85 × 15\n= ½ × 0.9 × 230 × 122 × 70.125\n= 0.5 × 0.9 × 230 × 8,555.25\n= 0.5 × 1,774,887\n= 887,440 N = 887.4 kN\n\nW = 765.2 kN (del ejercicio anterior)\nn_ráfaga = (W + ΔL)/W = (765.2 + 887.4)/765.2 = 1652.6/765.2 = 2.16\n\nn_total = 1 (vuelo nivelado) + 1.16 (incremento) = 2.16\n2.16 < 2.5 → No excede n_límite ✓\nPerо es significativo — el ala debe diseñarse para esta condición de ráfaga también." },
        ],
      },
      {
        id: "2.2",
        title: "Estimación de Cargas y Casos de Carga Críticos",
        dur: "40 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Aircraft Load Cases and Critical Conditions", url: "https://www.youtube.com/results?search_query=aircraft+load+cases+critical+conditions+FAR+25" },
          { lang: "🇪🇸", title: "Casos de Carga Críticos en Aeronaves", url: "https://www.youtube.com/results?search_query=casos+carga+criticos+aeronaves+diseño+estructural" },
        ],
        keyPoints: [
          "Los casos de carga críticos son los que dimensionan cada elemento estructural",
          "Carga límite = máxima esperada en operación · Carga última = 1.5× límite",
          "Condición A: maniobra positiva máxima (n=+2.5) → rige flexión del ala",
          "Condición B: ráfaga severa → puede superar la maniobra en condiciones específicas",
          "Condición C: presurización (fuselaje) → rige frames y skin del fuselaje",
          "El diseñador debe verificar TODOS los casos y encontrar el que dimensiona cada pieza",
        ],
        theory: [
          { t: "h2", v: "Casos de Carga de Diseño" },
          { t: "p", v: "Cada elemento estructural es dimensionado por un caso de carga específico. No hay un único caso que dimensione todo el avión — el diseñador debe evaluar todos y encontrar el caso crítico para cada elemento." },
          { t: "table", headers: ["Elemento", "Caso crítico", "Condición"],
            rows: [
              ["Larguero ala (flexión)", "Maniobra n=+2.5 a V_A", "Carga límite positiva máxima"],
              ["Skin ala superior", "Maniobra n=+2.5 (compresión)", "Pandeo + Von Mises"],
              ["Skin ala inferior", "Maniobra n=−1.0 (compresión)", "Tensión invertida"],
              ["Tren de aterrizaje", "Aterrizaje duro 3g", "Impacto vertical + horizontal"],
              ["Frames fuselaje", "Presurización Δp=8.7 psi", "Tensión circunferencial"],
              ["Empenaje horizontal", "Maniobra de pitch brusco", "Flexión + torsión"],
            ]
          },
          { t: "h3", v: "Estimación de Cargas Aerodinámicas" },
          { t: "p", v: "Para una estimación inicial de la distribución de sustentación en el ala, se usa la teoría de la línea de sustentación de Prandtl. Para diseño inicial, la distribución elíptica da la mínima resistencia inducida y es la referencia:" },
          { t: "formula", accent: "#FB923C", main: "w(y) = w₀ × √(1 − (2y/b)²)", sub: "w₀ = sustentación máxima en la raíz · y = posición a lo largo de la envergadura · b = envergadura total" },
          { t: "h3", v: "Carga de Presurización" },
          { t: "formula", accent: "#FB923C", main: "σ_hoop = Δp × r / t   ·   σ_axial = Δp × r / 2t", sub: "Δp = diferencial de presión · r = radio del fuselaje · t = espesor del skin · σ_hoop = tensión circunferencial" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Fuselaje circular de r=2.1m, Δp=57 kPa (diferencial típico A320), t=2mm (skin de Al). Calcula: a) Tensión hoop, b) Tensión axial, c) FS respecto a Al 2024-T3 (σ_y=324 MPa).", hint: "σ_hoop = Δp×r/t. σ_axial = Δp×r/(2t). Convertir unidades: Pa×m/m = Pa.", sol: "a) σ_hoop = 57,000 × 2,100 / 2 = 59,850,000 Pa / (1 mm²/10⁻⁶m²) ... \nUsando unidades consistentes en N y mm:\nΔp = 57,000 Pa = 0.057 N/mm² · r = 2,100 mm · t = 2 mm\nσ_hoop = 0.057 × 2,100 / 2 = 59.85 MPa\n\nb) σ_axial = 0.057 × 2,100 / (2×2) = 29.93 MPa\n\nc) FS_hoop = 324/59.85 = 5.41 ✓ (la presurización sola no dimensiona el skin — las cargas de flexión del fuselaje son más severas)" },
          { level: "🟡 Medio", q: "Distribución elíptica de sustentación en el ala: w(y) = w₀√(1−(2y/b)²), b=28m, W_total = 750 kN, n=2.5. Calcula: a) w₀, b) Sustentación de la semiala (integración), c) Posición del centroide de carga (momento estático).", hint: "L_total = n×W. Integra w(y) de 0 a b/2 = π×b/4×w₀. x̄ = ∫yw(y)dy / ∫w(y)dy.", sol: "a) L_total = n×W = 2.5×750 = 1,875 kN\nL_semiala = 937.5 kN\n∫₀^(b/2) w₀√(1−(2y/b)²) dy = w₀ × πb/8\n937,500 = w₀ × π × 28,000/8 = w₀ × 10,996\nw₀ = 85.3 N/mm = 85.3 kN/m\n\nb) L_semi = 937.5 kN (ya calculado)\n\nc) ∫₀^(b/2) y×w(y)dy = w₀×b²/8... usando la integral conocida de la distribución elíptica:\nx̄_elíptica = 4b/(3π) × (b/2) / (πb/8) ... el centroide de la carga elíptica está a 4/(3π) × (b/2) = 4/(3π) × 7,000 = 2,970 mm ≈ 3.0 m de la raíz\nM_raíz = 937,500 × 2,970 = 2,784,375 kN·mm = 2,784 kN·m" },
          { level: "🔴 Difícil", q: "El empenaje horizontal de tu aeronave tiene: S_HT = 31 m², b_HT = 12.45 m, AR = 5. Se requiere un momento de maniobra de cabeceo de M_pitch = −1,800 kN·m (nariz hacia abajo). Modelando el empenaje como viga en voladizo: a) Calcula la fuerza resultante en el empenaje, b) La distribución trapezoidal (w_raíz = 2×w_punta), c) M_raíz y V_raíz de diseño, d) Cargas últimas.", hint: "F_HT = M_pitch / L_arm (L_arm ≈ distancia del CG al 25% de la cuerda del HT). Carga trapezoidal: F = (w_r+w_p)/2 × b.", sol: "Asumiendo brazo del empenaje L_arm = 15 m (típico para avión comercial medio):\n\na) F_HT = M_pitch / L_arm = 1,800,000 / 15,000 mm = 120 N/mm... \nConvirtiendo: F_HT = 1,800 kN·m / 15 m = 120 kN (hacia abajo, para generar momento nariz-abajo)\n\nb) Distribución trapezoidal, semienvergadura = 6.225 m:\n(w_r + w_p)/2 × 6,225 = 60,000 N (fuerza por semiala = 60 kN)\nCon w_r = 2w_p: (2w_p + w_p)/2 × 6,225 = 60,000\nw_p = 60,000/(1.5×6,225) = 6.43 N/mm · w_r = 12.85 N/mm\n\nc) x̄ = (w_r/3 + w_p×2/3)/(w_r+w_p) × b_semi ... centroide del trapecio:\nx̄ = b/3 × (w_r+2w_p)/(w_r+w_p) = 6225/3 × (12.85+12.86)/(12.85+6.43) = 2075 × 25.71/19.28 = 2,763 mm\nV_raíz = 60 kN · M_raíz = 60 × 2,763 mm = 165,780 kN·mm = 165.8 kN·m\n\nd) V_ult = 1.5×60 = 90 kN · M_ult = 1.5×165.8 = 248.7 kN·m" },
        ],
      },
    ],
  },

  {
    id: 3,
    phase: "TEMA 3",
    title: "Introducción a la Elasticidad",
    sub: "⚠️ PRIORIDAD — Parcial 13 de mayo",
    color: "#F43F5E",
    rgb: "244,63,94",
    icon: "🎯",
    exam: true,
    lessons: [
      {
        id: "3.1",
        title: "Desplazamientos, Deformaciones y Esfuerzo",
        dur: "50 min",
        priority: true,
        videos: [
          { lang: "🇺🇸", title: "Stress and Strain - The Efficient Engineer", url: "https://www.youtube.com/results?search_query=stress+strain+tensor+efficient+engineer" },
          { lang: "🇺🇸", title: "Introduction to Elasticity - MIT OCW", url: "https://www.youtube.com/results?search_query=introduction+elasticity+stress+strain+MIT" },
          { lang: "🇪🇸", title: "Tensor de Esfuerzos - Mecánica de Medios Continuos", url: "https://www.youtube.com/results?search_query=tensor+esfuerzos+deformaciones+elasticidad" },
        ],
        keyPoints: [
          "Esfuerzo normal: <strong>σ = F/A</strong> — actúa perpendicular a la sección",
          "Esfuerzo cortante: <strong>τ = V/A</strong> — actúa paralelo a la sección",
          "Deformación unitaria normal: <strong>ε = ΔL/L₀</strong> — adimensional",
          "Deformación unitaria cortante: <strong>γ = Δx/h</strong> — cambio de ángulo recto",
          "El tensor de esfuerzos tiene 9 componentes (6 independientes por simetría)",
        ],
        theory: [
          { t: "h2", v: "El Tensor de Esfuerzos" },
          { t: "p", v: "El estado de esfuerzos en un punto queda completamente definido por el tensor de esfuerzos. Para un punto interior de un sólido, las componentes son:" },
          { t: "tensor", label: "[σ] =", rows: [["σₓ","τₓᵧ","τₓᵤ"],["τᵧₓ","σᵧ","τᵧᵤ"],["τᵤₓ","τᵤᵧ","σᵤ"]] },
          { t: "p", v: "Por simetría del tensor: τₓᵧ = τᵧₓ, τₓᵤ = τᵤₓ, τᵧᵤ = τᵤᵧ → solo 6 componentes independientes." },
          { t: "h3", v: "Esfuerzo Normal (σ)" },
          { t: "formula", accent: "#F43F5E", main: "σ = F_n / A", sub: "F_n = fuerza perpendicular al plano · Positivo = tensión · Negativo = compresión" },
          { t: "h3", v: "Esfuerzo Cortante (τ)" },
          { t: "formula", accent: "#F43F5E", main: "τ = F_t / A", sub: "F_t = fuerza tangencial al plano · [MPa = N/mm²]" },
          { t: "h2", v: "Deformación Unitaria" },
          { t: "h3", v: "Deformación Normal (ε)" },
          { t: "formula", accent: "#F43F5E", main: "ε = ΔL / L₀ = (L_f − L₀) / L₀", sub: "Adimensional · Positivo = elongación · Negativo = compresión" },
          { t: "h3", v: "Deformación Cortante (γ)" },
          { t: "formula", accent: "#F43F5E", main: "γ = tan(φ) ≈ φ", sub: "φ = cambio en el ángulo recto original · Para ángulos pequeños: γ ≈ φ [rad]" },
          { t: "h3", v: "Coeficiente de Poisson (ν)" },
          { t: "formula", accent: "#F43F5E", main: "ν = −ε_transversal / ε_axial", sub: "Al tensionar en x, el material se contrae en y y z · Aluminio: ν ≈ 0.33 · Acero: ν ≈ 0.30" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Una barra de acero de sección circular (d = 20 mm) soporta una carga axial de tensión F = 50 kN. Calcula: a) Esfuerzo normal σ, b) Si E = 200 GPa y L = 500 mm, calcula la deformación unitaria ε y la elongación δ.",
            hint: "A = πd²/4. σ = F/A. ε = σ/E. δ = εL.",
            sol: "a) A = π(20)²/4 = 314.16 mm²\nσ = 50,000 / 314.16 = 159.2 MPa\n\nb) ε = σ/E = 159.2/200,000 = 7.96 × 10⁻⁴\nδ = ε × L = 7.96×10⁻⁴ × 500 = 0.398 mm ≈ 0.4 mm",
          },
          {
            level: "🟡 Medio",
            q: "Un elemento de Al 2024-T3 (E = 73 GPa, ν = 0.33) tiene σₓ = 100 MPa, σᵧ = −40 MPa, σᵤ = 0 (estado plano de esfuerzos). Calcula las deformaciones unitarias εₓ, εᵧ, εᵤ usando las relaciones constitutivas.",
            hint: "εₓ = (σₓ − ν(σᵧ+σᵤ))/E. Aplica para cada dirección.",
            sol: "εₓ = (σₓ − ν·σᵧ)/E = (100 − 0.33×(−40))/73,000\n= (100 + 13.2)/73,000 = 113.2/73,000 = 1.55 × 10⁻³\n\nεᵧ = (σᵧ − ν·σₓ)/E = (−40 − 0.33×100)/73,000\n= (−40 − 33)/73,000 = −73/73,000 = −1.00 × 10⁻³\n\nεᵤ = −ν(σₓ+σᵧ)/E = −0.33×(100−40)/73,000\n= −0.33×60/73,000 = −2.71 × 10⁻⁴\n\nNota: εᵤ ≠ 0 aunque σᵤ = 0 por efecto Poisson.",
          },
          {
            level: "🔴 Difícil",
            q: "Un cubo de aluminio (E = 73 GPa, ν = 0.33) está bajo estado triaxial: σₓ = 80 MPa, σᵧ = 60 MPa, σᵤ = 40 MPa, τₓᵧ = 30 MPa, τₓᵤ = 0, τᵧᵤ = 0. Calcula: a) Todas las deformaciones unitarias (εₓ, εᵧ, εᵤ, γₓᵧ), b) La variación volumétrica ΔV/V (dilatación cúbica), c) Verifica usando el módulo de compresibilidad K = E/[3(1−2ν)].",
            hint: "Dilatación: e = εₓ+εᵧ+εᵤ = (1−2ν)(σₓ+σᵧ+σᵤ)/E. γ = τ/G, G = E/[2(1+ν)].",
            sol: "a) Relaciones constitutivas generalizadas:\nεₓ = [σₓ−ν(σᵧ+σᵤ)]/E = [80−0.33(60+40)]/73000 = [80−33]/73000 = 6.44×10⁻⁴\nεᵧ = [σᵧ−ν(σₓ+σᵤ)]/E = [60−0.33(80+40)]/73000 = [60−39.6]/73000 = 2.79×10⁻⁴\nεᵤ = [σᵤ−ν(σₓ+σᵧ)]/E = [40−0.33(80+60)]/73000 = [40−46.2]/73000 = −8.49×10⁻⁵\nG = E/[2(1+ν)] = 73000/[2×1.33] = 27,444 MPa\nγₓᵧ = τₓᵧ/G = 30/27,444 = 1.09×10⁻³\n\nb) e = εₓ+εᵧ+εᵤ = 6.44×10⁻⁴+2.79×10⁻⁴−8.49×10⁻⁵ = 8.38×10⁻⁴\nΔV/V = 8.38×10⁻⁴ (expansión)\n\nc) K = 73000/[3(1−0.66)] = 73000/1.02 = 71,569 MPa\np_medio = (80+60+40)/3 = 60 MPa\ne = p/K = 60/71,569 = 8.38×10⁻⁴ ✓ Coincide!",
          },
        ],
      },
      {
        id: "3.2",
        title: "Ecuaciones de Equilibrio y Relaciones Esfuerzo-Deformación",
        dur: "55 min",
        priority: true,
        videos: [
          { lang: "🇺🇸", title: "Equations of Equilibrium in Elasticity", url: "https://www.youtube.com/results?search_query=equations+equilibrium+elasticity+stress+field" },
          { lang: "🇪🇸", title: "Ecuaciones de Equilibrio y Compatibilidad", url: "https://www.youtube.com/results?search_query=ecuaciones+equilibrio+elasticidad+esfuerzos" },
        ],
        keyPoints: [
          "Ecuaciones de equilibrio: <strong>∂σₓ/∂x + ∂τₓᵧ/∂y + Xb = 0</strong>",
          "Ley de Hooke generalizada: 6 ecuaciones para 6 componentes de esfuerzo",
          "Módulo de elasticidad en corte: <strong>G = E / [2(1+ν)]</strong>",
          "Relaciones constitutivas conectan esfuerzos ↔ deformaciones",
          "Compatibilidad: las deformaciones deben ser físicamente posibles (sin huecos)",
        ],
        theory: [
          { t: "h2", v: "Ecuaciones de Equilibrio (en el interior del sólido)" },
          { t: "p", v: "Para que un punto interior esté en equilibrio, las variaciones del tensor de esfuerzos más las fuerzas de cuerpo deben cancelarse:" },
          { t: "formula", accent: "#F43F5E", main: "∂σₓ/∂x + ∂τₓᵧ/∂y + ∂τₓᵤ/∂z + Xb = 0", sub: "Equilibrio en dirección x (análogo para y, z)" },
          { t: "p", v: "Xb, Yb, Zb son fuerzas de cuerpo por unidad de volumen (ej: gravedad → Yb = −ρg)." },
          { t: "h2", v: "Ley de Hooke Generalizada (Isótropo)" },
          { t: "formula", accent: "#F43F5E", main: "εₓ = [σₓ − ν(σᵧ+σᵤ)] / E", sub: "Análogo para εᵧ y εᵤ. Para cortante: γₓᵧ = τₓᵧ/G" },
          { t: "formula", accent: "#F43F5E", main: "G = E / [2(1+ν)]", sub: "Módulo de elasticidad en cortante — para Al 2024: G ≈ 27.4 GPa" },
          { t: "h3", v: "Relaciones inversas (esfuerzo en función de deformación)" },
          { t: "formula", accent: "#F43F5E", main: "σₓ = λ·e + 2G·εₓ", sub: "λ = νE/[(1+ν)(1−2ν)] (constante de Lamé) · e = εₓ+εᵧ+εᵤ (dilatación cúbica)" },
          { t: "h2", v: "Ecuaciones de Compatibilidad" },
          { t: "p", v: "Las deformaciones no pueden ser arbitrarias — deben ser compatibles (el sólido no puede desarrollar huecos ni superposiciones). La condición de Saint-Venant para 2D es:" },
          { t: "formula", accent: "#F43F5E", main: "∂²εₓ/∂y² + ∂²εᵧ/∂x² = ∂²γₓᵧ/∂x∂y", sub: "Ecuación de compatibilidad de Saint-Venant en estado plano" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Para Al 2024-T3 (E = 73 GPa, ν = 0.33): a) Calcula G el módulo de corte, b) Si γₓᵧ = 2×10⁻³, ¿cuánto es τₓᵧ?",
            hint: "G = E/[2(1+ν)]. τ = G·γ.",
            sol: "a) G = 73,000 / [2(1+0.33)] = 73,000 / 2.66 = 27,444 MPa ≈ 27.4 GPa\n\nb) τₓᵧ = G × γₓᵧ = 27,444 × 2×10⁻³ = 54.9 MPa",
          },
          {
            level: "🟡 Medio",
            q: "Un estado de esfuerzos en un punto es: σₓ = 150 MPa, σᵧ = −50 MPa, τₓᵧ = 80 MPa (E = 73 GPa, ν = 0.33). Calcula: a) G, b) Todas las deformaciones unitarias εₓ, εᵧ, εᵤ, γₓᵧ, c) ¿Cuánto varía el volumen (ΔV/V)?",
            hint: "Aplica Ley de Hooke generalizada. ΔV/V = εₓ+εᵧ+εᵤ.",
            sol: "a) G = 27,444 MPa (igual que antes)\n\nb) εₓ = [150−0.33(−50)]/73000 = [150+16.5]/73000 = 2.28×10⁻³\nεᵧ = [−50−0.33(150)]/73000 = [−50−49.5]/73000 = −1.36×10⁻³\nεᵤ = −0.33(150−50)/73000 = −4.52×10⁻⁴\nγₓᵧ = 80/27,444 = 2.91×10⁻³\n\nc) ΔV/V = 2.28×10⁻³−1.36×10⁻³−4.52×10⁻⁴ = 4.68×10⁻⁴",
          },
          {
            level: "🔴 Difícil",
            q: "Verifica si el siguiente campo de deformaciones es compatible en 2D:\nεₓ = Axy², εᵧ = Bx²y, γₓᵧ = Cx²y² (A, B, C son constantes)\n¿Qué condición debe cumplir C en términos de A y B?",
            hint: "Aplica ∂²εₓ/∂y² + ∂²εᵧ/∂x² = ∂²γₓᵧ/∂x∂y. Calcula cada derivada.",
            sol: "∂εₓ/∂y = 2Axy → ∂²εₓ/∂y² = 2Ax\n\n∂εᵧ/∂x = 2Bxy → ∂²εᵧ/∂x² = 2By\n\n∂γₓᵧ/∂x = 2Cxy² → ∂²γₓᵧ/∂x∂y = 4Cxy\n\nCondición de compatibilidad:\n2Ax + 2By = 4Cxy\n\nEsto debe cumplirse para TODOS los valores de x e y.\nPero el lado izquierdo es lineal en x e y por separado,\nmientras el derecho es producto xy.\n\nEsto solo se satisface si A = 0, B = 0, C = 0.\nEl campo de deformaciones propuesto NO es compatible para valores generales de A, B, C.\nSolo es compatible en el caso trivial.",
          },
        ],
      },
      {
        id: "3.3",
        title: "Esfuerzos Principales y Círculo de Mohr",
        dur: "65 min",
        priority: true,
        videos: [
          { lang: "🇺🇸", title: "Mohr's Circle - The Efficient Engineer (BEST)", url: "https://www.youtube.com/results?search_query=mohr+circle+stress+efficient+engineer" },
          { lang: "🇺🇸", title: "Principal Stresses Step by Step - Engineer4Free", url: "https://www.youtube.com/results?search_query=principal+stresses+mohr+circle+engineer4free" },
          { lang: "🇪🇸", title: "Círculo de Mohr Completo - Paso a Paso", url: "https://www.youtube.com/results?search_query=circulo+mohr+esfuerzos+principales+paso+a+paso" },
        ],
        keyPoints: [
          "<strong>Esfuerzos principales σ₁, σ₂:</strong> máximo y mínimo normal — en esos planos τ = 0",
          "<strong>τ_max = (σ₁−σ₂)/2</strong> — ocurre a 45° de los planos principales",
          "Círculo de Mohr: representación gráfica de todos los estados posibles en un punto",
          "Centro: C = (σₓ+σᵧ)/2 · Radio: R = √[((σₓ−σᵧ)/2)²+τ²]",
          "Rotación de 2θ en el círculo = rotación de θ en el elemento real",
        ],
        theory: [
          { t: "h2", v: "Transformación de Esfuerzos en 2D" },
          { t: "p", v: "El estado de esfuerzos en un punto no cambia, pero sus componentes sí dependen de la orientación del sistema de referencia. Las ecuaciones de transformación son:" },
          { t: "formula", accent: "#F43F5E", main: "σₙ = (σₓ+σᵧ)/2 + (σₓ−σᵧ)/2·cos2θ + τₓᵧ·sin2θ", sub: "Esfuerzo normal en plano orientado θ" },
          { t: "formula", accent: "#F43F5E", main: "τ = −(σₓ−σᵧ)/2·sin2θ + τₓᵧ·cos2θ", sub: "Esfuerzo cortante en el mismo plano" },
          { t: "h2", v: "Esfuerzos Principales" },
          { t: "formula", accent: "#F43F5E", main: "σ₁,₂ = (σₓ+σᵧ)/2 ± √[((σₓ−σᵧ)/2)² + τₓᵧ²]", sub: "σ₁ = máximo · σ₂ = mínimo · En estos planos: τ = 0" },
          { t: "formula", accent: "#F43F5E", main: "τ_max = √[((σₓ−σᵧ)/2)² + τₓᵧ²] = (σ₁−σ₂)/2", sub: "Ocurre en planos a 45° de los planos principales" },
          { t: "h2", v: "Círculo de Mohr — Construcción" },
          { t: "bullet", v: "<strong>Paso 1:</strong> Grafica los puntos A(σₓ, τₓᵧ) y B(σᵧ, −τₓᵧ) en el plano σ-τ" },
          { t: "bullet", v: "<strong>Paso 2:</strong> El centro C está en ((σₓ+σᵧ)/2, 0) — punto medio de AB" },
          { t: "bullet", v: "<strong>Paso 3:</strong> El radio R = distancia de C a A = τ_max" },
          { t: "bullet", v: "<strong>Paso 4:</strong> σ₁ = C + R (intersección derecha con eje σ) · σ₂ = C − R" },
          { t: "bullet", v: "<strong>Paso 5:</strong> Rotar 2θ en el círculo para encontrar esfuerzos en cualquier plano a θ del original" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "Estado de esfuerzos: σₓ = 80 MPa, σᵧ = 20 MPa, τₓᵧ = 30 MPa. Calcula: a) σ₁ y σ₂, b) τ_max, c) Ángulo θₚ de los planos principales.",
            hint: "Centro C = (σₓ+σᵧ)/2. Radio R = √(((σₓ-σᵧ)/2)²+τ²). tan(2θₚ) = 2τₓᵧ/(σₓ-σᵧ).",
            sol: "a) C = (80+20)/2 = 50 MPa\nR = √((80−20)/2)² + 30²) = √(900+900) = √1800 = 42.43 MPa\nσ₁ = 50 + 42.43 = 92.43 MPa\nσ₂ = 50 − 42.43 = 7.57 MPa\n\nb) τ_max = R = 42.43 MPa\n\nc) tan(2θₚ) = 2×30/(80−20) = 60/60 = 1 → 2θₚ = 45° → θₚ = 22.5°",
          },
          {
            level: "🟡 Medio",
            q: "Un punto en el skin del ala tiene: σₓ = 120 MPa (tensión), σᵧ = −30 MPa (compresión), τₓᵧ = 50 MPa. Construye el Círculo de Mohr y encuentra: a) σ₁, σ₂, b) τ_max, c) Esfuerzos en el plano girado θ = 30°.",
            hint: "Para θ = 30°, usa las ecuaciones de transformación con 2θ = 60°.",
            sol: "C = (120+(−30))/2 = 45 MPa\nR = √((120−(−30))/2)² + 50²) = √(75² + 50²) = √(5625+2500) = √8125 = 90.14 MPa\n\na) σ₁ = 45 + 90.14 = 135.14 MPa · σ₂ = 45 − 90.14 = −45.14 MPa\n\nb) τ_max = 90.14 MPa\n\nc) Para θ = 30° (2θ = 60°):\nPrimero: 2θₚ = arctan(2×50/150) = arctan(0.667) = 33.69°\nÁngulo en círculo desde A: 2θ − 2θₚ = 60° − 33.69° = 26.31°\nσₙ = 45 + 90.14×cos(26.31°+33.69°)... \nUsando fórmula directa:\nσₙ = 45 + 75×cos60° + 50×sin60° = 45 + 37.5 + 43.3 = 125.8 MPa\nτ = −75×sin60° + 50×cos60° = −64.95 + 25 = −39.95 MPa",
          },
          {
            level: "🔴 Difícil",
            q: "Estado TRIAXIAL en un punto crítico de un larguero: σₓ = 200 MPa, σᵧ = 80 MPa, σᵤ = 40 MPa, τₓᵧ = 60 MPa, τₓᵤ = 0, τᵧᵤ = 0. Calcula: a) Los 3 esfuerzos principales (los planos τₓᵤ=τᵧᵤ=0 simplifican), b) El τ_max absoluto (considera los 3 círculos de Mohr), c) Aplica Von Mises: ¿falla con σ_y = 324 MPa?",
            hint: "Con τₓᵤ=τᵧᵤ=0, σᵤ ya es principal. Busca σ₁,σ₂ en el plano x-y. τ_max_abs = max de los 3 pares.",
            sol: "a) Como τₓᵤ=τᵧᵤ=0, σᵤ = 40 MPa es un esfuerzo principal: σ₃ = 40 MPa\nEn el plano x-y: C = (200+80)/2 = 140 MPa\nR = √(60² + 60²) = √7200 = 84.85 MPa\nσ₁ = 140 + 84.85 = 224.85 MPa\nσ₂ = 140 − 84.85 = 55.15 MPa\nOrden: σ₁=224.85 > σ₂=55.15 > σ₃=40 MPa\n\nb) τ_max absoluto = max de:\n(σ₁−σ₂)/2 = (224.85−55.15)/2 = 84.85 MPa\n(σ₁−σ₃)/2 = (224.85−40)/2 = 92.43 MPa ← MÁXIMO\n(σ₂−σ₃)/2 = (55.15−40)/2 = 7.58 MPa\nτ_max_abs = 92.43 MPa\n\nc) Von Mises general:\nσ_VM = (1/√2)√[(224.85−55.15)²+(55.15−40)²+(40−224.85)²]\n= (1/√2)√[28,800+229.8+34,153]\n= (1/√2)√63,183 = 177.9 MPa\nFS = 324/177.9 = 1.82 > 1.5 → No falla ✓",
          },
        ],
      },
      {
        id: "3.4",
        title: "Relaciones Lineales Esfuerzo-Deformación y Elasticidad 2D",
        dur: "60 min",
        priority: true,
        videos: [
          { lang: "🇺🇸", title: "Plane Stress vs Plane Strain - Explained", url: "https://www.youtube.com/results?search_query=plane+stress+plane+strain+difference+explained" },
          { lang: "🇺🇸", title: "Generalized Hooke's Law", url: "https://www.youtube.com/results?search_query=generalized+hooke+law+3D+stress+strain" },
          { lang: "🇪🇸", title: "Esfuerzo Plano y Deformación Plana", url: "https://www.youtube.com/results?search_query=esfuerzo+plano+deformacion+plana+diferencia" },
        ],
        keyPoints: [
          "<strong>Esfuerzo plano:</strong> σᵤ = τₓᵤ = τᵧᵤ = 0 — placas delgadas, skin del ala",
          "<strong>Deformación plana:</strong> εᵤ = γₓᵤ = γᵧᵤ = 0 — sólidos muy largos en z",
          "En esfuerzo plano: εᵤ = −ν(σₓ+σᵧ)/E ≠ 0 aunque σᵤ = 0",
          "La función de Airy φ satisface ∇⁴φ = 0 — resuelve completamente el problema 2D",
          "Aplicación directa: skin del ala = esfuerzo plano · Fuselaje largo = deformación plana",
        ],
        theory: [
          { t: "h2", v: "Estado Plano de Esfuerzos (Plane Stress)" },
          { t: "p", v: "Se aplica a placas delgadas donde las cargas actúan en el plano de la placa. El skin del ala es el ejemplo clásico en aeronáutica." },
          { t: "formula", accent: "#F43F5E", main: "σᵤ = 0, τₓᵤ = 0, τᵧᵤ = 0", sub: "Condición de esfuerzo plano · Pero εᵤ ≠ 0 (existe deformación fuera del plano por Poisson)" },
          { t: "formula", accent: "#F43F5E", main: "εᵤ = −ν(σₓ+σᵧ)/E", sub: "Deformación fuera del plano en estado de esfuerzo plano" },
          { t: "h3", v: "Relaciones constitutivas en esfuerzo plano" },
          { t: "formula", accent: "#F43F5E", main: "εₓ = (σₓ−νσᵧ)/E · εᵧ = (σᵧ−νσₓ)/E · γₓᵧ = τₓᵧ/G", sub: "Sistema completo para esfuerzo plano isótropo" },
          { t: "h2", v: "Estado Plano de Deformación (Plane Strain)" },
          { t: "p", v: "Se aplica a sólidos muy largos en la dirección z (presas, túneles, fuselajes largos). Las secciones transversales no se deforman en z." },
          { t: "formula", accent: "#F43F5E", main: "εᵤ = 0, γₓᵤ = 0, γᵧᵤ = 0", sub: "Condición de deformación plana · Pero σᵤ ≠ 0" },
          { t: "formula", accent: "#F43F5E", main: "σᵤ = ν(σₓ+σᵧ)", sub: "Esfuerzo fuera del plano en deformación plana" },
          { t: "h2", v: "Función de Airy — Solución General 2D" },
          { t: "p", v: "La función de esfuerzos de Airy φ(x,y) define automáticamente un campo de esfuerzos en equilibrio:" },
          { t: "formula", accent: "#F43F5E", main: "σₓ = ∂²φ/∂y² · σᵧ = ∂²φ/∂x² · τₓᵧ = −∂²φ/∂x∂y", sub: "Cualquier φ que satisfaga ∇⁴φ = 0 es una solución válida" },
        ],
        problems: [
          {
            level: "🟢 Fácil",
            q: "El skin de un ala (esfuerzo plano) tiene σₓ = 90 MPa, σᵧ = 30 MPa (E = 73 GPa, ν = 0.33). Calcula εᵤ (la deformación fuera del plano). Si el skin tiene t = 2 mm, ¿cuánto cambia su espesor?",
            hint: "εᵤ = −ν(σₓ+σᵧ)/E. Δt = εᵤ × t.",
            sol: "εᵤ = −0.33×(90+30)/73,000 = −0.33×120/73,000 = −5.42×10⁻⁴\n\nΔt = εᵤ × t = −5.42×10⁻⁴ × 2 mm = −1.08×10⁻³ mm\n\nEl skin se adelgaza 0.001 mm (prácticamente imperceptible, pero importante en fatiga)",
          },
          {
            level: "🟡 Medio",
            q: "Verifica que φ = A(x³y − xy³) es una función de Airy válida (∇⁴φ = 0). Luego calcula σₓ, σᵧ, τₓᵧ. ¿Qué tipo de problema físico representa?",
            hint: "∇⁴φ = ∂⁴φ/∂x⁴ + 2∂⁴φ/∂x²∂y² + ∂⁴φ/∂y⁴. Para cada derivada, aplica regla del producto.",
            sol: "φ = A(x³y − xy³)\n∂φ/∂x = A(3x²y − y³) → ∂²φ/∂x² = 6Axy → ∂⁴φ/∂x⁴ = 0\n∂φ/∂y = A(x³ − 3xy²) → ∂²φ/∂y² = −6Axy → ∂⁴φ/∂y⁴ = 0\n∂³φ/∂x²∂y = 6Ax → ∂⁴φ/∂x²∂y² = 0\n∇⁴φ = 0+0+0 = 0 ✓ Es válida\n\nEsfuerzos:\nσₓ = ∂²φ/∂y² = −6Axy\nσᵧ = ∂²φ/∂x² = 6Axy\nτₓᵧ = −∂²φ/∂x∂y = −A(3x²−3y²) = −3A(x²−y²)\n\nRepresenta un estado de esfuerzo de flexión pura antisimétrica.",
          },
          {
            level: "🔴 Difícil",
            q: "Un panel de skin largo en z (deformación plana) tiene σₓ = 100 MPa, σᵧ = 60 MPa, τₓᵧ = 40 MPa (E=73 GPa, ν=0.33). Calcula: a) σᵤ, b) εₓ, εᵧ, γₓᵧ bajo deformación plana, c) Compara εₓ con el caso de esfuerzo plano. Explica la diferencia física.",
            hint: "Deformación plana: εₓ = [(1-ν²)σₓ − ν(1+ν)σᵧ]/E. Equivalente a E' = E/(1-ν²), ν' = ν/(1-ν).",
            sol: "a) σᵤ = ν(σₓ+σᵧ) = 0.33×(100+60) = 52.8 MPa\n\nb) Bajo deformación plana:\nεₓ = [σₓ−ν(σᵧ+σᵤ)]/E = [100−0.33(60+52.8)]/73000\n= [100−37.2]/73000 = 8.60×10⁻⁴\nεᵧ = [σᵧ−ν(σₓ+σᵤ)]/E = [60−0.33(100+52.8)]/73000\n= [60−50.4]/73000 = 1.32×10⁻⁴\nγₓᵧ = τₓᵧ/G = 40/27444 = 1.46×10⁻³\n(Verificación: εᵤ = [σᵤ−ν(σₓ+σᵧ)]/E = [52.8−52.8]/73000 = 0 ✓)\n\nc) Esfuerzo plano (σᵤ=0):\nεₓ = [100−0.33×60]/73000 = [100−19.8]/73000 = 1.098×10⁻³\n\nDiferencia: εₓ_planodeform = 8.60×10⁻⁴ vs εₓ_planoesfuerzo = 1.098×10⁻³\nRazón: en deformación plana, σᵤ existe y reduce εₓ adicional. El material 'está confinado' en z → comportamiento más rígido.",
          },
        ],
      },
    ],
  },

  // ─── FASE 4 ───────────────────────────────────────────────────────────────
  {
    id: 4,
    phase: "TEMA 4",
    title: "Torsión Avanzada",
    sub: "Secciones arbitrarias, circulares, delgadas, warping, multiceldas",
    color: "#A78BFA",
    rgb: "167,139,250",
    icon: "🌀",
    exam: false,
    lessons: [
      {
        id: "4.1",
        title: "Torsión: De Barras Sólidas a Secciones Cajón",
        dur: "70 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Torsion of Non-Circular Sections", url: "https://www.youtube.com/results?search_query=torsion+non+circular+sections+warping+thin+walled" },
          { lang: "🇺🇸", title: "Bredt Formula Thin Walled Torsion", url: "https://www.youtube.com/results?search_query=bredt+formula+thin+walled+closed+section+torsion" },
          { lang: "🇪🇸", title: "Torsión Secciones Arbitrarias y Cajón", url: "https://www.youtube.com/results?search_query=torsion+secciones+arbitrarias+cajon+alas+español" },
        ],
        keyPoints: [
          "Sección circular sólida: <strong>τ = Tr/J</strong> · J = πd⁴/32",
          "Sección rectangular angosta: <strong>τ_max = T·t_max/J_t</strong> · J_t = Σbt³/3",
          "Sección cerrada (Bredt): <strong>τ = T/(2A_m·t)</strong> — hasta 1000× más eficiente",
          "Alabeo (warping): secciones abiertas se alabean bajo torsión — complicación adicional",
          "Sección multicelda: flujos en cada celda acoplados — sistema de ecuaciones",
          "Ángulo de giro: <strong>φ = TL/(GJ_ef)</strong> donde J_ef depende de la geometría",
        ],
        theory: [
          { t: "h2", v: "Torsión en Barras Circulares (Repaso y Profundización)" },
          { t: "formula-row", accent: "#A78BFA", items: [
            { fm: "τ = T·r / J", fd: "Esfuerzo cortante" },
            { fm: "φ = TL / GJ", fd: "Ángulo de giro [rad]" },
            { fm: "J = πd⁴/32", fd: "Sólido circular" },
          ]},
          { t: "h2", v: "Barras con Sección Rectangular Angosta (Thin Open)"},
          { t: "p", v: "Para secciones rectangulares con b >> t (alas de perfil, patines de larguero abierto):" },
          { t: "formula-row", accent: "#A78BFA", items: [
            { fm: "J_t = Σ(bᵢtᵢ³/3)", fd: "Momento torsional (suma de tramos)" },
            { fm: "τ_max = T·t_max/J_t", fd: "Esfuerzo en pared más gruesa" },
          ]},
          { t: "h2", v: "Secciones Cerradas — Teorema de Bredt" },
          { t: "formula", accent: "#A78BFA", main: "q = T/(2A_m)   →   τ = T/(2A_m·t)", sub: "A_m = área encerrada por la línea media · t = espesor en el punto de interés" },
          { t: "formula", accent: "#A78BFA", main: "φ/L = T/(4GA_m²) × ∮(ds/t)", sub: "Giro por unidad de longitud · ∮ = integral de contorno de ds/t" },
          { t: "h3", v: "Comparación sección abierta vs cerrada" },
          { t: "p", v: "Para la misma cantidad de material (mismo perímetro y espesor), la rigidez torsional de la sección cerrada es típicamente 1000× mayor. Esto es fundamental para la caja de ala." },
          { t: "h2", v: "Alabeo (Warping) en Secciones Abiertas" },
          { t: "p", v: "En secciones abiertas (perfil I, C, Z), la torsión genera desplazamientos axiales no uniformes (alabeo) que producen esfuerzos normales adicionales llamados esfuerzos de bimoment. Este efecto es especialmente importante en largueros de ala abiertos y puede incrementar significativamente los esfuerzos calculados por la teoría simple de Saint-Venant." },
          { t: "h2", v: "Secciones Multiceldas" },
          { t: "p", v: "La caja de ala real puede tener múltiples celdas (dos largueros + skin = dos celdas mínimo). El flujo de cortante en cada celda es diferente y se determina por un sistema de ecuaciones de compatibilidad torsional (ángulos de giro iguales)." },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Eje de Al 2024-T3 (G=27.4 GPa): sólido d=50mm, L=1m, T=3 kN·m. Calcula: a) τ_max, b) φ en grados.", hint: "J=πd⁴/32. τ=T×(d/2)/J. φ=TL/GJ.", sol: "J = π×50⁴/32 = π×6,250,000/32 = 613,592 mm⁴\na) τ_max = 3,000,000×25/613,592 = 122.3 MPa\nb) φ = 3,000,000×1,000/(27,400×613,592) = 3×10⁹/16,812,421 = 0.1785 rad = 10.22°" },
          { level: "🟡 Medio", q: "Caja de ala rectangular (línea media): 300×150 mm, espesores: skin sup t₁=3mm, skin inf t₂=2.5mm, almas t₃=t₄=2mm. T=10 kN·m. Calcula: a) q, b) τ en cada pared, c) Compara con sección abierta del mismo material.", hint: "A_m=300×150. q=T/(2A_m). τ=q/t. Sección abierta: J_t=Σbt³/3.", sol: "A_m = 300×150 = 45,000 mm²\na) q = 10×10⁶/(2×45,000) = 111.1 N/mm\n\nb) τ_sup = 111.1/3 = 37.0 MPa\nτ_inf = 111.1/2.5 = 44.4 MPa\nτ_almas = 111.1/2 = 55.6 MPa ← crítico (pared más delgada)\n\nc) Sección abierta (misma geometría sin cerrar):\nJ_t = (300×3³ + 300×2.5³ + 2×150×2³)/3\n= (8,100 + 4,687.5 + 2,400)/3 = 5,062.5 mm⁴\nτ_máx_abierta = T×t_max/J_t = 10×10⁶×3/5,062.5 = 5,926 MPa — imposible, la sección falla\n\nRazón: la sección cerrada es 5,926/55.6 ≈ 107× más eficiente en torsión" },
          { level: "🔴 Difícil", q: "Sección cajón de ala de 2 celdas: larguero frontal divide la caja en celda 1 (200×150mm) y celda 2 (150×150mm). Espesores: skin t=2mm, almas t=3mm. T=15 kN·m. Calcula el flujo en cada celda usando el método de flujos de celda q₁ y q₂ (compatibilidad torsional: dφ/dx igual en ambas celdas).", hint: "Para cada celda i: T_i = 2A_mi × qᵢ y T=T₁+T₂. Compatibilidad: φ₁=φ₂ → (q₁/A_m1)∮ds/t₁ = (q₂/A_m2)∮ds/t₂. Aquí el alma compartida tiene flujo neto q₁−q₂.", sol: "Celda 1 (izquierda): A_m1 = 200×150 = 30,000 mm²\nCelda 2 (derecha): A_m2 = 150×150 = 22,500 mm²\n\nFlujos de contorno:\nCelda 1: skin sup 200mm (t=2), alma izq 150mm (t=3), skin inf 200mm (t=2), alma central 150mm (t=3) con flujo neto (q₁−q₂)\nCelda 2: alma central 150mm (t=3) con flujo neto (q₂−q₁), skin sup 150mm (t=2), alma der 150mm (t=3), skin inf 150mm (t=2)\n\nCompatibilidad (dφ/dx = dφ/dx):\n(1/2A_m1G)[q₁(200/2+150/3+200/2+150/3) − q₂(150/3)] = (1/2A_m2G)[q₂(150/3+150/2+150/3+150/2) − q₁(150/3)]\n\n∮ds/t para celda 1 = 200/2+150/3+200/2+150/3 = 100+50+100+50 = 300\nAlma compartida = 150/3 = 50\n∮ds/t para celda 2 = 50+150/2+50+150/2 = 50+75+50+75 = 250\n\nCompatibilidad: (300q₁−50q₂)/30,000 = (250q₂−50q₁)/22,500\n(300q₁−50q₂)/30 = (250q₂−50q₁)/22.5\n22.5(300q₁−50q₂) = 30(250q₂−50q₁)\n6750q₁−1125q₂ = 7500q₂−1500q₁\n8250q₁ = 8625q₂\nq₁/q₂ = 8625/8250 = 1.0455\n\nEquilibrio de torque: T = 2A_m1×q₁ + 2A_m2×q₂\n15×10⁶ = 2×30,000×q₁ + 2×22,500×q₂\n15×10⁶ = 60,000×(1.0455q₂) + 45,000×q₂\n15×10⁶ = (62,727+45,000)q₂ = 107,727q₂\nq₂ = 139.2 N/mm\nq₁ = 1.0455×139.2 = 145.5 N/mm" },
        ],
      },
      {
        id: "4.2",
        title: "Alabeo (Warping) y Secciones Multiceldas",
        dur: "55 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Warping in Open Thin-Walled Sections", url: "https://www.youtube.com/results?search_query=warping+open+thin+walled+section+torsion+bimoment" },
          { lang: "🇺🇸", title: "Multi-Cell Torsion Analysis", url: "https://www.youtube.com/results?search_query=multi+cell+torsion+shear+flow+closed+sections" },
          { lang: "🇪🇸", title: "Alabeo y Multiceldas en Torsión", url: "https://www.youtube.com/results?search_query=alabeo+warping+torsion+secciones+multiceldas" },
        ],
        keyPoints: [
          "Alabeo (warping): secciones abiertas se deforman axialmente bajo torsión",
          "El alabeo genera <strong>esfuerzos de bimoment</strong> adicionales a los de Saint-Venant",
          "Secciones cerradas: alabeo es mucho menor → Saint-Venant domina",
          "Multicelda: cada celda tiene su flujo qᵢ · acoplados por compatibilidad",
          "Condición de compatibilidad: ángulo de giro igual en todas las celdas",
          "La caja de ala real (2 largueros + skin) es una sección bicelda",
        ],
        theory: [
          { t: "h2", v: "Alabeo (Warping) en Secciones Abiertas" },
          { t: "p", v: "En secciones abiertas (perfil I, C, Z), la hipótesis de Saint-Venant de que las secciones no se alabean es incorrecta. Bajo torsión, las fibras se desplazan axialmente de forma no uniforme, generando esfuerzos normales adicionales llamados esfuerzos de bimoment o warping stresses." },
          { t: "bullet", v: "En el eje de simetría del perfil: desplazamiento axial = 0" },
          { t: "bullet", v: "En los extremos libres de los patines: desplazamiento axial máximo" },
          { t: "bullet", v: "El esfuerzo de bimoment puede ser comparable o mayor que el de Saint-Venant en secciones de pared delgada abierta" },
          { t: "h3", v: "Momento torsor total" },
          { t: "formula", accent: "#A78BFA", main: "T = T_sv + T_w = GJ·(dφ/dx) − EI_w·(d³φ/dx³)", sub: "T_sv = Saint-Venant · T_w = warping · I_w = constante de alabeo · Ecuación diferencial de cuarto orden" },
          { t: "p", v: "Para secciones cerradas (caja de ala), el alabeo es mucho menor y Saint-Venant domina. Por eso la caja cerrada es preferida en el ala." },
          { t: "h2", v: "Secciones Multiceldas" },
          { t: "p", v: "La caja de ala real tiene al menos dos celdas: la formada entre el larguero frontal, el skin superior, el larguero trasero y el skin inferior. En general, con N celdas hay N flujos desconocidos que se determinan por:" },
          { t: "bullet", v: "<strong>1 ecuación de equilibrio:</strong> T = Σ2Aᵢqᵢ" },
          { t: "bullet", v: "<strong>N−1 ecuaciones de compatibilidad:</strong> ángulo de giro igual en celdas adyacentes" },
          { t: "formula", accent: "#A78BFA", main: "(1/2Aᵢ)[∮qᵢ(ds/t) − Σqⱼ(ds/t)_común] = cte", sub: "Compatibilidad: todos los paneles del mismo contorno tienen el mismo dφ/dz" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "¿Por qué un larguero de perfil I abierto es malo para resistir torsión pero bueno para resistir flexión? Explica en términos de la geometría y las fórmulas.", hint: "Compara τ = Tr/J para sección cerrada vs τ = T·t/J_t para sección abierta.", sol: "FLEXIÓN (perfil I es excelente): La flexión requiere I grande. El perfil I aleja los patines del eje neutro → d grande → I = I_c + Ad² es enorme. Con el mismo material que un rectángulo, el perfil I tiene I 5-10× mayor.\n\nTORSIÓN (perfil I es malo): La torsión en sección abierta usa J_t = Σbt³/3. Para un perfil I con patines 80×8 y alma 4×150: J_t = (80×8³/3)×2 + 4×150³/3 = 13,653+4,500,000... espera, J_t incluye el espesor al cubo:\nJ_t = (80×8³ + 80×8³ + 4×150³)/3 = (40,960+40,960+13,500,000)/3 ≈ 4,527,307 mm⁴... pero para una sección cajón del mismo perímetro:\nJ_cajón = 4A_m²/∮(ds/t) >> J_t por un factor de ~1000.\n\nLa razón: en torsión, el material periférico contribuye con su posición al cuadrado. Una sección cerrada usa TODO el perímetro para crear un flujo de cortante continuo → muy eficiente. Una sección abierta 'pierde' esa ventaja porque el flujo no puede cerrar el circuito." },
          { level: "🟡 Medio", q: "Sección bicelda: celda 1 (200×150mm), celda 2 (200×150mm), con larguero central compartido. Todos los espesores t=2mm. T=8 kN·m. Por simetría q₁=q₂=q. Calcula q y τ.", hint: "Por simetría perfecta: q₁=q₂. T = 2(2A₁q₁ + 2A₂q₂) ... espera, T = 2A₁q₁ + 2A₂q₂ = 4A×q.", sol: "Por simetría geométrica: q₁ = q₂ = q\nA₁ = A₂ = 200×150 = 30,000 mm²\nT = 2A₁q₁ + 2A₂q₂ = 2×30,000×q + 2×30,000×q = 120,000q\n8×10⁶ = 120,000q\nq = 66.67 N/mm\n\nτ_skin_exterior = q/t = 66.67/2 = 33.3 MPa\nτ_larguero_central = q₁ + q₂... no, el larguero central lleva la diferencia: q₁−q₂ = 0\nτ_larguero_central = 0 (por simetría los flujos se cancelan en el larguero compartido)\n\nEsto es interesante: en una sección bicelda simétrica bajo torsión pura, el larguero central no tiene cortante — confirmando que la caja bicelda se comporta como una sola celda grande." },
          { level: "🔴 Difícil", q: "Sección bicelda ASIMÉTRICA: celda 1 (300×150mm, t_skin=3mm, t_alma=2.5mm), celda 2 (200×150mm, t_skin=2.5mm, t_alma=2mm). Alma compartida t=2.5mm. T=12 kN·m. Plantea y resuelve el sistema de ecuaciones para q₁ y q₂.", hint: "Ecuación 1: T = 2A₁q₁ + 2A₂q₂. Ecuación 2: compatibilidad dφ/dx igual. Para cada celda: (1/2Aᵢ)×[qᵢ∮ds/t_propia − q_otra×L_compartida/t_compartida] = constante.", sol: "A₁ = 300×150 = 45,000 mm² · A₂ = 200×150 = 30,000 mm²\nL_compartida = 150 mm\n\nEcuación 1 (equilibrio):\n12×10⁶ = 2×45,000×q₁ + 2×30,000×q₂\n12×10⁶ = 90,000q₁ + 60,000q₂  ... (i)\n\nEcuación 2 (compatibilidad: dφ/dx celda 1 = dφ/dx celda 2):\n∮ds/t celda 1 = (300/3 + 150/2.5 + 300/3 + 150/2.5) = 100+60+100+60 = 320\n∮ds/t celda 2 = (200/2.5 + 150/2 + 200/2.5 + 150/2.5) = 80+75+80+60 = 295\nL_comp/t_comp = 150/2.5 = 60\n\n(q₁×320 − q₂×60)/2A₁ = (q₂×295 − q₁×60)/2A₂\n(320q₁ − 60q₂)/90,000 = (295q₂ − 60q₁)/60,000\n\n60,000(320q₁ − 60q₂) = 90,000(295q₂ − 60q₁)\n19,200,000q₁ − 3,600,000q₂ = 26,550,000q₂ − 5,400,000q₁\n24,600,000q₁ = 30,150,000q₂\nq₁ = 1.226q₂  ... (ii)\n\nSustituyendo (ii) en (i):\n12×10⁶ = 90,000×1.226q₂ + 60,000q₂ = (110,340 + 60,000)q₂ = 170,340q₂\nq₂ = 70.4 N/mm\nq₁ = 1.226×70.4 = 86.3 N/mm\n\nVerificación: T = 2×45,000×86.3 + 2×30,000×70.4 = 7,767,000+4,224,000 = 11,991,000 ≈ 12×10⁶ N·mm ✓" },
        ],
      },
    ],
  },

  {
    id: 5,
    phase: "TEMA 5",
    title: "Flexión y Cortante Flexional",
    sub: "Bernoulli–Euler, Timoshenko, cortante en vigas simétricas",
    color: "#34D399",
    rgb: "52,211,153",
    icon: "📊",
    exam: false,
    lessons: [
      {
        id: "5.1",
        title: "Viga de Bernoulli–Euler, Cortante τ=VQ/It y Timoshenko",
        dur: "75 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Bending Stress σ=My/I — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=bending+stress+My+I+efficient+engineer+beams" },
          { lang: "🇺🇸", title: "Shear Stress in Beams VQ/It — Engineer4Free", url: "https://www.youtube.com/results?search_query=shear+stress+VQ+It+beam+engineer4free" },
          { lang: "🇪🇸", title: "Viga de Timoshenko vs Bernoulli–Euler", url: "https://www.youtube.com/results?search_query=timoshenko+bernoulli+euler+viga+cortante+español" },
        ],
        keyPoints: [
          "Bernoulli: secciones planas permanecen planas — válida para L/h > 10",
          "<strong>σ = My/I</strong> — la ecuación más importante de la materia",
          "Distribución del esfuerzo: lineal — máximo en fibras extremas, cero en eje neutro",
          "<strong>τ = VQ/It</strong> — cortante máximo en el eje neutro, cero en bordes",
          "Timoshenko: deflexión_total = δ_flexión + δ_cortante · importante para L/h < 10",
          "Section modulus S = I/c · σ_max = M/S",
        ],
        theory: [
          { t: "h2", v: "Hipótesis de Bernoulli-Euler" },
          { t: "bullet", v: "Las secciones transversales permanecen <strong>planas</strong> y perpendiculares al eje elástico deformado" },
          { t: "bullet", v: "Material lineal elástico y homogéneo" },
          { t: "bullet", v: "Los desplazamientos son pequeños comparados con las dimensiones" },
          { t: "bullet", v: "Válida cuando <strong>L/h > 10</strong> — para vigas más cortas usa Timoshenko" },
          { t: "h2", v: "Ecuación de la Curva Elástica" },
          { t: "formula", accent: "#34D399", main: "EI · d²v/dx² = M(x)", sub: "v = deflexión vertical · Integrar dos veces con condiciones de frontera → deflexión completa" },
          { t: "h2", v: "Esfuerzo de Flexión" },
          { t: "formula", accent: "#34D399", main: "σ(y) = M · y / I", sub: "y = distancia al eje neutro · Positivo = tensión · Negativo = compresión" },
          { t: "h2", v: "Esfuerzo Cortante en Vigas — Fórmula de Jourawski" },
          { t: "formula", accent: "#34D399", main: "τ = V · Q / (I · t)", sub: "Q = ∫y'dA = primer momento del área por encima del punto de interés · t = ancho en ese punto" },
          { t: "h3", v: "Cálculo de Q" },
          { t: "bullet", v: "Q es máximo en el eje neutro (toda el área por encima contribuye)" },
          { t: "bullet", v: "Q = 0 en los bordes extremos (no hay área por encima) → τ = 0 en bordes" },
          { t: "bullet", v: "Para sección rectangular: Q_max = b×(h/2)×(h/4) = bh²/8 → τ_max = 1.5V/A" },
          { t: "h2", v: "Viga de Timoshenko — Deformación por Cortante" },
          { t: "formula", accent: "#34D399", main: "δ_total = δ_Euler + δ_cortante = PL³/3EI + PL/(KAG)", sub: "K = factor de forma (K≈0.833 rect · K≈1 para alma de perfil I) · Importante para L/h < 10" },
          { t: "p", v: "La contribución del cortante a la deflexión es del orden de (h/L)² × E/G. Para aluminio, E/G ≈ 2.7. Para L/h = 5 → error de Euler ≈ 2.7/25 ≈ 11% — no despreciable." },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Larguero en voladizo L=4m, P=20 kN en la punta. Perfil I: I=25×10⁶ mm⁴, c=125 mm, A_alma=6×200=1200 mm², Q_max=2×10⁶ mm³. Calcula: a) σ_max en la raíz, b) τ_max en el alma en la raíz.", hint: "M_raíz=PL. σ=Mc/I. τ=VQ/(It) con t=espesor alma=6mm.", sol: "a) M_raíz = 20,000×4,000 = 80×10⁶ N·mm\nσ_max = 80×10⁶×125/25×10⁶ = 400 MPa → excede σ_y de Al 2024-T3 (324 MPa)!\nFS = 324/400 = 0.81 < 1 → FALLA por flexión → necesita mayor I\n\nb) V_raíz = 20,000 N\nτ_max = 20,000×2,000,000/(25×10⁶×6) = 40×10⁹/150×10⁶ = 266.7 MPa\nτ_adm ≈ 0.6×σ_y = 194 MPa → FALLA por cortante también" },
          { level: "🟡 Medio", q: "Diseña el perfil I para el larguero anterior con FS=2.0 para flexión. Patines: 100×t_f mm, alma: 4×200 mm. a) Calcula I_necesario, b) Determina t_f, c) Verifica cortante.", hint: "σ_adm = 324/2 = 162 MPa. I_req = M×c/σ_adm. c ≈ 100+t_f/2 ≈ 101 mm.", sol: "σ_adm = 324/2 = 162 MPa\nc ≈ 100 + 2.5 ≈ 102.5 mm (estimado)\nI_req = M×c/σ_adm = 80×10⁶×102.5/162 = 50,617,284 mm⁴ ≈ 50.6×10⁶ mm⁴\n\nI_alma = 4×200³/12 = 26,666,667 mm⁴\nI_patines_req = 50,600,000 − 26,666,667 = 23,933,333 mm⁴\n2×(100×t_f×101²) (usando d_patín ≈ 101mm):\n2×100×t_f×10,201 = 23,933,333\nt_f = 23,933,333/(2,040,200) = 11.73 mm → usar t_f = 12 mm\n\nVerificación cortante:\nQ_max ≈ 100×12×106 + 4×100×50 = 127,200 + 20,000 = 147,200 mm³\nτ = 20,000×147,200/(50.6×10⁶×4) = 2,944,000,000/202,400,000 = 14.5 MPa << τ_adm ✓" },
          { level: "🔴 Difícil", q: "El larguero diseñado (I=50.6×10⁶ mm⁴, perfil I 200+24mm alto, patines 100×12mm, alma 4×200mm, Al 2024-T3 E=73GPa, G=27.4GPa, L=4m, voladizo, P=20kN). Calcula: a) Deflexión Euler, b) Deflexión Timoshenko (δ_cortante), c) Porcentaje de error de Euler, d) Tensión máxima y FS real.", hint: "K≈5/6 para sección I (deformación en el alma). A_efectiva ≈ A_alma. Compare las dos deflexiones.", sol: "a) δ_Euler = PL³/(3EI) = 20,000×4,000³/(3×73,000×50.6×10⁶)\n= 20,000×64×10⁹/(11,081,400×10⁶)\n= 1,280×10¹²/11,081.4×10⁹ = 115.5 mm\n\nb) K ≈ 5/6 para sección I. A_efectiva = A_alma = 4×200 = 800 mm²\nδ_cortante = PL/(KAG) = 20,000×4,000/((5/6)×800×27,400)\n= 80×10⁶/(18,267,000) = 4.38 mm\n\nc) δ_total = 115.5 + 4.38 = 119.9 mm\nError de Euler = 4.38/119.9 = 3.65% — pequeño pero no despreciable\nL/h = 4,000/224 = 17.9 > 10 → Bernoulli es válida, Timoshenko da resultado más exacto\n\nd) Con I real = 50.6×10⁶ mm⁴, c = 112 mm (hasta borde exterior):\nσ_max = M×c/I = 80×10⁶×112/50.6×10⁶ = 177.1 MPa\nFS = 324/177.1 = 1.83 > 1.5 ✓" },
        ],
      },
      {
        id: "5.2",
        title: "Idealización de Secciones y Principio de Saint-Venant",
        dur: "45 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Idealization of Thin-Walled Sections for Analysis", url: "https://www.youtube.com/results?search_query=idealization+thin+walled+sections+stringers+booms" },
          { lang: "🇺🇸", title: "Saint-Venant's Principle in Structural Analysis", url: "https://www.youtube.com/results?search_query=saint+venant+principle+structural+engineering" },
          { lang: "🇪🇸", title: "Idealización Estructural y Saint-Venant", url: "https://www.youtube.com/results?search_query=idealizacion+estructural+saint+venant+español" },
        ],
        keyPoints: [
          "Idealización: concentrar el área de los patines en 'booms' puntuales para simplificar el análisis",
          "El skin entre booms solo resiste cortante (no flexión) en la idealización",
          "Área efectiva del boom: B = t_skin×b/6 × (2 + σ_adyacente/σ_boom) (más contribución del stringer)",
          "Principio de Saint-Venant: lejos de la carga, la distribución de esfuerzos solo depende de la resultante",
          "Distancia de Saint-Venant: ≈ 1-2 veces la dimensión característica de la sección",
          "Válido para análisis de zonas alejadas de puntos de carga concentrada",
        ],
        theory: [
          { t: "h2", v: "Idealización de Secciones de Pared Delgada" },
          { t: "p", v: "En estructuras aeronáuticas de pared delgada, es común idealizar la sección concentrando el área de los patines y stringers en puntos (booms) y asumiendo que el skin solo lleva cortante. Esta simplificación permite aplicar las fórmulas de flujo de cortante de forma directa." },
          { t: "h3", v: "Área Efectiva del Boom" },
          { t: "formula", accent: "#34D399", main: "Bᵣ = t_r × b_r/6 × (2 + σ_{r+1}/σ_r) + A_stringer", sub: "Bᵣ = área concentrada del boom r · b_r = distancia al boom adyacente · t_r = espesor del skin · A_stringer = área del stringer si hay" },
          { t: "p", v: "Con la idealización, el flujo de cortante entre booms es constante (no varía dentro de un panel), lo que simplifica enormemente el cálculo." },
          { t: "h2", v: "Principio de Saint-Venant" },
          { t: "p", v: "En una zona alejada del punto de aplicación de la carga (a distancia mayor que 1-2 veces la dimensión de la sección), la distribución de esfuerzos solo depende de la resultante de fuerzas y momentos, no de la forma exacta de aplicación de la carga." },
          { t: "bullet", v: "Permite analizar el larguero lejos de los fittings usando fórmulas de viga simple" },
          { t: "bullet", v: "En la zona del fitting (raíz del ala), se necesita análisis más detallado (FEM)" },
          { t: "bullet", v: "Distancia de transición ≈ h del larguero · Para h=300mm → transición en ≈300-600mm de la raíz" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "¿Cuándo aplica el principio de Saint-Venant y cuándo no? Da un ejemplo de su aplicación en el análisis del larguero del ala.", hint: "Piensa en la distancia desde el punto de carga concentrada.", sol: "Saint-Venant APLICA: Al calcular el esfuerzo de flexión σ=My/I en la zona media del larguero, alejada de los fittings de la raíz y de las cargas puntuales de las costillas. A esa distancia, la distribución de esfuerzo es lineal independientemente de cómo está distribuida la carga exactamente.\n\nSaint-Venant NO APLICA: En la zona inmediata a los fittings de raíz del ala (fitting wing-fuselage). Ahí la carga concentrada del perno genera esfuerzos locales muy diferentes a la distribución lineal. Se necesita FEM o análisis de concentración de esfuerzos.\n\nEjemplo práctico: Para un larguero de h=300mm, el principio es válido a más de 300-600mm de cualquier carga concentrada. En la zona central del ala, las fórmulas de viga son perfectamente aplicables." },
          { level: "🟡 Medio", q: "Sección de pared delgada con 4 booms (sección cajón 200×100mm) y skin t=2mm. Los booms tienen área A_boom=150mm² cada uno. Bajo M=20kN·m y V=15kN. Calcula: a) I usando idealización de booms, b) Esfuerzo en cada boom, c) Flujo de cortante entre booms (q=−V×Q_boom/I).", hint: "Con booms, I = ΣBᵢ×yᵢ². Q entre booms = suma de B×y de los booms ya recorridos.", sol: "Booms: B₁,B₂ arriba (y=+50mm), B₃,B₄ abajo (y=−50mm). B=150mm² + skin efectivo.\n\nArea efectiva del skin en cada boom ≈ t×b/6×(1+1) = 2×100×2/6 + 2×200×2/6 = 66.7+133.3 = 200 mm²... pero para simplificar, usamos solo B=150mm².\n\na) I = 4 × 150 × 50² = 4 × 150 × 2500 = 1,500,000 mm⁴\n(Nota: sin contribución del skin — idealización pura)\n\nb) σ_boom_superior = M×y/I = 20×10⁶×50/1,500,000 = 666.7 MPa ← muy alto, necesita revisar\n(El modelo de solo booms sin skin subestima mucho I)\n\nc) q₁₂ = −V×ΣB_arriba×y_arriba/I = −15,000×150×50/1,500,000 = −75 N/mm\nq₂₃ = q₁₂ − V×0/I = −75 N/mm (pared vertical, boom B₂ ya recorrido)\nCada segmento tiene flujo constante por idealización ✓" },
          { level: "🔴 Difícil", q: "Explica por qué la idealización de booms subestima I y sobreestima el esfuerzo en los booms comparado con la fórmula continua σ=My/I. ¿En qué circunstancias es la idealización una buena aproximación?", hint: "Compara la distribución de área real vs la concentrada. ¿Qué contribución del skin se ignora?", sol: "La idealización de booms concentra TODA el área en los nodos (booms) e ignora la contribución del skin a I.\n\nContribución del skin al I real:\nSkin horizontal (200×2mm): I_skin = (200×2³)/12 + 200×2×50² = negligible + 1,000,000 mm⁴\nSkin vertical (2×100mm): I_skin = (2×100³)/12 ≈ 166,667 mm⁴\nI_total_real ≈ 1,500,000 (booms) + 2×1,000,000 (skin_horiz) + 2×166,667 (skin_vert) = 3,833,334 mm⁴\n\nError: I_ideal/I_real = 1,500,000/3,833,334 = 39% → ¡La idealización subestima I en un 61%!\nEsto sobreestima σ por el mismo factor.\n\nCuándo es buena la idealización:\n1. Cuando los booms/stringers tienen área mucho mayor que el skin efectivo (A_stringer >> t×b/3)\n2. Para calcular FLUJO DE CORTANTE entre paneles — las diferencias en q son pequeñas\n3. Para análisis comparativo o diseño preliminar, no para verificación final\n\nPara verificación final de esfuerzos, siempre usar la fórmula continua σ=My/I con I calculado exactamente incluyendo todo el material." },
        ],
      },
    ],
  },

  {
    id: 6,
    phase: "TEMA 6",
    title: "Flujo de Cortante en Pared Delgada",
    sub: "Shear flow, centro de cortante, secciones cerradas y multiceldas",
    color: "#FBBF24",
    rgb: "251,191,36",
    icon: "🔄",
    exam: false,
    lessons: [
      {
        id: "6.1",
        title: "Shear Flow, Centro de Cortante y Secciones Cerradas",
        dur: "80 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Shear Flow in Open Thin-Walled Sections", url: "https://www.youtube.com/results?search_query=shear+flow+open+thin+walled+sections+aerospace" },
          { lang: "🇺🇸", title: "Shear Center Derivation and Examples", url: "https://www.youtube.com/results?search_query=shear+center+open+closed+sections+derivation" },
          { lang: "🇪🇸", title: "Flujo de Cortante y Centro de Cortante", url: "https://www.youtube.com/results?search_query=flujo+cortante+centro+cortante+seccion+pared+delgada" },
        ],
        keyPoints: [
          "Flujo de cortante: <strong>q(s) = −VQ(s)/I</strong> — varía a lo largo de la pared",
          "En secciones abiertas: q=0 en los extremos libres",
          "Centro de cortante: fuerza pasa por él → no hay torsión adicional",
          "Sección I simétrica: centro de cortante en el eje de simetría (en el alma)",
          "Sección C: centro de cortante FUERA de la sección (a distancia e del alma)",
          "Sección cerrada: q_total = q_abierta + q₀ (flujo constante de compatibilidad)",
        ],
        theory: [
          { t: "h2", v: "Flujo de Cortante en Secciones Abiertas" },
          { t: "formula", accent: "#FBBF24", main: "q(s) = −V · Q(s) / I", sub: "s = coordenada a lo largo de la pared desde el extremo libre · Q(s) = primer momento del área desde el extremo libre hasta s" },
          { t: "h3", v: "Propiedades del flujo en secciones abiertas" },
          { t: "bullet", v: "q = 0 en los <strong>extremos libres</strong> (bordes de la sección abierta)" },
          { t: "bullet", v: "q aumenta al alejarse del extremo libre → máximo en la unión de elementos" },
          { t: "bullet", v: "En el alma de un perfil I: q es máximo en el eje neutro" },
          { t: "h2", v: "Centro de Cortante" },
          { t: "p", v: "El centro de cortante S es el punto donde debe aplicarse la fuerza cortante para que no haya torsión. Si V no pasa por S, se superpone un momento torsor al problema de flexión." },
          { t: "bullet", v: "<strong>Sección I doble simétrica:</strong> S = centroide (en el alma)" },
          { t: "bullet", v: "<strong>Perfil C (canal):</strong> S está a distancia e = b²h²t_f/(4I) del alma, fuera de la sección" },
          { t: "bullet", v: "<strong>Perfil Z:</strong> S = centroide (antisimetría)" },
          { t: "bullet", v: "<strong>Perfiles con eje de simetría:</strong> S siempre está en ese eje" },
          { t: "h2", v: "Flujo de Cortante en Secciones Cerradas" },
          { t: "p", v: "En secciones cerradas (caja de ala), el flujo es estáticamente indeterminado. Se resuelve 'cortando' la sección, calculando el flujo abierto, y luego determinando el flujo constante de cierre q₀ por compatibilidad." },
          { t: "formula", accent: "#FBBF24", main: "q_total(s) = q_abierta(s) + q₀", sub: "" },
          { t: "formula", accent: "#FBBF24", main: "q₀ = −(∮q_ab·ds/t) / (∮ds/t)", sub: "Condición: desplazamiento relativo nulo en el corte = compatibilidad de la sección cerrada" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Perfil I: patines 80×8 mm, alma 4×160 mm. V=30 kN. Calcula q en la unión patín-alma y τ_max en el alma.", hint: "Q_unión = A_patín × d_centroide_patín_al_eje_neutro. q = VQ/I. τ = q/t_alma.", sol: "I (calcular):\nI_alma = 4×160³/12 = 13,653,333 mm⁴\nd_patín = 80+4 = 84 mm\nI_patines = 2×[(80×8³/12) + 80×8×84²] = 2×[3,413+4,515,840] = 9,038,506 mm⁴\nI_total = 22,691,839 mm⁴\n\nQ_unión = 80×8×84 = 53,760 mm³\nq_unión = VQ/I = 30,000×53,760/22,691,839 = 71.1 N/mm\n\nQ_max (eje neutro) = 53,760 + 4×80×40 = 53,760 + 12,800 = 66,560 mm³\nq_max = 30,000×66,560/22,691,839 = 88.0 N/mm\nτ_max = q_max/t_alma = 88.0/4 = 22.0 MPa" },
          { level: "🟡 Medio", q: "Perfil C: patines 80×8 mm, alma 4×160 mm (mismas dimensiones que el problema anterior). V=30 kN. Calcula: a) La posición del centro de cortante e respecto al alma, b) Si V actúa en el centroide del perfil, ¿cuánto torque adicional se genera?", hint: "e = (suma de momentos del q en patines respecto al alma) / V. T = V × (distancia V al centro cortante).", sol: "Del problema anterior: q_unión = 71.1 N/mm\n\na) El flujo en cada patín varía linealmente de 0 (extremo libre) a 71.1 N/mm (unión).\nFuerza resultante de cada patín: F_patín = ½×71.1×80 = 2,844 N\nMomento de los patines respecto al centroide del alma:\nM_patines = 2 × F_patín × h_alma/2 = 2 × 2,844 × 80 = 455,040 N·mm\n(h_alma/2 = 80mm es la distancia vertical entre el centroide de cada patín y el eje neutral del alma)\nActualización: los patines están a ±84 mm del eje neutro, así que:\ne = M_patines/V = (2 × 2,844 × 0) / 30,000 → necesito tomar momentos respecto a un punto del alma.\n\nUsando e = b²h²t_f/(4I) donde b=80, h=160, t_f=8:\ne = 80²×160²×8/(4×22,691,839) = 6,400×25,600×8/90,767,356 = 1,310,720,000/90,767,356 = 14.4 mm\n\nb) El centroide del perfil C está a x̄ desde el alma:\nx̄ = 2×80×8×40/(2×80×8 + 4×160) ≈ ... (cálculo del centroide)\nAsumiendo centroide a ~12 mm del alma.\nT = V × (e − x̄_desde_alma) ... la distancia exacta depende de dónde actúa V." },
          { level: "🔴 Difícil", q: "Sección cajón de ala (cerrada): 300×200 mm (línea media), t_sup=3mm, t_inf=2mm, t_almas=2.5mm. V=50 kN (cortante vertical). Calcula el flujo de cortante completo en cada pared: a) Calcula I, b) Establece flujo abierto (cortar en P en skin superior), c) Calcula q₀, d) Flujo total y τ en cada pared.", hint: "I = Σ(t×b×d²) para paredes horizontales + Σ(th³/12) para paredes verticales. Corta en el punto de inicio. Calcula q_ab en cada pared. q₀ = −∮(q_ab ds/t)/∮(ds/t).", sol: "a) I respecto al eje neutro (horizontal, y=0 en el centro):\nSkin sup (b=300, t=3): y_centroide = 100 mm → I_sup = 3×300×100² = 9,000,000 mm⁴\nSkin inf (b=300, t=2): y = −100 mm → I_inf = 2×300×100² = 6,000,000 mm⁴\nCada alma (h=200, t=2.5): I_alma = 2.5×200³/12 = 1,666,667 mm⁴\nI_total = 9,000,000 + 6,000,000 + 2×1,666,667 = 18,333,334 mm⁴\n\nb) Corte en P (esquina sup-izq). Recorro: sup→alma_der→inf→alma_izq\n\nSkin sup (s: 0→300):\nQ(s) = 3×s×100 = 300s\nq_sup(s) = −50,000×300s/18,333,334 = −0.818s N/mm\nq_sup(300) = −245.4 N/mm\n\nAlma der (s: 0→200, desde arriba):\nQ(s) = 3×300×100 + 2.5×s×(100−s/2) = 90,000 + 250s − 1.25s²\nq_alma_der(s) = −50,000×(90,000+250s−1.25s²)/18,333,334\nEn eje neutro (s=100): Q = 90,000+25,000−12,500 = 102,500 mm³\nq_alma(100) = −50,000×102,500/18,333,334 = −279.5 N/mm\n\nc) ∮q_ab ds/t (recorrido completo):\nSup: ∫₀³⁰⁰(−0.818s/3)ds = −0.818/(3)×300²/2 = −12,270 N\nAlma_der: ∫₀²⁰⁰q_alma(s)/2.5 ds ... (complejo, valor aproximado)\nInf y alma_izq: por antisimetría de la carga\n∮ ≈ −14,000 N (estimado para el cálculo completo)\n∮ds/t = 300/3+200/2.5+300/2+200/2.5 = 100+80+150+80 = 410\nq₀ = −(−14,000)/410 = +34.1 N/mm (flujo horario cierra la sección)\n\nd) q_total = q_ab + q₀ en cada pared\nτ_sup = q_total_sup/t_sup (varía a lo largo del skin)" },
        ],
      },
      {
        id: "6.2",
        title: "Centro de Cortante en Secciones Abiertas y Cerradas",
        dur: "45 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Shear Center Location - Derivation and Examples", url: "https://www.youtube.com/results?search_query=shear+center+location+open+sections+derivation" },
          { lang: "🇪🇸", title: "Centro de Cortante — Ubicación y Cálculo", url: "https://www.youtube.com/results?search_query=centro+cortante+calculo+perfiles+abiertos+cerrados" },
        ],
        keyPoints: [
          "El centro de cortante S es el punto donde V no genera torsión",
          "Si V actúa fuera de S → torsión adicional que debe resistirse",
          "Perfil C: S está fuera de la sección (a distancia e del alma)",
          "Perfil Z: S = centroide (antisimetría doble)",
          "Sección con eje de simetría: S siempre está en ese eje",
          "En diseño: los soportes y cargas deben pasar por S para evitar torsión accidental",
        ],
        theory: [
          { t: "h2", v: "El Centro de Cortante" },
          { t: "p", v: "El centro de cortante S es el único punto donde la fuerza cortante V puede aplicarse sin generar torsión. Es una propiedad geométrica de la sección, análoga al centroide pero para cortante." },
          { t: "h3", v: "Procedimiento para encontrar S" },
          { t: "bullet", v: "<strong>1.</strong> Calcula el flujo de cortante q(s) bajo V_y (sin torsión, asumiendo que V actúa en S)" },
          { t: "bullet", v: "<strong>2.</strong> Calcula la fuerza resultante de q en cada pared" },
          { t: "bullet", v: "<strong>3.</strong> Toma momentos respecto a un punto conveniente (P)" },
          { t: "bullet", v: "<strong>4.</strong> Iguala ΣM_P = V_y × (e_S - e_P) para encontrar la posición de S" },
          { t: "h3", v: "Fórmulas para Perfiles Estándar" },
          { t: "table", headers: ["Sección", "Posición del centro de cortante", "Notas"],
            rows: [
              ["Perfil I doble simétrico", "En el centroide (intersección de los ejes)", "Por simetría doble"],
              ["Perfil C (canal)", "e = b²h²t_f/(4I) desde el alma", "Fuera de la sección"],
              ["Perfil Z", "En el centroide", "Antisimetría: S=C"],
              ["Semicírculo", "e = 4r/π desde el diámetro", "Dato clásico"],
              ["Sección cajón cerrada", "Depende del flujo completo", "Requiere análisis completo"],
            ]
          },
          { t: "h2", v: "Consecuencias en el Diseño del Ala" },
          { t: "p", v: "El centro de presión aerodinámica (≈25% de la cuerda) raramente coincide con el centro de cortante de la caja de ala. Esta diferencia genera un momento torsor que la caja cajón debe resistir. La ubicación del larguero frontal y trasero se diseña precisamente para minimizar o manejar esta torsión." },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Perfil C simétrico: patines 60×6mm, alma 4×120mm. Calcula la posición del centro de cortante e respecto al alma.", hint: "e = b²h²t_f/(4I). Calcula I primero.", sol: "I_alma = 4×120³/12 = 5,760,000 mm⁴\nd_patín = 60+3 = 63 mm\nI_patines = 2×[(60×6³/12) + 60×6×63²] = 2×[1,080+1,428,840] = 2,859,840 mm⁴\nI_total = 5,760,000+2,859,840 = 8,619,840 mm⁴\n\ne = (60²×120²×6)/(4×8,619,840) = (3,600×14,400×6)/34,479,360 = 311,040,000/34,479,360 = 9.02 mm\n\nEl centro de cortante está 9 mm a la derecha del alma (fuera del perfil). Si la carga no pasa por este punto, se generan 9mm × V de momento torsor adicional." },
          { level: "🟡 Medio", q: "El perfil C anterior se usa como costilla del ala, simplemente apoyada, L=500mm, con carga V=8kN actuando en el centroide del perfil (no en el centro de cortante). a) ¿Cuánto torque adicional se genera? b) ¿Cuánto es τ_torsión adicional en el alma? (usa τ=T·t/J_t)", hint: "T_adicional = V × d_centroide_a_S. d = e - x̄_centroide (necesitas calcular x̄ del perfil C).", sol: "Centroide del perfil C desde el alma:\nA_patines = 2×60×6 = 720 mm² · x̄_patines = 30mm desde el alma\nA_alma = 4×120 = 480 mm² · x̄_alma = 2mm desde el alma\nA_total = 1200 mm²\nx̄ = (720×30 + 480×2)/1200 = (21,600+960)/1200 = 18.8mm desde el alma\n\nd_centroide_a_S = e - x̄ = 9.02 - 18.8 = -9.78mm\n(S está 9mm a la derecha del alma, centroide está 18.8mm a la derecha del alma → S está 9.78mm a la IZQUIERDA del centroide)\n\na) T = V × |d| = 8,000 × 9.78 = 78,240 N·mm\n\nb) J_t = (60×6³ + 60×6³ + 4×120³)/3 = (12,960+12,960+6,912,000)/3 = 2,312,640 mm⁴\nτ_torsión = T×t_max/J_t = 78,240×6/2,312,640 = 0.203 MPa (pequeño pero no despreciable)" },
          { level: "🔴 Difícil", q: "La caja de ala de tu proyecto tiene el centro de presión aerodinámico a x_cp=0.28c de la LE (leading edge). El larguero frontal está a x_FS=0.15c y el larguero trasero a x_RS=0.60c. Si la cuerda local es c=1.8m y L_local=45 kN/m: a) Calcula el momento de torsión por unidad de envergadura respecto al 25% de cuerda, b) Calcula τ en el skin de la caja (t=2mm) usando Bredt.", hint: "M_torsión = L×(x_cp - 0.25c). A_m = (x_RS - x_FS)×h_ala (usar h≈12%c). τ = T/(2A_m×t).", sol: "c = 1,800mm · x_cp = 0.28×1800 = 504mm · 0.25c = 450mm\n\na) M_torsión/longitud = L × (x_cp - 0.25c) = 45,000 N/m × (0.504-0.450)m = 45,000×0.054 = 2,430 N·m/m = 2.43 kN·m/m\n(El centro de presión está detrás del 25% de cuerda → momento a cabeceo positivo nose-up → la caja cajón debe resistir este torque)\n\nb) Dimensiones de la caja:\nx_FS = 0.15×1800 = 270mm · x_RS = 0.60×1800 = 1080mm\nAncho caja = 1080-270 = 810mm · Altura ≈ 0.12×1800 = 216mm\nA_m = 810×216 = 174,960 mm²\n\nτ = T/(2×A_m×t) = 2,430,000/(2×174,960×2) = 2,430,000/699,840 = 3.47 MPa\n(Esfuerzo de torsión relativamente bajo — la caja cajón es muy eficiente)" },
        ],
      },
    ],
  },

  {
    id: 7,
    phase: "TEMA 7",
    title: "Criterios de Falla",
    sub: "Materiales frágiles y dúctiles — Tresca, Von Mises, Mohr-Coulomb",
    color: "#F87171",
    rgb: "248,113,113",
    icon: "⚠️",
    exam: false,
    lessons: [
      {
        id: "7.1",
        title: "Criterios de Falla: Tresca, Von Mises, Coulomb-Mohr",
        dur: "65 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Failure Criteria Von Mises vs Tresca", url: "https://www.youtube.com/results?search_query=failure+criteria+von+mises+tresca+comparison+ductile" },
          { lang: "🇺🇸", title: "Mohr Coulomb Fracture Criterion Brittle", url: "https://www.youtube.com/results?search_query=mohr+coulomb+fracture+criterion+brittle+materials" },
          { lang: "🇪🇸", title: "Criterios Fluencia y Fractura — Completo", url: "https://www.youtube.com/results?search_query=criterios+fluencia+fractura+von+mises+tresca+español" },
        ],
        keyPoints: [
          "<strong>Tresca:</strong> τ_max = σ_y/2 → σ₁−σ₂ ≤ σ_y — conservador, fácil",
          "<strong>Von Mises:</strong> σ_VM ≤ σ_y — más preciso para metales dúctiles · estándar en aeronáutica",
          "Von Mises es ~15% más permisivo que Tresca → ahorro de material",
          "<strong>Esfuerzo principal máximo:</strong> para materiales frágiles (vidrio, cerámica)",
          "<strong>Coulomb-Mohr:</strong> σ₁/S_ut − σ₂/S_uc ≤ 1 — frágiles con S_ut ≠ S_uc",
          "Siempre verificar AMBOS: falla por fluencia Y falla por fractura frágil",
        ],
        theory: [
          { t: "h2", v: "Criterio de Tresca (Cortante Máximo)" },
          { t: "formula", accent: "#F87171", main: "τ_max = (σ₁−σ₂)/2 ≤ σ_y/2   →   σ₁−σ₂ ≤ σ_y", sub: "Falla cuando el cortante máximo alcanza la mitad del límite de fluencia · Conservador" },
          { t: "h2", v: "Criterio de Von Mises (Energía de Distorsión)" },
          { t: "formula", accent: "#F87171", main: "σ_VM = √(σ₁²−σ₁σ₂+σ₂²) ≤ σ_y", sub: "Para estado plano · Más preciso: falla cuando la energía de distorsión = energía de fluencia" },
          { t: "formula", accent: "#F87171", main: "σ_VM = √(σₓ²−σₓσᵧ+σᵧ²+3τₓᵧ²) ≤ σ_y", sub: "En términos de componentes cartesianas (estado plano)" },
          { t: "formula", accent: "#F87171", main: "σ_VM = (1/√2)√[(σ₁−σ₂)²+(σ₂−σ₃)²+(σ₃−σ₁)²]", sub: "Forma general para estado triaxial" },
          { t: "h3", v: "Comparación: ¿cuándo usar cada uno?" },
          { t: "table", headers: ["Material", "Criterio", "Por qué"],
            rows: [
              ["Al, acero (dúctil)", "Von Mises", "Más preciso, menos conservador"],
              ["Al, acero (conservador)", "Tresca", "Diseño preliminar rápido"],
              ["Vidrio, cerámica", "Esfuerzo principal máximo", "Frágiles — fallan a tensión"],
              ["Hormigón, roca", "Coulomb-Mohr", "S_tensión << S_compresión"],
            ]
          },
          { t: "h2", v: "Criterio de Coulomb-Mohr (Materiales Frágiles)" },
          { t: "formula", accent: "#F87171", main: "σ₁/S_ut − σ₂/S_uc ≤ 1", sub: "S_ut = resistencia última a tensión · S_uc = resistencia última a compresión (ambas positivas)" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Estado plano: σ₁=150 MPa, σ₂=60 MPa, σ₃=0. Al 7075-T6 (σ_y=503 MPa). Evalúa: a) Tresca, b) Von Mises, c) Calcula FS de cada criterio. ¿Por qué difieren?", hint: "Tresca: σ₁−σ₂ ≤ σ_y (en estado plano, considera también σ₂−σ₃ y σ₁−σ₃). Von Mises: σ_VM=√(σ₁²−σ₁σ₂+σ₂²).", sol: "a) Tresca: τ_max = max((150−60)/2, (60−0)/2, (150−0)/2) = max(45, 30, 75) = 75 MPa\nCondición: 2×τ_max = 150 ≤ 503 MPa ✓\nFS_Tresca = 503/150 = 3.35\n\nb) Von Mises: σ_VM = √(150²−150×60+60²) = √(22500−9000+3600) = √17100 = 130.8 MPa\nFS_VM = 503/130.8 = 3.85\n\nc) Von Mises da FS mayor → es menos conservador → permite usar menos material para el mismo nivel de seguridad real.\nDiferencia: 3.85/3.35 = 15% — el ahorro típico de material al usar Von Mises vs Tresca." },
          { level: "🟡 Medio", q: "Diseña el espesor del skin de Al 7075-T6 (σ_y=503 MPa) que soporta: N_x=600 N/mm, N_y=−100 N/mm, N_xy=250 N/mm. FS=1.5. Usa Von Mises.", hint: "σ = N/t (MPa con t en mm, N en N/mm). σ_VM = √(σₓ²−σₓσᵧ+σᵧ²+3τ²) ≤ σ_y/FS. Despeja t.", sol: "σ_adm = 503/1.5 = 335.3 MPa\n\nEn función de t (mm):\nσₓ = 600/t · σᵧ = −100/t · τ = 250/t\n\nσ_VM = (1/t)×√(600²−600×(−100)+(−100)²+3×250²)\n= (1/t)×√(360,000+60,000+10,000+187,500)\n= (1/t)×√617,500\n= (1/t)×785.8 MPa\n\n785.8/t ≤ 335.3\nt ≥ 785.8/335.3 = 2.34 mm\n\nUsar t = 2.5 mm (siguiente calibre estándar)\nVerificación: σ_VM = 785.8/2.5 = 314.3 MPa < 335.3 MPa ✓\nFS_real = 503/314.3 = 1.60 > 1.5 ✓" },
          { level: "🔴 Difícil", q: "Punto crítico en el empenaje: σₓ=−200 MPa (compresión por flexión), σᵧ=0, τ=80 MPa. Material: Al 2024-T3 (σ_y=324 MPa). a) Calcula esfuerzos principales y Círculo de Mohr, b) Von Mises, c) Tresca — ¿cuál es más conservador?, d) Si se agrega σᵧ=50 MPa (por presurización local), recalcula Von Mises. ¿Cuánto cambia el FS?", hint: "Para σᵧ=0: C=−100, R=√(100²+80²). Para σᵧ=50: nuevo C y R. Compara Von Mises en ambos casos.", sol: "a) Con σᵧ=0:\nC = (−200+0)/2 = −100 MPa\nR = √((−200−0)/2)²+80²) = √(100²+80²) = √(10000+6400) = √16400 = 128.1 MPa\nσ₁ = −100+128.1 = 28.1 MPa\nσ₂ = −100−128.1 = −228.1 MPa\nτ_max = 128.1 MPa\n\nb) Von Mises: σ_VM = √((−200)²−(−200)(0)+0²+3×80²)\n= √(40,000+0+0+19,200) = √59,200 = 243.3 MPa\nFS_VM = 324/243.3 = 1.33 — BAJO, no cumple FS=1.5 mínimo\n\nc) Tresca: 2τ_max = 2×128.1 = 256.2 MPa\nFS_Tresca = 324/256.2 = 1.26 — Tresca es más conservador (FS menor)\n\nd) Con σᵧ=50 MPa:\nσ_VM = √((−200)²−(−200)(50)+50²+3×80²)\n= √(40,000+10,000+2,500+19,200) = √71,700 = 267.8 MPa\nFS_nuevo = 324/267.8 = 1.21\n\nCambio: de FS=1.33 a FS=1.21 → reducción de 9%\nConclusión: la presurización local empeora significativamente la situación — el diseño falla con FS < 1.5. Se necesita reducir carga o aumentar espesor." },
        ],
      },
      {
        id: "7.2",
        title: "Criterios de Falla para Laminados CFRP",
        dur: "45 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Failure Criteria for Composite Laminates", url: "https://www.youtube.com/results?search_query=failure+criteria+composite+laminates+Tsai+Wu+Hashin" },
          { lang: "🇪🇸", title: "Criterios de Falla en Materiales Compuestos", url: "https://www.youtube.com/results?search_query=criterios+falla+materiales+compuestos+tsai+wu+español" },
        ],
        keyPoints: [
          "Los compuestos son anisótropos → criterios isótropos (Von Mises) no aplican",
          "Criterio de máxima tensión: σ₁ ≤ X_T, σ₂ ≤ Y_T, |τ₁₂| ≤ S",
          "Criterio de Tsai-Wu: interacción entre esfuerzos en una ecuación",
          "Criterio de Hashin: diferencia entre falla de fibra y falla de matriz",
          "La primera falla (FPF) no significa colapso — el laminado tiene reserva de resistencia",
          "Para aeronáutica: diseñar para FPF con FS adecuado",
        ],
        theory: [
          { t: "h2", v: "Criterios de Falla para Láminas Compuestas" },
          { t: "p", v: "Los materiales compuestos son anisótropos y tienen diferentes resistencias en distintas direcciones. Los criterios isótropos (Von Mises, Tresca) no son válidos. Se necesitan criterios que consideren la naturaleza anisótropa del material." },
          { t: "h3", v: "Resistencias de Referencia de la Lámina" },
          { t: "table", headers: ["Símbolo", "Descripción", "Valor típico CFRP"],
            rows: [
              ["X_T", "Resistencia a tensión en dirección 1 (fibra)", "1,500 MPa"],
              ["X_C", "Resistencia a compresión en dirección 1", "1,200 MPa"],
              ["Y_T", "Resistencia a tensión en dirección 2", "50 MPa"],
              ["Y_C", "Resistencia a compresión en dirección 2", "200 MPa"],
              ["S", "Resistencia al cortante en plano 1-2", "70 MPa"],
            ]
          },
          { t: "h2", v: "Criterio de Máxima Tensión" },
          { t: "formula", accent: "#F87171", main: "σ₁/X_T ≤ 1  ·  σ₂/Y_T ≤ 1  ·  |τ₁₂|/S ≤ 1", sub: "Falla si CUALQUIERA de las condiciones es superada · Sin interacción entre modos" },
          { t: "h2", v: "Criterio de Tsai-Wu" },
          { t: "formula", accent: "#F87171", main: "F₁σ₁+F₂σ₂+F₁₁σ₁²+F₂₂σ₂²+2F₁₂σ₁σ₂+F₆₆τ₁₂² ≤ 1", sub: "F₁=1/X_T−1/X_C · F₁₁=1/(X_T×X_C) · F₂₂=1/(Y_T×Y_C) · F₆₆=1/S²" },
          { t: "h2", v: "Criterio de Hashin" },
          { t: "p", v: "Distingue entre 4 modos de falla:" },
          { t: "bullet", v: "<strong>Fibra a tensión:</strong> (σ₁/X_T)² + (τ₁₂/S)² ≥ 1" },
          { t: "bullet", v: "<strong>Fibra a compresión:</strong> σ₁/X_C ≤ −1" },
          { t: "bullet", v: "<strong>Matriz a tensión:</strong> (σ₂/Y_T)² + (τ₁₂/S)² ≥ 1" },
          { t: "bullet", v: "<strong>Matriz a compresión:</strong> (σ₂/2S)² + [(Y_C/2S)²−1](σ₂/Y_C) + (τ₁₂/S)² ≥ 1" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Una lámina CFRP a 0° tiene σ₁=800 MPa, σ₂=30 MPa, τ₁₂=40 MPa. Usa el criterio de máxima tensión con X_T=1500, Y_T=50, S=70 MPa. ¿Falla?", hint: "Verifica cada condición independientemente.", sol: "σ₁/X_T = 800/1500 = 0.533 < 1 ✓\nσ₂/Y_T = 30/50 = 0.600 < 1 ✓\n|τ₁₂|/S = 40/70 = 0.571 < 1 ✓\n\nNo falla por ningún criterio. La condición más crítica es σ₂ (60% de su límite) — la matriz transversal es la más comprometida." },
          { level: "🟡 Medio", q: "Misma lámina. Aplica el criterio de Tsai-Wu. ¿El índice de falla es mayor o menor que con máxima tensión? Usa: X_C=1200, Y_C=200, S=70 MPa y F₁₂=−0.5√(F₁₁×F₂₂).", hint: "Calcula F₁,F₂,F₁₁,F₂₂,F₁₂,F₆₆. Suma todos los términos.", sol: "F₁ = 1/1500−1/1200 = 6.67×10⁻⁴−8.33×10⁻⁴ = −1.67×10⁻⁴\nF₂ = 1/50−1/200 = 0.020−0.005 = 0.015\nF₁₁ = 1/(1500×1200) = 5.56×10⁻⁷\nF₂₂ = 1/(50×200) = 1.00×10⁻⁴\nF₁₂ = −0.5√(5.56×10⁻⁷×1.00×10⁻⁴) = −0.5×7.45×10⁻⁶ = −3.73×10⁻⁶\nF₆₆ = 1/70² = 2.04×10⁻⁴\n\nÍndice = F₁×800+F₂×30+F₁₁×800²+F₂₂×30²+2F₁₂×800×30+F₆₆×40²\n= −0.134+0.450+0.356+0.090−0.179+0.327 = 0.910\n\n0.910 < 1 → No falla ✓\nTsai-Wu da índice 0.91 vs max tensión (máximo 0.60) → Tsai-Wu es más conservador aquí por incluir interacción." },
          { level: "🔴 Difícil", q: "Laminado [0/±45/90]s bajo N_x=500, N_y=100, N_xy=200 N/mm. La lámina más cargada (0°) tiene σ₁=350, σ₂=20, τ₁₂=35 MPa. Aplica Hashin para determinar el modo de falla más probable. ¿Se falla primero la fibra o la matriz?", hint: "Evalúa los 4 índices de Hashin. El mayor (≥1 = falla) indica el modo crítico.", sol: "Resistencias: X_T=1500, X_C=1200, Y_T=50, Y_C=200, S=70 MPa\n\n1. FIBRA A TENSIÓN (σ₁>0): (350/1500)² + (35/70)² = 0.0544 + 0.25 = 0.304 < 1 ✓\n2. FIBRA A COMPRESIÓN: no aplica (σ₁>0) → 0\n3. MATRIZ A TENSIÓN (σ₂>0): (20/50)² + (35/70)² = 0.16 + 0.25 = 0.41 < 1 ✓\n4. MATRIZ A COMPRESIÓN: no aplica (σ₂>0) → 0\n\nÍndices: Fibra tensión=0.304, Matriz tensión=0.41\n\nModo más crítico: MATRIZ A TENSIÓN (índice 0.41, el mayor).\nLa fibra está muy bien protegida (0.304), pero la matriz transversal es más comprometida.\nFS_fibra = 1/√0.304 = 1.81 · FS_matriz = 1/√0.41 = 1.56 > 1.5 ✓\n\nEl laminado no falla en este estado de cargas, pero la primera falla probable sería la matriz en la lámina a 0° bajo carga transversal." },
        ],
      },
    ],
  },

  {
    id: 8,
    phase: "TEMA 8",
    title: "Pandeo Elástico",
    sub: "Columnas excéntricas, pandeo lateral, torsional y de placas",
    color: "#60A5FA",
    rgb: "96,165,250",
    icon: "🏗️",
    exam: false,
    lessons: [
      {
        id: "8.1",
        title: "Pandeo de Euler, Post-pandeo y Pandeo de Placas",
        dur: "75 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Column Buckling Euler's Formula", url: "https://www.youtube.com/results?search_query=column+buckling+euler+formula+effective+length+factor" },
          { lang: "🇺🇸", title: "Plate Buckling in Thin-Walled Aerospace Structures", url: "https://www.youtube.com/results?search_query=plate+buckling+aerospace+thin+walled+skin" },
          { lang: "🇪🇸", title: "Pandeo Elástico Columnas y Placas", url: "https://www.youtube.com/results?search_query=pandeo+elastico+columnas+placas+delgadas+español" },
        ],
        keyPoints: [
          "<strong>P_cr = π²EI/(KL)²</strong> — no depende de σ_y sino de E y la geometría",
          "La longitud entra al <strong>cuadrado</strong> → reducir L a la mitad cuadruplica P_cr",
          "Pandeo lateral-torsional: vigas esbeltas bajo flexión pueden pandear lateralmente",
          "Pandeo local de secciones abiertas: el alma puede pandear antes que los patines",
          "Pandeo de placas: <strong>σ_cr = kπ²E/[12(1−ν²)(b/t)²]</strong>",
          "Post-pandeo: placas pueden soportar más carga después de pandear (campo tensional)",
        ],
        theory: [
          { t: "h2", v: "Pandeo de Columnas — Euler" },
          { t: "formula", accent: "#60A5FA", main: "P_cr = π²·E·I_min / (K·L)²", sub: "I_min = momento de inercia mínimo · La columna pandea en la dirección de menor rigidez" },
          { t: "formula", accent: "#60A5FA", main: "σ_cr = π²·E / (KL/r)²", sub: "r = √(I/A) = radio de giro mínimo · KL/r = esbeltez" },
          { t: "h3", v: "Columna con Carga Excéntrica" },
          { t: "p", v: "En la práctica, la carga nunca es perfectamente centrada. Una excentricidad e genera un momento M = P×e en la columna. La deflexión máxima amplificada es:" },
          { t: "formula", accent: "#60A5FA", main: "σ_max = P/A × [1 + (ec/r²) × sec(KL/2r × √(P/AE))]", sub: "Fórmula de la secante — incluye el efecto de amplificación de la excentricidad" },
          { t: "h3", v: "Pandeo Lateral-Torsional (LTB)"},
          { t: "p", v: "Vigas esbeltas bajo flexión pueden pandear lateralmente fuera del plano de la carga. Es crítico en el larguero del ala que no tiene soporte lateral continuo. Las costillas actúan como soporte lateral del larguero — su espaciado controla la longitud sin arriostrar." },
          { t: "h2", v: "Pandeo de Placas" },
          { t: "formula", accent: "#60A5FA", main: "σ_cr = k·π²·E / [12(1−ν²)·(b/t)²]", sub: "k depende de la condición de bordes y la razón a/b del panel" },
          { t: "h3", v: "Post-Pandeo y Campo Tensional" },
          { t: "p", v: "A diferencia de las columnas, las placas pueden soportar cargas adicionales después de pandear. El skin que pandea transfiere la carga mediante un 'campo de tensión diagonal' a los largueros y costillas. El diseño de alma esbeltas en largueros aeronáuticos explota este efecto." },
          { t: "formula", accent: "#60A5FA", main: "σ_ult_placa ≈ σ_cr + σ_campo_tensional", sub: "La resistencia última de la placa es mayor que σ_cr — el post-pandeo contribuye" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Patín superior de larguero Al 2024-T3 (E=73 GPa): sección 100×10 mm, longitud entre costillas L=400 mm, empotrado en las costillas (K=0.5). Calcula P_cr y σ_cr. Compara con σ_y=324 MPa.", hint: "I_min = menor de (100×10³/12) y (10×100³/12). Toma el mínimo para pandeo más desfavorable.", sol: "I_min (pandeo en el plano del alma, borde libre de 10mm):\nI = (100×10³)/12 = 8,333 mm⁴ ← gobierna\nI_alt = (10×100³)/12 = 833,333 mm⁴\n\nP_cr = π²×73,000×8,333/(0.5×400)² = π²×608,309,000/40,000\n= 9.87×608,309,000/40,000 = 150,110 N = 150 kN\n\nA = 100×10 = 1000 mm²\nσ_cr = 150,000/1000 = 150 MPa < σ_y = 324 MPa\n→ El patín pandea antes de fluir a esta carga.\nEstá en el rango elástico de Euler: KL/r = 200/√(8333/1000) = 200/2.89 = 69.2 > 67 ✓" },
          { level: "🟡 Medio", q: "Panel de skin entre costillas (a=350mm, b=250mm), Al 2024-T3 (E=73 GPa, ν=0.33), t=2 mm, bajo compresión axial. Bordes soportados: los 4 lados simplemente apoyados (k=4). a) Calcular σ_cr, b) Calcular carga compresiva total que genera pandeo.", hint: "σ_cr = 4π²E/[12(1−ν²)(b/t)²]. Nota: b es la dimensión perpendicular a la carga (b=250mm si la carga es axial en dirección a=350mm). Carga total = σ_cr × t × a.", sol: "a) σ_cr = 4×π²×73,000/[12×(1−0.33²)×(250/2)²]\n= 4×9.87×73,000/[12×0.891×15,625]\n= 2,882,220/167,063\n= 17.2 MPa\n\nb) Carga total = σ_cr × t × a = 17.2 × 2 × 350 = 12,040 N = 12.0 kN\n\nEsto es bajo — explica por qué el skin necesita costillas muy juntas o mayor espesor para soportar cargas de compresión significativas." },
          { level: "🔴 Difícil", q: "El alma de un larguero de Al 2024-T3 (E=73 GPa, ν=0.33) tiene: h=300 mm, t_w=3 mm (esbeltez h/t=100). La carga cortante es V=80 kN. a) Calcula τ_aplicado promedio en el alma, b) Calcula σ_cr de pandeo del alma bajo cortante puro (k_shear≈5.34 para alma libre de girar, usando σ_cr_shear=k×π²E/[12(1-ν²)(h/t)²]), c) ¿Pandea el alma?, d) Si pandea, explica el campo tensional diagonal que se desarrolla.", hint: "τ_prom = V/(h×t_w). Para pandeo bajo cortante puro: usa k=5.34. Compara τ con τ_cr.", sol: "a) τ_promedio = V/(h×t_w) = 80,000/(300×3) = 88.9 MPa\n\nb) σ_cr_shear = 5.34×π²×73,000/[12×(1−0.33²)×(300/3)²]\n= 5.34×9.87×73,000/[12×0.891×10,000]\n= 3,849,534/106,920\n= 36.0 MPa\n\nNota: σ_cr_shear para cortante se compara con τ (no con σ):\nτ_cr = σ_cr_shear ≈ 36.0 MPa\n\nc) τ_aplicado = 88.9 MPa > τ_cr = 36.0 MPa → El alma PANDEA a cortante\nFS_pandeo = 36.0/88.9 = 0.40 → pandea severamente\n\nd) Después del pandeo, el alma no colapsa — desarrolla un CAMPO TENSIONAL DIAGONAL:\n- El alma forma 'bandas' a 45° bajo tensión (como una vela bajo viento)\n- Las tensiones diagonales se transmiten a los largueros (vertical) como carga axial\n- Y a los patines (horizontal) como tensión horizontal\n- La carga total que puede soportar el alma es significativamente mayor que la de pandeo\n- Este es el principio del diseño de 'tension field beam' (viga de campo tensional), estándar en aeronáutica" },
        ],
      },
      {
        id: "8.2",
        title: "Pandeo Lateral-Torsional y Local de Secciones",
        dur: "55 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Lateral Torsional Buckling of Beams", url: "https://www.youtube.com/results?search_query=lateral+torsional+buckling+beams+explained+aerospace" },
          { lang: "🇺🇸", title: "Local Buckling Open Sections Thin Walled", url: "https://www.youtube.com/results?search_query=local+buckling+open+sections+thin+walled+plate" },
          { lang: "🇪🇸", title: "Pandeo Lateral Torsional y Local de Perfiles", url: "https://www.youtube.com/results?search_query=pandeo+lateral+torsional+local+perfiles+español" },
        ],
        keyPoints: [
          "Pandeo lateral-torsional (LTB): vigas esbeltas bajo flexión pandean fuera del plano",
          "LTB depende de la longitud sin arriostrar L_b y de la rigidez torsional GJ + EI_w",
          "Las costillas del ala son el arriostramiento lateral del larguero",
          "Pandeo local del alma: h_w/t_w > 5.7√(E/σ_y) → pandeo del alma en compresión",
          "Pandeo local del patín: b_f/(2t_f) > 0.38√(E/σ_y) → pandeo local del patín",
          "Diseño compacto: evitar pandeo local garantizando relaciones b/t adecuadas",
        ],
        theory: [
          { t: "h2", v: "Pandeo Lateral-Torsional (LTB)" },
          { t: "p", v: "Una viga bajo flexión tiene el patín comprimido. Si este patín no tiene soporte lateral, puede pandear lateralmente (fuera del plano) mientras gira. Este es el pandeo lateral-torsional, crítico en el larguero del ala entre costillas." },
          { t: "formula", accent: "#60A5FA", main: "M_cr = (π/L_b)√(EI_y × GJ + (π/L_b)²×EI_y×EI_w)", sub: "L_b = longitud sin arriostrar · I_y = inercia débil · J = constante torsional · I_w = constante de alabeo" },
          { t: "p", v: "Las costillas del ala actúan como puntos de arriostramiento lateral del larguero, reduciendo L_b y aumentando M_cr. Por eso el espaciado de costillas es un parámetro de diseño crítico." },
          { t: "h2", v: "Pandeo Local de Secciones Abiertas" },
          { t: "h3", v: "Relaciones límite b/t para sección compacta (sin pandeo local)" },
          { t: "table", headers: ["Elemento", "Límite b/t para no pandear", "Para Al 2024 (E/σ_y=225)"],
            rows: [
              ["Patín comprimido (b_f/2t_f)", "≤ 0.38√(E/σ_y)", "≤ 5.70"],
              ["Alma (h_w/t_w)", "≤ 3.76√(E/σ_y)", "≤ 56.4"],
              ["Placa simplemente apoyada", "≤ 1.49√(E/σ_y)", "≤ 22.3"],
            ]
          },
          { t: "h3", v: "Postpandeo de Placas (Tension Field)" },
          { t: "p", v: "Después del pandeo local del alma, esta puede seguir cargándose mediante un campo tensional diagonal. La resistencia última del alma es mayor que la carga de pandeo. El diseño de tension field acepta el pandeo y dimensiona la estructura para soportar el campo tensional." },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Patín de larguero: b_f=80mm, t_f=8mm. Al 2024-T3 (E=73GPa, σ_y=324MPa). ¿Es el patín 'compacto' (sin pandeo local)?", hint: "Compara b_f/(2t_f) con 0.38√(E/σ_y).", sol: "b_f/(2t_f) = 80/(2×8) = 5.0\nLímite = 0.38×√(73,000/324) = 0.38×√225.3 = 0.38×15.01 = 5.70\n\n5.0 < 5.70 → El patín ES compacto ✓ No pandea localmente antes de alcanzar σ_y.\nMargen: 5.70/5.0 = 1.14 → 14% de margen sobre el límite compacto." },
          { level: "🟡 Medio", q: "Alma de larguero: h_w=300mm, t_w=3mm. Al 2024-T3. a) ¿Es compacta el alma?, b) Si no es compacta, calcula σ_cr de pandeo local del alma como placa (bordes simplemente apoyados, k=4, b=300mm).", hint: "h_w/t_w vs 3.76√(E/σ_y). Luego σ_cr = kπ²E/[12(1-ν²)(h/t)²].", sol: "a) h_w/t_w = 300/3 = 100\nLímite = 3.76×√(73000/324) = 3.76×15.01 = 56.4\n100 > 56.4 → El alma NO es compacta → puede pandear localmente\n\nb) σ_cr = 4×π²×73,000/[12×(1−0.33²)×(300/3)²]\n= 4×9.87×73,000/[12×0.891×10,000]\n= 2,882,220/106,920\n= 26.96 MPa\n\nEl alma pandea a solo 27 MPa (mucho menor que σ_y=324 MPa). Esta alma necesita rigidizadores transversales o debe diseñarse para tension field." },
          { level: "🔴 Difícil", q: "El larguero diseñado para tu proyecto tiene patines 100×12mm, alma 4×280mm, L_sin_arriostrar (entre costillas) = 350mm. Al 2024-T3 (E=73GPa, G=27.4GPa, σ_y=324MPa). Calcula: a) M_cr de LTB aproximado (usando M_cr ≈ π/L × √(EI_y×GJ)), b) Compara con M_diseño=120 kN·m, c) FS contra LTB.", hint: "I_y = I débil del larguero (sobre eje vertical). J = J_torsional St-Venant = Σbt³/3.", sol: "Propiedades del larguero (eje débil = flexión horizontal):\nI_y = 2×(12×100³/12) + 280×4³/12 = 2×1,000,000 + 1,493 = 2,001,493 mm⁴\n\nJ_torsional = (100×12³ + 100×12³ + 4×280³)/3 = (172,800+172,800+35,196,800)/3 = 11,847,467 mm⁴\n(Nota: J para sección abierta, no cajón)\n\na) M_cr ≈ π/L × √(EI_y × GJ)\n= π/350 × √(73,000×2,001,493 × 27,400×11,847,467)\n= 0.00898 × √(146,109,089,000,000 × 324,620,395,800)\n= 0.00898 × √(47.41×10²⁷)\n= 0.00898 × 6.885×10¹³·⁵ ... calculando:\nEI_y = 73,000×2,001,493 = 1.461×10¹¹\nGJ = 27,400×11,847,467 = 3.246×10¹¹\n√(EI_y×GJ) = √(4.742×10²²) = 2.178×10¹¹\nM_cr = π/350 × 2.178×10¹¹ = 0.008976 × 2.178×10¹¹ = 1.955×10⁹ N·mm = 1,955 kN·m\n\nb) M_diseño = 120 kN·m\n\nc) FS_LTB = M_cr/M_diseño = 1,955/120 = 16.3 — ¡enorme!\nCon un arriostramiento tan corto (350mm entre costillas), el larguero no sufre LTB. El LTB no es el modo crítico aquí — la flexión pura (σ=Mc/I) gobierna el diseño." },
        ],
      },
    ],
  },

  {
    id: 9,
    phase: "TEMA 9",
    title: "Laminados Compuestos (CFRP)",
    sub: "Mecánica de lámina, apilamiento, módulos efectivos, falla",
    color: "#818CF8",
    rgb: "129,140,248",
    icon: "🧱",
    exam: false,
    lessons: [
      {
        id: "9.1",
        title: "Teoría Clásica de Laminados — CLT",
        dur: "80 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Classical Lamination Theory Complete — MIT", url: "https://www.youtube.com/results?search_query=classical+lamination+theory+CLT+composite+ABD+matrix" },
          { lang: "🇺🇸", title: "Composite Mechanics Laminates — The Efficient Engineer", url: "https://www.youtube.com/results?search_query=composite+laminates+mechanics+efficient+engineer" },
          { lang: "🇪🇸", title: "Materiales Compuestos — Mecánica de Laminados", url: "https://www.youtube.com/results?search_query=materiales+compuestos+laminados+teoria+clasica+español" },
        ],
        keyPoints: [
          "Lámina UD: <strong>E₁ >> E₂</strong> — altamente anisótropa (fibra vs. matriz)",
          "Regla de mezclas: <strong>E₁ = V_f·E_f + V_m·E_m</strong>",
          "Matriz ABD: A = membrana · B = acoplamiento · D = flexión",
          "Laminado simétrico: B=0 → no hay acoplamiento flexión-membrana",
          "[0/±45/90]s = cuasi-isótropo → comportamiento isotrópico en el plano",
          "Criterio de Tsai-Wu para falla en laminados compuestos",
        ],
        theory: [
          { t: "h2", v: "Mecánica de la Lámina Unidireccional" },
          { t: "table", headers: ["Propiedad", "Símbolo", "CFRP UD típico", "Dirección"],
            rows: [
              ["Módulo fibra", "E₁", "135 GPa", "A lo largo de la fibra"],
              ["Módulo transversal", "E₂", "10 GPa", "Perpendicular a la fibra"],
              ["Módulo de corte", "G₁₂", "5.5 GPa", "En el plano 1-2"],
              ["Coef. de Poisson", "ν₁₂", "0.30", "—"],
            ]
          },
          { t: "formula-row", accent: "#818CF8", items: [
            { fm: "E₁ = V_f·E_f + V_m·E_m", fd: "Regla de mezclas (en serie)" },
            { fm: "1/E₂ = V_f/E_f + V_m/E_m", fd: "En paralelo (transversal)" },
          ]},
          { t: "h2", v: "Secuencias de Apilamiento Comunes" },
          { t: "table", headers: ["Secuencia", "Propiedades", "Uso en aeronáutica"],
            rows: [
              ["[0]ₙ", "Máxima rigidez en 0°", "Largueros bajo flexión axial"],
              ["[0/90]s", "Ortótropo equilibrado", "Paneles con carga biaxial"],
              ["[0/±45]s", "Alta rigidez y cortante", "Skin bajo cortante+tensión"],
              ["[0/±45/90]s", "Cuasi-isótropo", "Estructura primaria general"],
              ["[±45]s", "Máxima rigidez a cortante", "Paneles bajo torsión"],
            ]
          },
          { t: "h2", v: "Teoría Clásica de Laminados (CLT)" },
          { t: "p", v: "El comportamiento del laminado completo se describe por la ecuación:" },
          { t: "formula", accent: "#818CF8", main: "{N; M} = [A B; B D] × {ε₀; κ}", sub: "N = fuerzas por unidad de ancho · M = momentos · ε₀ = deformación del plano medio · κ = curvatura" },
          { t: "bullet", v: "<strong>Matriz A:</strong> rigidez de membrana (N-ε₀)" },
          { t: "bullet", v: "<strong>Matriz B:</strong> acoplamiento flexión-membrana (cero en laminados simétricos)" },
          { t: "bullet", v: "<strong>Matriz D:</strong> rigidez a flexión (M-κ)" },
          { t: "h3", v: "¿Por qué siempre usar laminados simétricos?" },
          { t: "p", v: "Si B ≠ 0, el laminado se curvará espontáneamente al aplicar cargas en su plano (extensión genera flexión y viceversa). Esto causa problemas de manufactura y comportamiento no esperado. Todo laminado aeronáutico debe ser simétrico respecto al plano medio." },
        ],
        problems: [
          { level: "🟢 Fácil", q: "CFRP: E_f=230 GPa, E_m=3.5 GPa, V_f=0.60. Calcula E₁ y E₂. ¿Cuántas veces más rígido en la dirección de la fibra?", hint: "E₁ = V_f×E_f + V_m×E_m. 1/E₂ = V_f/E_f + V_m/E_m.", sol: "V_m = 1−0.60 = 0.40\nE₁ = 0.60×230 + 0.40×3.5 = 138 + 1.4 = 139.4 GPa\n1/E₂ = 0.60/230 + 0.40/3.5 = 0.00261 + 0.1143 = 0.1169 GPa⁻¹\nE₂ = 8.55 GPa\nE₁/E₂ = 139.4/8.55 = 16.3×\nEl material es 16 veces más rígido en la dirección de la fibra que en la transversal." },
          { level: "🟡 Medio", q: "Laminado [0/±45/90]s de CFRP (16 láminas, t_total=2 mm). Bajo N_x=500 N/mm, N_y=0, N_xy=0. Módulo efectivo E_x=45 GPa (cuasi-isótropo). Calcula: a) ε_x del plano medio, b) Compara con Al 2024-T3 del mismo espesor bajo la misma carga. ¿Cuál se deforma más?", hint: "ε_x = N_x/(E_x × t). Para Al: ε_x = (N_x/t)/E_Al.", sol: "a) CFRP: ε_x = N_x/(E_x × t) = 500/(45,000×2) = 5.56×10⁻³\n\nb) Al 2024-T3: σ_x = N_x/t = 500/2 = 250 MPa\nε_x_Al = σ_x/E_Al = 250/73,000 = 3.42×10⁻³\n\nEl aluminio se deforma MENOS (ε_Al < ε_CFRP) aunque el CFRP tiene mayor resistencia específica.\nRazón: E_Al = 73 GPa vs E_CFRP_cuasi = 45 GPa.\nEl cuasi-isótropo sacrifica rigidez por uniformidad en todas las direcciones.\nPara una aplicación unidireccional, un [0]ₙ tendría E_x ≈ 135 GPa → ε = 500/(135,000×2) = 1.85×10⁻³ — mucho menor que Al." },
          { level: "🔴 Difícil", q: "Explica cómo se calculan los módulos efectivos Ex, Ey, Gxy y νxy de un laminado [0₂/±45/90]s de 8 láminas usando la teoría CLT (método de la matriz A). Usa E₁=135 GPa, E₂=10 GPa, G₁₂=5.5 GPa, ν₁₂=0.30, t_lám=0.25mm.", hint: "Para cada orientación θ, calcula la matriz Q reducida rotada Q̄(θ). Suma para obtener A = Σ Q̄ᵢ × tᵢ. Módulos efectivos: Ex = A₁₁/t − A₁₂²/(A₂₂t).", sol: "Fracciones: [0₂/±45/90]s → 0°:2lám, ±45°:2lám, 90°:2lám (por simetría) → proporciones: 0°:25%, ±45°:50%, 90°:25%\n\nMatriz Q reducida para lámina UD en eje material:\nQ₁₁ = E₁/(1-ν₁₂ν₂₁) = 135,000/(1−0.30×0.0222) = 135,000/0.9933 = 135,913 MPa\nν₂₁ = ν₁₂×E₂/E₁ = 0.30×10/135 = 0.0222\nQ₂₂ = E₂/(1-ν₁₂ν₂₁) = 10,000/0.9933 = 10,067 MPa\nQ₁₂ = ν₁₂Q₂₂ = 0.30×10,067 = 3,020 MPa\nQ₆₆ = G₁₂ = 5,500 MPa\n\nPara θ=0°: Q̄=Q (sin transformación)\nPara θ=90°: Q̄₁₁=Q₂₂=10,067, Q̄₂₂=Q₁₁=135,913\nPara θ=±45° (promedio): Q̄₁₁=Q̄₂₂=(Q₁₁+Q₂₂+2Q₁₂+4Q₆₆)/4 ≈ 37,375 MPa\n\nA = Σ Q̄ᵢ×tᵢ:\nA₁₁ = (0.25×135,913 + 0.50×37,375 + 0.25×10,067)×2mm\n= (33,978+18,688+2,517)×2 = 55,183×2 = 110,366 N/mm\n\nEx = A₁₁/t_total = 110,366/2 = 55,183 MPa ≈ 55.2 GPa\n(Por simetría cuasi-isótropa: Ex ≈ Ey ≈ 55 GPa — valor razonable para este laminado)" },
        ],
      },
      {
        id: "9.2",
        title: "Carga Fuera del Eje y Laminados Simétricos Bajo Carga",
        dur: "50 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Off-Axis Loading in Composites", url: "https://www.youtube.com/results?search_query=off+axis+loading+composite+laminates+transformation" },
          { lang: "🇪🇸", title: "Laminados Compuestos Bajo Carga General", url: "https://www.youtube.com/results?search_query=laminados+compuestos+carga+general+eje+rotado" },
        ],
        keyPoints: [
          "Carga fuera del eje: la fibra no está alineada con la carga → transformación de esfuerzos",
          "Matriz de transformación T relaciona esfuerzos en eje global y material",
          "La lámina a ±45° maximiza la rigidez al cortante G₁₂",
          "Acoplamiento extensión-torsión en laminados no simétricos: evitar siempre",
          "Laminado balanceado: igual número de láminas a +θ y −θ → A₁₆=A₂₆=0",
          "Para diseño: preferir laminados simétricos Y balanceados",
        ],
        theory: [
          { t: "h2", v: "Transformación de Esfuerzos en la Lámina" },
          { t: "p", v: "Cuando la fibra está a un ángulo θ respecto al eje de carga, los esfuerzos en el sistema material (1,2) son diferentes a los del sistema global (x,y). La transformación es:" },
          { t: "formula", accent: "#818CF8", main: "σ₁ = σₓcos²θ + σᵧsin²θ + 2τₓᵧsinθcosθ", sub: "Análogo para σ₂ y τ₁₂ · Usar matriz [T] para el sistema completo" },
          { t: "h3", v: "Módulo Efectivo a un Ángulo θ" },
          { t: "formula", accent: "#818CF8", main: "1/E_x(θ) = cos⁴θ/E₁ + sin⁴θ/E₂ + cos²θsin²θ(1/G₁₂ − 2ν₁₂/E₁)", sub: "E_x varía fuertemente con θ · Mínimo a 45°, máximo a 0°" },
          { t: "h2", v: "Tipos de Laminados" },
          { t: "table", headers: ["Tipo", "Condición", "Propiedad"],
            rows: [
              ["Simétrico", "Láminas en espejo respecto al plano medio", "B=0 → sin acoplamiento flexión-extensión"],
              ["Balanceado", "Por cada +θ hay un −θ", "A₁₆=A₂₆=0 → sin acoplamiento extensión-cortante"],
              ["Cuasi-isótropo", "Simétrico + igual número en 0°,±45°,90°", "A isótropo en el plano"],
              ["Ortótropo", "Solo 0° y 90°", "Propiedades diferentes en x e y"],
            ]
          },
          { t: "h2", v: "¿Por qué usar [0/±45/90]s en estructuras primarias?" },
          { t: "bullet", v: "0°: resiste cargas axiales (flexión del ala)" },
          { t: "bullet", v: "±45°: resiste cortante (torsión de la caja y flujo de cortante en el skin)" },
          { t: "bullet", v: "90°: resiste cargas transversales y mejora resistencia a impacto y delaminación" },
          { t: "bullet", v: "El conjunto es cuasi-isótropo → no hay dirección débil → tolerante a cargas de dirección desconocida" },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Lámina CFRP a θ=45° bajo σₓ=100 MPa puro. E₁=135 GPa, E₂=10 GPa, G₁₂=5.5 GPa, ν₁₂=0.30. Calcula σ₁, σ₂, τ₁₂ usando las fórmulas de transformación.", hint: "σ₁ = σₓcos²45 + 0 + 0. σ₂ = σₓsin²45. τ₁₂ = −σₓsin45·cos45.", sol: "cos45 = sin45 = 1/√2 = 0.7071\n\nσ₁ = σₓcos²45 = 100×0.5 = 50 MPa\nσ₂ = σₓsin²45 = 100×0.5 = 50 MPa\nτ₁₂ = −σₓsin45·cos45 = −100×0.5 = −50 MPa\n\nInteresante: bajo carga axial pura, la lámina a 45° siente igual tensión en ambas direcciones más cortante de igual magnitud. Esto explica por qué las láminas a ±45° son buenas para cortante — bajo cortante global, ellas ven esfuerzos axiales puros en sus ejes materiales." },
          { level: "🟡 Medio", q: "Calcula E_x para láminas de CFRP a θ = 0°, 30°, 45°, 60°, 90°. Grafica conceptualmente cómo varía E_x con θ y explica por qué la lámina a 45° tiene tan baja rigidez axial.", hint: "1/E_x = cos⁴θ/E₁ + sin⁴θ/E₂ + cos²θsin²θ(1/G₁₂−2ν₁₂/E₁).", sol: "C = 1/G₁₂ − 2ν₁₂/E₁ = 1/5500 − 2×0.30/135000 = 1.818×10⁻⁴ − 4.44×10⁻⁶ = 1.773×10⁻⁴\n\nθ=0°: 1/E_x = 1/135000+0+0 → E_x = 135 GPa\nθ=30°: 1/E_x = (0.75)²/135000 + (0.25)²/10000 + (0.75×0.25)×1.773×10⁻⁴\n= 4.167×10⁻⁶ + 6.25×10⁻⁶ + 3.325×10⁻⁵ = 4.396×10⁻⁵ → E_x = 22.7 GPa\nθ=45°: 1/E_x = 0.25/135000+0.25/10000+0.25×1.773×10⁻⁴\n= 1.852×10⁻⁶+25×10⁻⁶+4.43×10⁻⁵ = 7.08×10⁻⁵ → E_x = 14.1 GPa\nθ=60°: por simetría con 30° → E_x ≈ 22.7 GPa\nθ=90°: E_x = E₂ = 10 GPa\n\nA 45°, E_x es mínimo (~10% de E₁) porque la carga axial debe pasar por la matriz (rigidez E₂) y el corte (G₁₂) en lugar de la fibra. La fibra a 45° no está en la dirección de la carga → no puede 'empujar' con su alta rigidez." },
          { level: "🔴 Difícil", q: "Un panel de ala de CFRP [0₃/±45/90]s (t_lám=0.125mm, 12 láminas) soporta N_x=800 N/mm, N_y=200 N/mm, N_xy=300 N/mm. Estima qué lámina falla primero usando el criterio de máxima tensión. Calcula σ₁,σ₂,τ₁₂ en las láminas a 0° y ±45° asumiendo distribución igual de carga (simplificación).", hint: "σ_global = N/t_total. Transforma a ejes de material para cada orientación. Compara con X_T, Y_T, S.", sol: "t_total = 12×0.125 = 1.5 mm\nσₓ = 800/1.5 = 533.3 MPa · σᵧ = 200/1.5 = 133.3 MPa · τₓᵧ = 300/1.5 = 200 MPa\n\nLÁMINA 0° (θ=0):\nσ₁ = σₓ = 533.3 MPa · σ₂ = σᵧ = 133.3 MPa · τ₁₂ = τₓᵧ = 200 MPa\nÍndices: 533.3/1500=0.356, 133.3/50=2.67 ← SUPERA 1!, 200/70=2.86 ← SUPERA 1!\nLA LÁMINA 0° FALLA por σ₂ y τ₁₂\n\nLÁMINA +45° (θ=45):\nσ₁ = 533.3×0.5+133.3×0.5+2×200×0.5 = 266.65+66.65+200 = 533.3 MPa\nσ₂ = 533.3×0.5+133.3×0.5−200 = 266.65+66.65−200 = 133.3 MPa\nτ₁₂ = −(533.3−133.3)×0.5+200×(0−1)... usando la fórmula correcta:\nτ₁₂ = −(σₓ−σᵧ)/2×sin2θ+τₓᵧcos2θ = −200×1+200×0 = −200 MPa\nÍndices: 533.3/1500=0.356, 133.3/50=2.67 ← falla, 200/70=2.86 ← falla\n\nConclusión: la lámina 0° falla primero (índices más altos por la interacción). El criterio de máxima tensión indica que σ₂ y τ₁₂ están muy por encima de sus límites bajo esta carga combinada. El laminado necesita más láminas a 90° y ±45° para distribuir mejor la carga transversal y el cortante." },
        ],
      },
    ],
  },

  {
    id: 10,
    phase: "TEMA 10",
    title: "Método de Elementos Finitos (FEM)",
    sub: "Variacional, barras, vigas, armaduras, ensamblaje y solución",
    color: "#2DD4BF",
    rgb: "45,212,191",
    icon: "🔢",
    exam: false,
    lessons: [
      {
        id: "10.1",
        title: "FEM: Fundamentos, Elemento Barra y Ensamblaje",
        dur: "85 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "Finite Element Method from Scratch — Full Tutorial", url: "https://www.youtube.com/results?search_query=finite+element+method+from+scratch+structural+bar+element" },
          { lang: "🇺🇸", title: "FEM Stiffness Matrix Assembly — Step by Step", url: "https://www.youtube.com/results?search_query=FEM+stiffness+matrix+assembly+global+truss" },
          { lang: "🇪🇸", title: "Método de Elementos Finitos — Completo Español", url: "https://www.youtube.com/results?search_query=metodo+elementos+finitos+rigidez+barra+español" },
        ],
        keyPoints: [
          "FEM: divide el continuo en elementos → resuelve nodo a nodo",
          "Elemento barra 1D: <strong>[K]_e = AE/L × [1,−1;−1,1]</strong>",
          "Ensamblaje: sumar contribuciones de cada elemento en posiciones de DOF globales",
          "Aplicar condiciones de frontera → reducir el sistema → resolver {d} = [K]⁻¹{F}",
          "Post-proceso: σ = E×(u_j−u_i)/L para cada elemento",
          "FEM en el ala: necesario para geometría variable, concentraciones de esfuerzo y pandeo",
        ],
        theory: [
          { t: "h2", v: "Fundamento Matemático del FEM" },
          { t: "p", v: "El FEM transforma las ecuaciones diferenciales parciales (PDEs) del sólido continuo en un sistema de ecuaciones algebraicas lineales que puede resolverse numéricamente. El principio del trabajo virtual es la base:" },
          { t: "formula", accent: "#2DD4BF", main: "∫_V [B]ᵀ [D] [B] dV · {d} = {F}", sub: "Forma débil de las ecuaciones de equilibrio · [B] = matriz gradiente · [D] = constitutiva" },
          { t: "h3", v: "Pasos del Análisis FEM" },
          { t: "bullet", v: "<strong>1. Discretización:</strong> dividir el dominio en elementos finitos (barras, triángulos, tetraedros...)" },
          { t: "bullet", v: "<strong>2. Funciones de forma N:</strong> interpolación de desplazamientos entre nodos" },
          { t: "bullet", v: "<strong>3. Matriz elemental [K]_e:</strong> rigidez de cada elemento" },
          { t: "bullet", v: "<strong>4. Ensamblaje global:</strong> [K] = Σ[K]_e en posiciones de DOF globales" },
          { t: "bullet", v: "<strong>5. Condiciones de contorno:</strong> fijar DOF conocidos (desplazamientos nulos en apoyos)" },
          { t: "bullet", v: "<strong>6. Resolver:</strong> {d} = [K]⁻¹{F}" },
          { t: "bullet", v: "<strong>7. Post-proceso:</strong> calcular ε, σ en cada elemento" },
          { t: "h2", v: "Elemento Barra 1D" },
          { t: "formula", accent: "#2DD4BF", main: "[K]_e = (AE/L) × [[1, −1], [−1, 1]]", sub: "DOF: desplazamiento axial en nodo i (uᵢ) y nodo j (uⱼ)" },
          { t: "h2", v: "Elemento de Viga (Bernoulli-Euler)" },
          { t: "p", v: "Para vigas, cada nodo tiene 2 DOF: deflexión v y rotación θ. La matriz elemental 4×4 involucra las funciones de forma cúbicas (Hermite)." },
          { t: "h2", v: "Ensamblaje — Ejemplo con 2 barras" },
          { t: "p", v: "Para una estructura con 3 nodos (1-2-3) y 2 barras (1-2 y 2-3), las matrices elementales 2×2 se suman en la posición correcta de la matriz global 3×3:" },
          { t: "table", headers: ["Barra", "DOF", "Contribución a K_global"],
            rows: [
              ["Barra 1-2 (k₁)", "u₁, u₂", "K[1,1]+=k₁, K[1,2]+=−k₁, K[2,1]+=−k₁, K[2,2]+=k₁"],
              ["Barra 2-3 (k₂)", "u₂, u₃", "K[2,2]+=k₂, K[2,3]+=−k₂, K[3,2]+=−k₂, K[3,3]+=k₂"],
            ]
          },
        ],
        problems: [
          { level: "🟢 Fácil", q: "Dos barras de Al 2024-T3 en serie: Barra 1: A=400mm², L=500mm; Barra 2: A=200mm², L=300mm. E=73 GPa. Nodo 1 fijo, nodo 3 libre con F=60 kN. Usando FEM: a) Calcula k₁ y k₂, b) Ensambla K global, c) Resuelve para u₂ y u₃, d) Calcula σ en cada barra.", hint: "kᵢ = AᵢE/Lᵢ. Sistema 2×2 para nodos libres (nodo 1 fijo → u₁=0). Resuelve por regla de Cramer o sustitución.", sol: "a) k₁ = 400×73,000/500 = 58,400 N/mm\nk₂ = 200×73,000/300 = 48,667 N/mm\n\nb) K_global 3×3 con u₁=0 → sistema 2×2:\n[k₁+k₂, −k₂][u₂]   [0]\n[−k₂,   k₂ ][u₃] = [60,000]\n\n[107,067, −48,667][u₂]   [0]\n[−48,667, 48,667 ][u₃] = [60,000]\n\nc) De la primera ecuación: u₂ = 48,667u₃/107,067\nSustituyendo en la segunda:\n−48,667×(48,667u₃/107,067) + 48,667u₃ = 60,000\nu₃(48,667 − 48,667²/107,067) = 60,000\nu₃(48,667 − 22,100) = 60,000\nu₃ × 26,567 = 60,000\nu₃ = 2.259 mm\nu₂ = 48,667×2.259/107,067 = 1.027 mm\n\nd) σ₁ = E(u₂−u₁)/L₁ = 73,000×1.027/500 = 150.0 MPa\nσ₂ = E(u₃−u₂)/L₂ = 73,000×(2.259−1.027)/300 = 73,000×1.232/300 = 300.0 MPa\nVerificación: F = σ₂×A₂ = 300×200 = 60,000 N = 60 kN ✓" },
          { level: "🟡 Medio", q: "Armadura de 2 barras (tipo V): Nodo 1(0,0) fijo, Nodo 2(1000,0) fijo, Nodo 3(500,866) libre con F_y=−50 kN. Barra 1-3 y barra 2-3, ambas A=300mm², E=73 GPa. Calcula: a) Longitudes y ángulos, b) Matrices de rigidez globales de cada barra, c) u₃ y v₃.", hint: "L = √(Δx²+Δy²). Para barra en ángulo θ: K_global = AE/L × [c²,cs,−c²,−cs; cs,s²,−cs,−s²; −c²,−cs,c²,cs; −cs,−s²,cs,s²] donde c=cosθ, s=sinθ.", sol: "a) Barra 1-3: Δx=500, Δy=866 → L₁₃=√(500²+866²)=√(250,000+749,956)=1000 mm · θ₁₃=60° · c=0.5, s=0.866\nBarra 2-3: Δx=−500, Δy=866 → L₂₃=1000 mm · θ₂₃=120° · c=−0.5, s=0.866\n\nb) k₁₃ = k₂₃ = 300×73,000/1000 = 21,900 N/mm\n\nK₁₃ (DOF u₁,v₁,u₃,v₃):\n21,900×[0.25, 0.433, −0.25, −0.433;\n        0.433, 0.75, −0.433, −0.75;\n        −0.25, −0.433, 0.25, 0.433;\n        −0.433, −0.75, 0.433, 0.75]\n\nK₂₃ (DOF u₂,v₂,u₃,v₃):\n21,900×[0.25, −0.433, −0.25, 0.433;\n        −0.433, 0.75, 0.433, −0.75;\n        −0.25, 0.433, 0.25, −0.433;\n        0.433, −0.75, −0.433, 0.75]\n\nc) Sistema para u₃,v₃ (nodos 1 y 2 fijos):\nK₃₃ = K₁₃[u₃,v₃] + K₂₃[u₃,v₃]\n= 21,900×[(0.25+0.25), (0.433−0.433); (0.433−0.433), (0.75+0.75)]\n= 21,900×[0.5, 0; 0, 1.5]\n= [10,950, 0; 0, 32,850]\n\n{F} = {0, −50,000}\n[10,950, 0][u₃]   [0]\n[0, 32,850][v₃] = [−50,000]\n\nu₃ = 0 mm (por simetría, no hay desplazamiento horizontal)\nv₃ = −50,000/32,850 = −1.522 mm (baja 1.522 mm)" },
          { level: "🔴 Difícil", q: "Justifica con 3 argumentos técnicos concretos por qué el análisis FEM es imprescindible para el proyecto del ala (Opción B) y no puede reemplazarse solo con las fórmulas analíticas del curso. Para cada argumento da una ecuación o concepto del curso que 'falla' al aplicarse al ala real.", hint: "Piensa en variación de sección, concentraciones de esfuerzo, y comportamiento acoplado.", sol: "Argumento 1 — GEOMETRÍA VARIABLE:\nLa fórmula de flexión σ=My/I asume I=constante a lo largo del larguero.\nEn el ala real, la cuerda y el perfil varían continuamente desde la raíz hasta la punta (ala cónica/trapezoidal). Esto significa que I(x) varía con x → la fórmula EI×d²v/dx²=M solo puede integrarse numéricamente. FEM discretiza el ala en elementos de longitud pequeña, cada uno con su I local → solución exacta de la deflexión y distribución de esfuerzos.\n\nArgumento 2 — CONCENTRACIONES DE ESFUERZO:\nEn los remaches, pasadores y esquinas de costillas, el esfuerzo local es Kt×σ_nominal (Kt=2-4 dependiendo de la geometría). Las fórmulas del curso (σ=My/I, τ=VQ/It) dan el esfuerzo NOMINAL, no el local. Para la verificación a fatiga (crítica en el ala — millones de ciclos), se necesita el esfuerzo local. Solo el FEM con malla refinada en los concentradores puede calcularlo con precisión.\n\nArgumento 3 — PANDEO INTERACTIVO:\nHay dos tipos de pandeo en el ala: pandeo local del skin (entre costillas, σ_cr de placa) y pandeo global del larguero como columna. En la realidad, estos dos modos interactúan — el pandeo local del skin reduce la rigidez efectiva del larguero y afecta la carga crítica global. Las fórmulas de Euler y de pandeo de placas son independientes → subestiman el peligro del pandeo interactivo. FEM con análisis de autovalores (eigenvalue buckling) resuelve el problema acoplado dando la carga crítica real del sistema completo ala-larguero-skin-costillas." },
        ],
      },
      {
        id: "10.2",
        title: "Elementos 2D, Armaduras y Aplicación al Ala",
        dur: "60 min",
        priority: false,
        videos: [
          { lang: "🇺🇸", title: "2D Finite Elements CST Triangle", url: "https://www.youtube.com/results?search_query=2D+finite+elements+CST+triangle+plane+stress" },
          { lang: "🇺🇸", title: "FEM Truss Analysis Complete Example", url: "https://www.youtube.com/results?search_query=FEM+truss+analysis+complete+example+stiffness+matrix" },
          { lang: "🇪🇸", title: "Elementos Finitos 2D y Armaduras", url: "https://www.youtube.com/results?search_query=elementos+finitos+2D+armaduras+español+completo" },
        ],
        keyPoints: [
          "Elemento CST (triángulo de deformación constante): 3 nodos × 2 DOF = 6 DOF",
          "Deformaciones constantes en el CST → precisión baja, mallas finas necesarias",
          "Elemento Q4 (cuadrilátero): 4 nodos × 2 DOF = 8 DOF · más preciso que CST",
          "Para el ala: el skin se modela con elementos de placa (shell) o planos",
          "Los largueros y costillas se modelan con elementos de viga (beam)",
          "Convergencia: refinar la malla hasta que los resultados no cambien significativamente",
        ],
        theory: [
          { t: "h2", v: "Elemento Triangular CST (Constant Strain Triangle)" },
          { t: "p", v: "El CST es el elemento 2D más simple. Tiene 3 nodos (i, j, k) con 2 DOF cada uno (u y v). Las deformaciones son constantes dentro del elemento." },
          { t: "formula", accent: "#2DD4BF", main: "[K]_e = t × A_e × [B]ᵀ[D][B]", sub: "t = espesor · A_e = área del elemento · [B] = matriz gradiente · [D] = matriz constitutiva" },
          { t: "p", v: "Limitaciones del CST: deformaciones constantes → el esfuerzo es uniforme en cada elemento → necesita mallas muy finas para gradientes de esfuerzo altos (como en concentraciones de esfuerzo)." },
          { t: "h2", v: "Modelado FEM del Ala" },
          { t: "bullet", v: "<strong>Skin:</strong> elementos shell (placa+membrana) — plano con flexión out-of-plane" },
          { t: "bullet", v: "<strong>Largueros y costillas:</strong> elementos beam (viga) — axial + flexión + cortante" },
          { t: "bullet", v: "<strong>Fittings y remaches:</strong> elementos barra o conector con propiedades de rigidez calibradas" },
          { t: "bullet", v: "<strong>Uniones skin-costilla:</strong> elementos rígidos (RBE2) o flexibles (RBE3)" },
          { t: "h3", v: "Refinamiento de Malla y Convergencia" },
          { t: "p", v: "Una malla gruesa da resultados incorrectos. La convergencia se verifica refinando la malla en 2× y comparando. Si los resultados cambian <5%, la malla es suficientemente fina." },
          { t: "table", headers: ["Zona", "Tamaño de elemento recomendado", "Razón"],
            rows: [
              ["Zona general del ala", "~50mm", "Captura la flexión global"],
              ["Zona de costillas y largueros", "~20mm", "Captura gradientes de cortante"],
              ["Fitting de raíz", "~5mm", "Concentración de esfuerzos"],
              ["Agujero de remache", "~2mm", "Kt muy localizado"],
            ]
          },
        ],
        problems: [
          { level: "🟢 Fácil", q: "¿Qué tipo de elemento FEM usarías para modelar cada parte del ala? a) Skin del ala, b) Alma del larguero, c) Patín del larguero, d) Fitting de conexión ala-fuselaje, e) Remaches.", hint: "Piensa en la geometría y el tipo de carga de cada elemento.", sol: "a) Skin del ala: elementos SHELL (o QUAD4/TRIA3) — el skin es una placa delgada que lleva carga en su plano (membrana: N, cortante) y también puede pandear (flexión out-of-plane). El elemento shell captura ambos efectos.\n\nb) Alma del larguero: elementos SHELL — el alma es un panel de pared delgada bajo cortante. Misma justificación que el skin.\n\nc) Patín del larguero: elementos BEAM o SHELL — el patín trabaja principalmente a carga axial (tensión/compresión por flexión). Un elemento beam 1D es suficiente para el análisis global; shells para análisis de pandeo local.\n\nd) Fitting de conexión: elementos SOLID (hexaedros o tetraedros 3D) — la geometría compleja del fitting (agujeros para pernos, transición de sección) requiere elementos sólidos. También se usan RBE2 (rigid body elements) para modelar la rigidez de pernos.\n\ne) Remaches: elementos FASTENER o RBE2/CBUSH (resorte de rigidez calibrada). El remache conecta dos partes — se modela como un elemento conector con la rigidez de cortante del remache calculada de pruebas." },
          { level: "🟡 Medio", q: "Un panel cuadrado de skin de Al 2024-T3 (200×200mm, t=2mm) está modelado con 4 elementos CST (cortado diagonalmente). Bajo tensión uniforme σₓ=100 MPa: a) ¿Cuántos DOF tiene el modelo completo (incluyendo los 5 nodos del mesh)? b) ¿Cuántos DOF quedan libres si los bordes izquierdo y derecho están fijos? c) ¿El CST puede representar la distribución lineal de esfuerzos en la sección?", hint: "DOF = nodos × 2 (en 2D). Con bordes fijos: contar nodos en bordes libres.", sol: "a) El panel 2×2 con diagonal tiene 5 nodos × 2 DOF = 10 DOF totales.\n(Nodos en (0,0), (200,0), (200,200), (0,200) y (100,100) centro)\n\nb) Bordes izquierdo (x=0) y derecho (x=200) fijos:\nNodos fijos: (0,0), (0,200), (200,0), (200,200) → 4 nodos × 2 DOF = 8 DOF fijos\nDOF libres: 10−8 = 2 DOF (solo el nodo central se puede mover)\n\nc) El CST tiene deformación CONSTANTE en cada elemento → esfuerzo CONSTANTE en cada elemento.\nNO puede representar distribución lineal de esfuerzos dentro de un elemento.\nPara capturar un gradiente lineal, necesitas al menos 2 elementos en la dirección del gradiente.\nPara gradiente cuadrático → muchos más elementos o usar elementos de orden superior (Q8, T6)." },
          { level: "🔴 Difícil", q: "Estima el número total de DOF y el tiempo de cálculo aproximado para un modelo FEM completo del ala de tu proyecto (semienvergadura=12m, 30 costillas, 2 largueros). Asume: skin malla 50mm, largueros y costillas malla 30mm. ¿Es viable el análisis en una laptop estándar?", hint: "Calcula área del skin, longitud de largueros/costillas. Divide entre tamaño de elemento para obtener número de elementos. DOF = elementos × DOF_por_elemento.", sol: "SKIN (superficies):\nÁrea total del skin (aprox): 12m × 1.5m (cuerda media) × 2 (sup+inf) = 36 m² = 36×10⁶ mm²\nÁrea por elemento QUAD4 (50×50mm) = 2500 mm²\nNúmero de elementos de skin = 36,000,000/2500 = 14,400 elementos\n\nLARGUEROS (2 × longitud 12m = 24m = 24,000mm):\nAlma: 24,000mm × 300mm altura / (30×30 mm²) = 8,000 elementos\nPatines: 2 largueros × 2 patines × 24,000mm / 30mm = 3,200 elementos beam\n\nCOSTILLAS (30 costillas, cuerda media 1.5m):\n30 × 1,500mm / 30mm × 2 (alma+patines) = 3,000 elementos\n\nTOTAL: ~29,000 elementos\nDOF (QUAD4=4 nodos×6 DOF_shell = 24 DOF/elemento... típicamente ~5 DOF/nodo en shell):\n~25,000 nodos × 5 DOF = 125,000 DOF\n\nTiempo de cálculo:\nSistema de 125,000 DOF: método directo (LU) → O(n³) → tiempo ≈ (125,000)³ / velocidad\nModern laptop: ~10⁹ ops/s → tiempo ≈ (1.25×10⁵)³/10⁹ = 1.95×10⁶ s → imposible directamente\nCon solver iterativo (PCG) → O(n×√n) → tiempo ≈ 1.25×10⁵×354/10⁹ ≈ 0.044 s → muy rápido\n\nConclusión: 125k DOF es PERFECTAMENTE manejable en Nastran/Abaqus en una laptop moderna (<5 min de cálculo). Los modelos reales de ala tienen 10-100 millones de DOF (múltiples condiciones de carga, mallas más finas) y se corren en clusters de servidores." },
        ],
      },
    ],
  },
];

// ─── FORMULA RENDERERS ───────────────────────────────────────────────────────
function Formula({ main, sub, accent }) {
  return (
    <div style={{
      background: `${accent}12`,
      border: `1px solid ${accent}35`,
      borderLeft: `3px solid ${accent}`,
      borderRadius: 10,
      padding: "14px 20px",
      margin: "14px 0",
      textAlign: "center",
    }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 20,
        fontWeight: 700,
        color: accent,
        letterSpacing: 1,
        lineHeight: 1.5,
      }}>{main}</div>
      {sub && <div style={{ fontSize: 12, color: accent, opacity: 0.65, marginTop: 5 }}>{sub}</div>}
    </div>
  );
}

function FormulaRow({ items, accent }) {
  return (
    <div style={{
      background: `${accent}0A`,
      border: `1px solid ${accent}25`,
      borderRadius: 10,
      padding: "14px 16px",
      margin: "14px 0",
      display: "flex",
      justifyContent: "center",
      gap: 28,
      flexWrap: "wrap",
    }}>
      {items.map((item, i) => (
        <div key={i} style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 700, color: accent }}>{item.fm}</div>
          <div style={{ fontSize: 11, color: accent, opacity: 0.6, marginTop: 3 }}>{item.fd}</div>
        </div>
      ))}
    </div>
  );
}

function Tensor({ label, rows, accent }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, margin: "16px 0" }}>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, color: accent }}>{label}</span>
      <div style={{ borderLeft: `3px solid ${accent}`, borderRight: `3px solid ${accent}`, padding: "4px 12px" }}>
        {rows.map((row, i) => (
          <div key={i} style={{ display: "flex", gap: 20, justifyContent: "center" }}>
            {row.map((cell, j) => (
              <span key={j} style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 15,
                color: accent,
                width: 50,
                textAlign: "center",
                padding: "4px 0",
              }}>{cell}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function DataTable({ headers, rows, accent }) {
  return (
    <div style={{ overflowX: "auto", margin: "12px 0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{
                padding: "8px 12px",
                textAlign: "left",
                color: accent,
                fontSize: 11,
                letterSpacing: 1,
                borderBottom: `1px solid ${accent}40`,
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
              {row.map((cell, j) => (
                <td key={j} style={{
                  padding: "8px 12px",
                  color: j === 0 ? "#D0E8F5" : "#7A90A8",
                  fontFamily: j === 0 ? "'DM Sans', sans-serif" : "'JetBrains Mono', monospace",
                  fontSize: j === 0 ? 13 : 12,
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TheoryBlock({ item, accent }) {
  switch (item.t) {
    case "h2":
      return (
        <div style={{
          fontSize: 17,
          fontWeight: 700,
          color: accent,
          margin: "22px 0 10px",
          paddingBottom: 7,
          borderBottom: `1px solid ${accent}25`,
          fontFamily: "'DM Sans', sans-serif",
        }}>{item.v}</div>
      );
    case "h3":
      return (
        <div style={{
          fontSize: 14,
          fontWeight: 600,
          color: "#B0CDE0",
          margin: "16px 0 7px",
          fontFamily: "'DM Sans', sans-serif",
        }}>{item.v}</div>
      );
    case "p":
      return (
        <p style={{
          fontSize: 14,
          color: "#7A90A8",
          lineHeight: 1.75,
          margin: "6px 0",
        }}>{item.v}</p>
      );
    case "bullet":
      return (
        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 7 }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%",
            background: accent, flexShrink: 0, marginTop: 7,
          }} />
          <div
            style={{ fontSize: 14, color: "#7A90A8", lineHeight: 1.65 }}
            dangerouslySetInnerHTML={{ __html: item.v }}
          />
        </div>
      );
    case "formula":
      return <Formula main={item.main} sub={item.sub} accent={accent} />;
    case "formula-row":
      return <FormulaRow items={item.items} accent={accent} />;
    case "tensor":
      return <Tensor label={item.label} rows={item.rows} accent={accent} />;
    case "table":
      return <DataTable headers={item.headers} rows={item.rows} accent={accent} />;
    default:
      return null;
  }
}

// ─── PROBLEM CARD ─────────────────────────────────────────────────────────────
function ProblemCard({ problem, idx, accent }) {
  const [open, setOpen] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const [showHint, setShowHint] = useState(false);

  return (
    <div style={{
      background: "#0C1525",
      border: `1px solid ${open ? accent + "40" : "rgba(255,255,255,0.06)"}`,
      borderRadius: 12,
      marginBottom: 10,
      overflow: "hidden",
      transition: "border-color 0.2s",
    }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 18px", cursor: "pointer",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 13 }}>{problem.level}</span>
          <span style={{ fontSize: 13, color: "#B0C8DC" }}>Problema {idx + 1}</span>
        </div>
        <span style={{ color: accent, fontSize: 13 }}>{open ? "▲" : "▼"}</span>
      </div>
      {open && (
        <div style={{ padding: "0 18px 18px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p style={{
            fontSize: 14, color: "#C0D8EC", lineHeight: 1.7, margin: "14px 0",
          }}>{problem.q}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
            <button
              onClick={() => setShowHint(!showHint)}
              style={{
                padding: "7px 14px", borderRadius: 7, border: "1px solid rgba(255,180,0,0.3)",
                background: "rgba(255,180,0,0.08)", color: "#FBBF24", cursor: "pointer",
                fontSize: 12, fontFamily: "'DM Sans', sans-serif",
              }}
            >💡 {showHint ? "Ocultar hint" : "Ver hint"}</button>
            <button
              onClick={() => setShowSol(!showSol)}
              style={{
                padding: "7px 14px", borderRadius: 7, border: `1px solid ${accent}40`,
                background: `${accent}0F`, color: accent, cursor: "pointer",
                fontSize: 12, fontFamily: "'DM Sans', sans-serif",
              }}
            >📖 {showSol ? "Ocultar solución" : "Ver solución"}</button>
          </div>
          {showHint && (
            <div style={{
              marginTop: 10, padding: "11px 14px", background: "rgba(255,180,0,0.07)",
              border: "1px solid rgba(255,180,0,0.2)", borderRadius: 8,
              fontSize: 13, color: "#E5C97A", lineHeight: 1.6,
            }}>
              💡 <strong>Hint:</strong> {problem.hint}
            </div>
          )}
          {showSol && (
            <div style={{
              marginTop: 10, padding: "14px 16px", background: `${accent}09`,
              border: `1px solid ${accent}30`, borderRadius: 8,
              fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5,
              color: "#A8D8B0", lineHeight: 1.8, whiteSpace: "pre-wrap",
            }}>
              {problem.sol}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── VIDEO CARD ───────────────────────────────────────────────────────────────
function VideoCard({ video, accent }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "11px 14px", borderRadius: 9,
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        textDecoration: "none", marginBottom: 8,
        transition: "background 0.15s",
      }}
      onMouseEnter={e => e.currentTarget.style.background = `${accent}10`}
      onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
    >
      <span style={{ fontSize: 18 }}>▶️</span>
      <div>
        <div style={{ fontSize: 13, color: "#C0D8EC" }}>{video.title}</div>
        <div style={{ fontSize: 11, color: "#4A7090", marginTop: 2 }}>{video.lang} YouTube — click para buscar</div>
      </div>
    </a>
  );
}

// ─── LESSON VIEW ─────────────────────────────────────────────────────────────
function LessonView({ phase, lesson, onBack, onComplete, isCompleted }) {
  const [tab, setTab] = useState("theory");

  const tabs = [
    { key: "theory", label: "📖 Teoría" },
    { key: "problems", label: "🧠 Problemas" },
    { key: "videos", label: "🎬 Videos" },
  ];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "22px 18px" }}>
      {/* Lesson header */}
      <div style={{
        background: `linear-gradient(135deg, ${phase.color}14, #0C1525)`,
        border: `1px solid ${phase.color}30`,
        borderRadius: 14, padding: "22px 24px", marginBottom: 18,
      }}>
        <div style={{ fontSize: 10, letterSpacing: 3, color: phase.color, marginBottom: 4 }}>
          {phase.phase} · Lección {lesson.id}
          {lesson.priority && (
            <span style={{
              marginLeft: 10, background: "#F43F5E20", border: "1px solid #F43F5E40",
              borderRadius: 4, padding: "1px 8px", fontSize: 10, color: "#F43F5E",
            }}>⚠️ PARCIAL 13 MAYO</span>
          )}
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#EEF4FF", marginBottom: 6, fontFamily: "'DM Sans', sans-serif" }}>
          {lesson.title}
        </div>
        <div style={{ fontSize: 12, color: "#3A5068" }}>⏱ {lesson.dur}</div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 3, background: "#0C1525", padding: 4,
        borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)", marginBottom: 18,
      }}>
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              flex: 1, padding: "9px", border: "none", borderRadius: 7,
              cursor: "pointer", background: tab === t.key ? phase.color : "transparent",
              color: tab === t.key ? "#000" : "#4A7090",
              fontFamily: "'DM Sans', sans-serif", fontSize: 13,
              fontWeight: tab === t.key ? 700 : 400, transition: "all 0.2s",
            }}
          >{t.label}</button>
        ))}
      </div>

      {/* Theory */}
      {tab === "theory" && (
        <div>
          {/* Key points */}
          <div style={{
            background: "#0C1525", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 12, padding: "20px", marginBottom: 14,
          }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: phase.color, marginBottom: 14 }}>▸ PUNTOS CLAVE</div>
            {lesson.keyPoints.map((kp, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 10,
                padding: "8px 0", borderBottom: i < lesson.keyPoints.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              }}>
                <span style={{ color: phase.color, flexShrink: 0, marginTop: 2 }}>◆</span>
                <div
                  style={{ fontSize: 14, color: "#A8C0D8", lineHeight: 1.6 }}
                  dangerouslySetInnerHTML={{ __html: kp }}
                />
              </div>
            ))}
          </div>

          {/* Theory content */}
          <div style={{
            background: "#0C1525", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 12, padding: "22px",
          }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: phase.color, marginBottom: 16 }}>▸ TEORÍA</div>
            {lesson.theory.map((item, i) => (
              <TheoryBlock key={i} item={item} accent={phase.color} />
            ))}
          </div>
        </div>
      )}

      {/* Problems */}
      {tab === "problems" && (
        <div>
          <div style={{
            background: "#0C1525", border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 12, padding: "20px", marginBottom: 14,
          }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: phase.color, marginBottom: 6 }}>▸ PROBLEMAS DE PRÁCTICA</div>
            <div style={{ fontSize: 13, color: "#3A5068" }}>3 niveles: fácil → medio → difícil university level. Intenta resolver antes de ver la solución.</div>
          </div>
          {lesson.problems.map((p, i) => (
            <ProblemCard key={i} problem={p} idx={i} accent={phase.color} />
          ))}
        </div>
      )}

      {/* Videos */}
      {tab === "videos" && (
        <div style={{
          background: "#0C1525", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 12, padding: "20px",
        }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: phase.color, marginBottom: 14 }}>▸ VIDEOS RECOMENDADOS</div>
          {lesson.videos.map((v, i) => (
            <VideoCard key={i} video={v} accent={phase.color} />
          ))}
          <div style={{
            marginTop: 14, padding: "10px 14px", background: "rgba(255,255,255,0.03)",
            borderRadius: 8, fontSize: 12, color: "#3A5068",
          }}>
            💡 Los links abren una búsqueda de YouTube. Busca el canal exacto para mejores resultados.
          </div>
        </div>
      )}

      {/* Nav */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22 }}>
        <button
          onClick={onBack}
          style={{
            padding: "10px 18px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)",
            background: "#0C1525", color: "#4A7090", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13,
          }}
        >← Volver al mapa</button>
        <button
          onClick={onComplete}
          style={{
            padding: "10px 24px", borderRadius: 8,
            background: isCompleted ? "#1A3020" : phase.color,
            color: isCompleted ? "#4A8A5A" : "#000",
            cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, fontWeight: 700, letterSpacing: 1,
            border: isCompleted ? "1px solid #2A5030" : "none",
          }}
        >{isCompleted ? "✓ COMPLETADA" : "MARCAR COMPLETADA ✓"}</button>
      </div>
    </div>
  );
}

// ─── COURSE MAP ───────────────────────────────────────────────────────────────
function CourseMap({ completed, onSelectLesson }) {
  const [expanded, setExpanded] = useState(3); // Tema 3 abierto por defecto (prioridad)

  const total = PHASES.reduce((s, p) => s + p.lessons.length, 0);
  const done = completed.size;

  return (
    <div style={{ padding: "28px 18px", maxWidth: 860, margin: "0 auto" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #0C1830, #111E35)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 18, padding: "32px", marginBottom: 28,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", right: 20, top: -10,
          fontSize: 110, opacity: 0.05, transform: "rotate(-12deg)",
          pointerEvents: "none",
        }}>✈️</div>

        <div style={{ fontSize: 10, letterSpacing: 4, color: "#38BDF8", marginBottom: 8 }}>
          UTP · MECÁNICA DE AERONAVES
        </div>
        <h1 style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 28, fontWeight: 700, color: "#EEF4FF", margin: "0 0 10px",
          letterSpacing: 2, lineHeight: 1.1,
        }}>
          ESTRUCTURAS<br />
          <span style={{ color: "#38BDF8" }}>ZERO → HERO</span>
        </h1>
        <p style={{ color: "#4A7090", fontSize: 14, lineHeight: 1.7, maxWidth: 500, margin: "0 0 20px" }}>
          10 temas alineados al syllabus · Fórmulas visuales · Problemas nivel PhD ·
          Videos en 🇺🇸 🇪🇸 · <strong style={{ color: "#F43F5E" }}>⚠️ Parcial: 13 mayo → Temas 1-3</strong>
        </p>

        {/* Stats */}
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {[
            { label: "Temas", val: PHASES.length, color: "#38BDF8" },
            { label: "Lecciones", val: total, color: "#34D399" },
            { label: "Completadas", val: done, color: "#FBBF24" },
            { label: "Progreso", val: `${Math.round(done/total*100)}%`, color: "#A78BFA" },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 28, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 11, color: "#3A5068", letterSpacing: 1 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Exam alert */}
      <div style={{
        background: "rgba(244,63,94,0.08)",
        border: "1px solid rgba(244,63,94,0.3)",
        borderRadius: 12, padding: "14px 18px", marginBottom: 22,
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <span style={{ fontSize: 24 }}>🎯</span>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#F43F5E" }}>PARCIAL — 13 DE MAYO</div>
          <div style={{ fontSize: 13, color: "#7A90A8" }}>
            Prioridad inmediata: <strong style={{ color: "#EEF4FF" }}>Temas 1-3</strong> —
            Estructuras aeronáuticas, Cargas, Elasticidad y Estados de Esfuerzos.
            Empieza por el Tema 3 (Círculo de Mohr y esfuerzos principales).
          </div>
        </div>
      </div>

      {/* Phases */}
      {PHASES.map((phase, pi) => {
        const phaseDone = phase.lessons.filter(l => completed.has(l.id)).length;
        const isOpen = expanded === phase.id;

        return (
          <div
            key={phase.id}
            style={{
              background: "#0C1525",
              borderRadius: 13, overflow: "hidden",
              marginBottom: 12,
              border: `1px solid ${phase.exam ? "#F43F5E30" : "rgba(255,255,255,0.05)"}`,
              borderLeft: `3px solid ${phase.color}`,
            }}
          >
            {/* Phase header */}
            <div
              onClick={() => setExpanded(isOpen ? null : phase.id)}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "18px 20px", cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 24 }}>{phase.icon}</span>
                <div>
                  <div style={{
                    fontSize: 10, letterSpacing: 3, color: phase.color,
                    marginBottom: 2, display: "flex", alignItems: "center", gap: 8,
                  }}>
                    {phase.phase}
                    {phase.exam && (
                      <span style={{
                        background: "#F43F5E15", border: "1px solid #F43F5E30",
                        borderRadius: 4, padding: "1px 6px", fontSize: 9, color: "#F43F5E",
                      }}>PARCIAL</span>
                    )}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#EEF4FF", fontFamily: "'DM Sans', sans-serif" }}>
                    {phase.title}
                  </div>
                  <div style={{ fontSize: 12, color: "#3A5068" }}>{phase.sub}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12, color: "#3A5068",
                }}>{phaseDone}/{phase.lessons.length}</span>
                <span style={{ color: phase.color, fontSize: 13 }}>{isOpen ? "▲" : "▼"}</span>
              </div>
            </div>

            {/* Lessons */}
            {isOpen && (
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", padding: "8px 14px 14px" }}>
                {phase.lessons.map((lesson, li) => {
                  const isDone = completed.has(lesson.id);
                  return (
                    <div
                      key={li}
                      onClick={() => onSelectLesson(pi, li)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "11px 14px", margin: "4px 0",
                        background: isDone ? `${phase.color}0D` : "rgba(255,255,255,0.02)",
                        border: `1px solid ${isDone ? phase.color + "30" : "rgba(255,255,255,0.05)"}`,
                        borderRadius: 9, cursor: "pointer", transition: "all 0.15s",
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = `${phase.color}15`}
                      onMouseLeave={e => e.currentTarget.style.background = isDone ? `${phase.color}0D` : "rgba(255,255,255,0.02)"}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                          width: 24, height: 24, borderRadius: "50%",
                          background: isDone ? phase.color : "transparent",
                          border: `2px solid ${isDone ? phase.color : "#1A3050"}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, fontWeight: 700,
                          color: isDone ? "#000" : "#1A3050",
                          fontFamily: "'JetBrains Mono', monospace",
                          flexShrink: 0,
                        }}>
                          {isDone ? "✓" : lesson.id}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, color: "#C0D8EC", display: "flex", alignItems: "center", gap: 6 }}>
                            {lesson.title}
                            {lesson.priority && (
                              <span style={{ fontSize: 10, color: "#F43F5E" }}>⚠️</span>
                            )}
                          </div>
                          <div style={{ fontSize: 11, color: "#2A4060" }}>⏱ {lesson.dur}</div>
                        </div>
                      </div>
                      <span style={{ color: phase.color, fontSize: 14 }}>→</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {/* Project reminder */}
      <div style={{
        marginTop: 24, padding: "18px 20px",
        background: "rgba(56,189,248,0.06)",
        border: "1px solid rgba(56,189,248,0.18)",
        borderRadius: 12, fontSize: 13, color: "#5A8EB0", lineHeight: 1.65,
      }}>
        🎯 <strong style={{ color: "#EEF4FF" }}>Proyecto Final:</strong> Opción B — Ala con empenaje completo.
        Entrega: 7 julio · Presentación: 8-9 julio.
        Domina los Temas 3–8 → tendrás todas las herramientas para analizar la semiala de tu aeronave.
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function StructuralCourse() {
  const [view, setView] = useState("map");
  const [phaseIdx, setPhaseIdx] = useState(null);
  const [lessonIdx, setLessonIdx] = useState(null);
  const [completed, setCompleted] = useState(new Set());

  const total = PHASES.reduce((s, p) => s + p.lessons.length, 0);
  const pct = Math.round(completed.size / total * 100);

  const currentPhase = phaseIdx !== null ? PHASES[phaseIdx] : null;
  const currentLesson = currentPhase && lessonIdx !== null ? currentPhase.lessons[lessonIdx] : null;

  const handleSelectLesson = (pi, li) => {
    setPhaseIdx(pi);
    setLessonIdx(li);
    setView("lesson");
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setView("map");
    window.scrollTo(0, 0);
  };

  const handleComplete = () => {
    if (currentLesson) {
      setCompleted(prev => new Set([...prev, currentLesson.id]));
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#07090F",
      color: "#C8D8E8",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0A1220, #0E1830)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "13px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {view === "lesson" && (
            <button
              onClick={handleBack}
              style={{
                background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.25)",
                borderRadius: 7, padding: "6px 12px", color: "#38BDF8",
                cursor: "pointer", fontSize: 12, fontFamily: "'DM Sans', sans-serif",
              }}
            >← Mapa</button>
          )}
          <div>
            <div style={{ fontSize: 10, letterSpacing: 3, color: "#38BDF8", opacity: 0.8 }}>
              MECÁNICA DE ESTRUCTURAS · UTP
            </div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 18, color: "#EEF4FF", letterSpacing: 2,
            }}>ZERO → HERO</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, color: "#2A4060", marginBottom: 4, letterSpacing: 2 }}>PROGRESO</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 100, height: 5, background: "#0F2030", borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                width: `${pct}%`, height: "100%",
                background: "linear-gradient(90deg, #38BDF8, #34D399)",
                borderRadius: 3, transition: "width 0.5s",
              }} />
            </div>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12, color: "#38BDF8", fontWeight: 700,
            }}>{completed.size}/{total}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      {view === "map" && (
        <CourseMap completed={completed} onSelectLesson={handleSelectLesson} />
      )}
      {view === "lesson" && currentPhase && currentLesson && (
        <LessonView
          phase={currentPhase}
          lesson={currentLesson}
          onBack={handleBack}
          onComplete={handleComplete}
          isCompleted={completed.has(currentLesson.id)}
        />
      )}
    </div>
  );
}
