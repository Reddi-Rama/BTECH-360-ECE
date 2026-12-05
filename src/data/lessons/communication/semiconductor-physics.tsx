
export function SemiconductorPhysicsLesson() {
  return (
    <div className="lesson-content">
      <section className="lesson-section">
        <h2>1. Introduction to Semiconductor Physics</h2>
        <p>
          Semiconductor physics deals with materials whose electrical conductivity
          lies between that of conductors and insulators. Their conductivity can be
          controlled by temperature, light, electric fields and the addition of
          small amounts of impurities. This controllable behaviour makes
          semiconductors essential in diodes, transistors, integrated circuits,
          sensors and modern electronic systems.
        </p>
        <p>
          Silicon (Si) and germanium (Ge) are common elemental semiconductors.
          Gallium arsenide (GaAs) is an important compound semiconductor used in
          high-frequency and optoelectronic applications.
        </p>
        <div className="example-box">
          <strong>Example:</strong> Silicon is widely used in electronic devices
          because it has suitable electrical properties, good thermal stability
          and forms a useful silicon dioxide layer for device fabrication.
        </div>
      </section>

      <section className="lesson-section">
        <h2>2. Atomic Structure and Covalent Bonding</h2>
        <p>
          A semiconductor atom has four electrons in its outermost shell.
          These are called valence electrons. In a pure silicon crystal, each
          atom shares its four valence electrons with four neighbouring atoms.
          This sharing forms four covalent bonds.
        </p>
        <p>
          At very low temperatures, most valence electrons remain involved in
          covalent bonds. When sufficient thermal energy is supplied, some
          electrons gain enough energy to break free from their bonds and become
          mobile conduction electrons. The vacancies left behind are called holes.
        </p>
        <figure className="technical-figure">
          <div className="technical-figure-heading">Covalent bonding in a silicon crystal</div>
          <svg viewBox="0 0 620 300" role="img" aria-label="Simplified silicon crystal showing neighbouring atoms and shared covalent bonds">
            <g stroke="#64748b" strokeWidth="3">
              <path d="M310 145 L180 65 M310 145 L440 65 M310 145 L180 225 M310 145 L440 225" />
              <path d="M180 65 L80 145 M440 65 L540 145 M180 225 L80 145 M440 225 L540 145" />
            </g>
            {[[310,145],[180,65],[440,65],[180,225],[440,225],[80,145],[540,145]].map(([x,y],i)=>(
              <g key={i}>
                <circle cx={x} cy={y} r="25" fill="#dbeafe" stroke="#3157c8" strokeWidth="2"/>
                <text x={x} y={y+5} fontSize="14" textAnchor="middle" fill="#1e40af" fontWeight="700">Si</text>
              </g>
            ))}
            <g fill="#d97706" stroke="#fff" strokeWidth="1">
              <circle cx="245" cy="105" r="6"/><circle cx="375" cy="105" r="6"/>
              <circle cx="245" cy="185" r="6"/><circle cx="375" cy="185" r="6"/>
              <circle cx="130" cy="105" r="6"/><circle cx="490" cy="105" r="6"/>
              <circle cx="130" cy="185" r="6"/><circle cx="490" cy="185" r="6"/>
            </g>
            <text x="310" y="285" fontSize="13" textAnchor="middle" fill="#475569">Each silicon atom shares electrons with four neighbouring atoms</text>
          </svg>
          <figcaption>
            Simplified two-dimensional representation of covalent bonding. Each
            silicon atom forms four covalent bonds in the crystal lattice.
          </figcaption>
        </figure>
      </section>

      <section className="lesson-section">
        <h2>3. Energy Band Theory</h2>
        <p>
          In an isolated atom, electrons occupy discrete energy levels. When many
          atoms form a solid crystal, the interaction between their electrons
          causes these energy levels to split into closely spaced levels,
          forming energy bands.
        </p>
        <p>The important energy bands in a semiconductor are:</p>
        <ul>
          <li><strong>Valence band:</strong> The energy band containing valence electrons involved in bonding.</li>
          <li><strong>Conduction band:</strong> The higher energy band in which electrons can move through the crystal and contribute to current.</li>
          <li><strong>Forbidden energy gap:</strong> The energy region between the valence band and conduction band in which no allowed electron energy states exist in the ideal band model.</li>
        </ul>
        <figure className="technical-figure">
          <div className="technical-figure-heading">Energy band diagrams of different materials</div>
          <svg viewBox="0 0 660 330" role="img" aria-label="Comparison of energy bands in conductors, semiconductors and insulators">
            {[80,290,500].map((x,i)=>(
              <g key={i}>
                <rect x={x} y="45" width="105" height="70" rx="5" fill="#bfdbfe" stroke="#3157c8"/>
                <rect x={x} y="215" width="105" height="70" rx="5" fill="#bbf7d0" stroke="#15803d"/>
                <text x={x+52} y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">{["Conductor","Semiconductor","Insulator"][i]}</text>
                <text x={x+52} y="83" textAnchor="middle" fontSize="12" fill="#1e40af">Conduction</text>
                <text x={x+52} y="98" textAnchor="middle" fontSize="12" fill="#1e40af">band</text>
                <text x={x+52} y="253" textAnchor="middle" fontSize="12" fill="#166534">Valence</text>
                <text x={x+52} y="268" textAnchor="middle" fontSize="12" fill="#166534">band</text>
              </g>
            ))}
            <path d="M185 115 L185 215 M395 115 L395 215 M605 115 L605 215" stroke="#64748b" strokeDasharray="5 4" strokeWidth="2"/>
            <path d="M175 115 L195 115 M175 215 L195 215" stroke="#64748b" strokeWidth="2"/>
            <path d="M385 115 L405 115 M385 215 L405 215" stroke="#64748b" strokeWidth="2"/>
            <path d="M595 115 L615 115 M595 215 L615 215" stroke="#64748b" strokeWidth="2"/>
            <rect x="80" y="112" width="105" height="106" fill="#fef3c7" opacity=".8"/>
            <text x="132" y="169" textAnchor="middle" fontSize="11" fill="#92400e">Overlap</text>
            <text x="395" y="169" textAnchor="middle" fontSize="12" fill="#475569">Small gap</text>
            <text x="605" y="169" textAnchor="middle" fontSize="12" fill="#475569">Large gap</text>
            <text x="330" y="315" textAnchor="middle" fontSize="12" fill="#64748b">Conceptual comparison — not to scale</text>
          </svg>
          <figcaption>
            Conductors have overlapping or partially filled bands, semiconductors
            have a relatively small band gap, and insulators have a large band gap.
          </figcaption>
        </figure>
        <h3>3.1 Energy Gap</h3>
        <p>
          The energy gap is the difference between the bottom of the conduction
          band and the top of the valence band. It is represented by Eg.
        </p>
        <div className="formula-box">
          <span>Energy gap</span>
          <div className="formula-math">{"\\(E_g = E_C - E_V\\)"}</div>
          <p>Where EC is the conduction-band edge and EV is the valence-band edge.</p>
        </div>
        <p>
          At approximately room temperature, silicon has a band gap of about
          1.12 eV and germanium about 0.66 eV. These values help explain their
          different electrical behaviour.
        </p>
        <h3>3.2 Comparison of Materials</h3>
        <div className="responsive-table">
          <table>
            <thead><tr><th>Property</th><th>Conductor</th><th>Semiconductor</th><th>Insulator</th></tr></thead>
            <tbody>
              <tr><td>Conductivity</td><td>Very high</td><td>Moderate and controllable</td><td>Very low</td></tr>
              <tr><td>Energy gap</td><td>Zero or overlapping bands</td><td>Small</td><td>Large</td></tr>
              <tr><td>Temperature effect</td><td>Usually resistance increases</td><td>Conductivity generally increases</td><td>Conductivity remains very low under ordinary conditions</td></tr>
              <tr><td>Examples</td><td>Copper, aluminium</td><td>Silicon, germanium</td><td>Glass, rubber</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson-section">
        <h2>4. Intrinsic Semiconductors</h2>
        <p>
          An intrinsic semiconductor is a chemically pure semiconductor without
          intentionally added impurity atoms. Its electrical behaviour is
          determined by the semiconductor material itself.
        </p>
        <p>
          When thermal energy breaks a covalent bond, one free electron and one
          hole are produced. Therefore, in an intrinsic semiconductor, the
          electron concentration and hole concentration are equal.
        </p>
        <div className="formula-box">
          <span>Intrinsic carrier concentration relationship</span>
          <div className="formula-math">{"\\(n = p = n_i\\)"}</div>
          <p>n = electron concentration, p = hole concentration, ni = intrinsic carrier concentration.</p>
        </div>
        <h3>4.1 Generation and Recombination</h3>
        <ul>
          <li><strong>Generation:</strong> A process in which energy creates an electron-hole pair.</li>
          <li><strong>Recombination:</strong> A process in which a free electron loses energy and fills a hole.</li>
        </ul>
        <p>
          At thermal equilibrium, the average generation rate and recombination
          rate are equal. The carrier concentrations remain constant even though
          individual generation and recombination events continue.
        </p>
        <figure className="technical-figure">
          <div className="technical-figure-heading">Electron-hole pair generation</div>
          <svg viewBox="0 0 620 235" role="img" aria-label="Thermal energy creates a free electron and a hole in a semiconductor">
            <rect x="28" y="30" width="250" height="160" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
            <rect x="342" y="30" width="250" height="160" rx="10" fill="#f1f5f9" stroke="#cbd5e1"/>
            <text x="153" y="53" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">Before generation</text>
            <text x="467" y="53" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">After generation</text>
            {[0,1,2,3].map(i=><g key={i}>
              <circle cx={75+i*52} cy="110" r="17" fill="#dbeafe" stroke="#3157c8"/>
              <circle cx={389+i*52} cy="110" r="17" fill="#dbeafe" stroke="#3157c8"/>
              <text x={75+i*52} y="115" textAnchor="middle" fontSize="12" fill="#1e40af">Si</text>
              <text x={389+i*52} y="115" textAnchor="middle" fontSize="12" fill="#1e40af">Si</text>
            </g>)}
            <path d="M153 93 L153 127 M467 93 L467 127" stroke="#64748b" strokeWidth="2"/>
            <circle cx="467" cy="77" r="8" fill="#2563eb"/>
            <text x="467" y="80" textAnchor="middle" fontSize="9" fill="#fff">−</text>
            <circle cx="467" cy="146" r="9" fill="#fff" stroke="#dc2626" strokeWidth="2"/>
            <text x="467" y="150" textAnchor="middle" fontSize="12" fill="#dc2626">+</text>
            <path d="M295 110 L325 110 M316 101 L325 110 L316 119" fill="none" stroke="#d97706" strokeWidth="2.5"/>
            <text x="310" y="87" textAnchor="middle" fontSize="11" fill="#92400e">Energy</text>
            <text x="310" y="220" textAnchor="middle" fontSize="12" fill="#64748b">One electron and one hole are created as a pair</text>
          </svg>
          <figcaption>
            Conceptual illustration of electron-hole pair generation due to
            supplied energy.
          </figcaption>
        </figure>
      </section>

      <section className="lesson-section">
        <h2>5. Extrinsic Semiconductors</h2>
        <p>
          An extrinsic semiconductor is formed by adding a controlled amount of
          impurity atoms to a pure semiconductor. This process is called doping.
          Doping increases conductivity and allows the electrical properties of
          the material to be controlled.
        </p>
        <p>There are two main types of extrinsic semiconductors:</p>
        <h3>5.1 N-Type Semiconductor</h3>
        <p>
          An N-type semiconductor is formed by doping silicon or germanium with
          a pentavalent impurity. A pentavalent atom has five valence electrons.
          Examples include phosphorus, arsenic and antimony.
        </p>
        <p>
          Four electrons form covalent bonds with neighbouring semiconductor
          atoms. The fifth electron is weakly bound and can become a free
          conduction electron. Electrons are the majority carriers, while holes
          are the minority carriers.
        </p>
        <h3>5.2 P-Type Semiconductor</h3>
        <p>
          A P-type semiconductor is formed by doping with a trivalent impurity.
          A trivalent atom has three valence electrons. Examples include boron,
          aluminium and gallium.
        </p>
        <p>
          The impurity atom forms three covalent bonds, leaving one bond
          incomplete. This creates a hole that can participate in conduction.
          Holes are the majority carriers, while electrons are the minority
          carriers.
        </p>
        <figure className="technical-figure">
          <div className="technical-figure-heading">N-type and P-type semiconductor comparison</div>
          <svg viewBox="0 0 640 280" role="img" aria-label="Comparison of donor and acceptor doping">
            <rect x="18" y="20" width="292" height="220" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
            <rect x="330" y="20" width="292" height="220" rx="10" fill="#fef2f2" stroke="#fca5a5"/>
            <text x="164" y="48" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e40af">N-Type</text>
            <text x="476" y="48" textAnchor="middle" fontSize="16" fontWeight="700" fill="#b91c1c">P-Type</text>
            <circle cx="164" cy="126" r="48" fill="#dbeafe" stroke="#2563eb" strokeWidth="2"/>
            <circle cx="476" cy="126" r="48" fill="#fee2e2" stroke="#dc2626" strokeWidth="2"/>
            <text x="164" y="132" textAnchor="middle" fontSize="21" fontWeight="700" fill="#1e40af">P</text>
            <text x="476" y="132" textAnchor="middle" fontSize="21" fontWeight="700" fill="#b91c1c">B</text>
            <circle cx="164" cy="70" r="9" fill="#2563eb"/><circle cx="164" cy="182" r="9" fill="#2563eb"/>
            <circle cx="108" cy="126" r="9" fill="#2563eb"/><circle cx="220" cy="126" r="9" fill="#2563eb"/>
            <circle cx="476" cy="70" r="9" fill="#dc2626"/><circle cx="476" cy="182" r="9" fill="#dc2626"/>
            <circle cx="420" cy="126" r="9" fill="#dc2626"/>
            <circle cx="532" cy="126" r="9" fill="#fff" stroke="#dc2626" strokeWidth="2"/>
            <text x="164" y="218" textAnchor="middle" fontSize="12" fill="#1e40af">Donor impurity</text>
            <text x="476" y="218" textAnchor="middle" fontSize="12" fill="#b91c1c">Acceptor impurity</text>
            <text x="320" y="265" textAnchor="middle" fontSize="12" fill="#64748b">Simplified impurity representation</text>
          </svg>
          <figcaption>
            N-type doping introduces donor atoms; P-type doping introduces
            acceptor atoms. The illustration is conceptual and does not show
            every lattice bond.
          </figcaption>
        </figure>
        <div className="responsive-table">
          <table>
            <thead><tr><th>Property</th><th>N-Type</th><th>P-Type</th></tr></thead>
            <tbody>
              <tr><td>Impurity</td><td>Pentavalent</td><td>Trivalent</td></tr>
              <tr><td>Examples</td><td>Phosphorus, arsenic</td><td>Boron, aluminium</td></tr>
              <tr><td>Impurity role</td><td>Donor</td><td>Acceptor</td></tr>
              <tr><td>Majority carriers</td><td>Electrons</td><td>Holes</td></tr>
              <tr><td>Minority carriers</td><td>Holes</td><td>Electrons</td></tr>
              <tr><td>Fermi level</td><td>Closer to conduction band</td><td>Closer to valence band</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson-section">
        <h2>6. Charge Carriers in Semiconductors</h2>
        <p>
          Electric current in semiconductors is carried by two types of charge
          carriers: electrons and holes.
        </p>
        <ul>
          <li><strong>Electrons:</strong> Negatively charged particles that move through available conduction-band states.</li>
          <li><strong>Holes:</strong> Effective positive charge carriers representing missing electrons in the valence band.</li>
        </ul>
        <p>
          When an electric field is applied, electrons drift opposite to the
          direction of the electric field. Holes drift in the direction of the
          electric field. Conventional current is defined in the direction of
          positive charge flow.
        </p>
        <h3>6.1 Drift Current</h3>
        <p>
          Drift current occurs when charge carriers move under the influence
          of an applied electric field. The drift velocity is proportional to
          the electric field for ordinary low-field conditions.
        </p>
        <div className="formula-box">
          <span>Drift velocity</span>
          <div className="formula-math">{"\\(v_d = \\mu E\\)"}</div>
          <p>μ = carrier mobility and E = applied electric field magnitude.</p>
        </div>
        <h3>6.2 Diffusion Current</h3>
        <p>
          Diffusion current occurs when carriers move from a region of higher
          concentration to a region of lower concentration. This movement is
          caused by a concentration gradient, even without an externally
          applied electric field.
        </p>
        <h3>6.3 Conductivity</h3>
        <p>
          The conductivity of a semiconductor depends on the number of electrons
          and holes available for conduction and their mobilities.
        </p>
        <div className="formula-box">
          <span>Semiconductor conductivity</span>
          <div className="formula-math">{"\\(\\sigma = q(n\\mu_n + p\\mu_p)\\)"}</div>
          <p>
            q = magnitude of electronic charge, n = electron concentration,
            p = hole concentration, μn = electron mobility and μp = hole mobility.
          </p>
        </div>
        <p>
          Resistivity is the reciprocal of conductivity:
        </p>
        <div className="formula-box">
          <div className="formula-math">{"\\(\\rho = \\frac{1}{\\sigma}\\)"}</div>
        </div>
      </section>

      <section className="lesson-section">
        <h2>7. Mass Action Law</h2>
        <p>
          Under thermal equilibrium, the product of electron concentration and
          hole concentration in a semiconductor is constant for a given
          temperature. This relationship is known as the mass action law.
        </p>
        <div className="formula-box">
          <span>Mass action law</span>
          <div className="formula-math">{"\\(np = n_i^2\\)"}</div>
          <p>n = electron concentration, p = hole concentration and ni = intrinsic carrier concentration.</p>
        </div>
        <p>
          In an intrinsic semiconductor, n and p are both equal to ni. In an
          N-type semiconductor, electron concentration increases and hole
          concentration decreases accordingly. In a P-type semiconductor, the
          reverse occurs.
        </p>
        <div className="example-box">
          <strong>Worked example:</strong>
          <p>
            Given an intrinsic carrier concentration of 1 × 10¹⁰ cm⁻³ and an
            electron concentration of 1 × 10¹⁶ cm⁻³ in a doped semiconductor,
            determine the hole concentration at thermal equilibrium.
          </p>
          <p><strong>Formula:</strong> np = ni²</p>
          <p><strong>Substitution:</strong> p = (ni²) / n</p>
          <p><strong>Calculation:</strong> p = (1 × 10¹⁰)² / (1 × 10¹⁶)</p>
          <p><strong>Answer:</strong> p = 1 × 10⁴ cm⁻³</p>
        </div>
      </section>

      <section className="lesson-section">
        <h2>8. Fermi Level</h2>
        <p>
          The Fermi level is an energy reference used to describe the probability
          that an available energy state is occupied by an electron. At thermal
          equilibrium, the Fermi-Dirac occupation probability at the Fermi level
          is one-half.
        </p>
        <p>
          In an intrinsic semiconductor, the Fermi level lies approximately
          near the middle of the band gap. Donor doping shifts it closer to the
          conduction band, while acceptor doping shifts it closer to the
          valence band.
        </p>
        <figure className="technical-figure">
          <div className="technical-figure-heading">Fermi-level position in intrinsic, N-type and P-type materials</div>
          <svg viewBox="0 0 640 300" role="img" aria-label="Fermi level positions in intrinsic, n-type and p-type semiconductors">
            {["Intrinsic","N-Type","P-Type"].map((name,i)=>{
              const x=35+i*210;
              const fy=[150,88,212][i];
              return <g key={name}>
                <text x={x+80} y="25" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">{name}</text>
                <rect x={x} y="50" width="160" height="28" rx="4" fill="#bfdbfe" stroke="#3157c8"/>
                <rect x={x} y="222" width="160" height="28" rx="4" fill="#bbf7d0" stroke="#15803d"/>
                <text x={x+80} y="69" textAnchor="middle" fontSize="11" fill="#1e40af">Conduction band</text>
                <text x={x+80} y="241" textAnchor="middle" fontSize="11" fill="#166534">Valence band</text>
                <path d={`M${x} ${fy} L${x+160} ${fy}`} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="6 4"/>
                <text x={x+80} y={fy-8} textAnchor="middle" fontSize="11" fill="#b91c1c">EF</text>
              </g>;
            })}
            <text x="320" y="282" textAnchor="middle" fontSize="12" fill="#64748b">Conceptual energy-level diagram — not to scale</text>
          </svg>
          <figcaption>
            The Fermi level shifts according to the type and concentration of
            doping. The diagram is illustrative.
          </figcaption>
        </figure>
      </section>

      <section className="lesson-section">
        <h2>9. Temperature Effect on Semiconductor Conductivity</h2>
        <p>
          As temperature increases, more electrons gain sufficient thermal
          energy to move from the valence band to the conduction band. This
          increases the number of electron-hole pairs and generally increases
          semiconductor conductivity.
        </p>
        <p>
          This behaviour differs from the usual behaviour of metallic
          conductors, whose resistance generally increases with temperature
          because lattice vibrations scatter conducting electrons more strongly.
        </p>
        <p>
          In a doped semiconductor, different temperature ranges can be
          identified: freeze-out, extrinsic and intrinsic regions. At low
          temperatures, dopant atoms may not be fully ionized. At moderate
          temperatures, dopant carriers dominate. At sufficiently high
          temperatures, thermally generated intrinsic carriers become important.
        </p>
      </section>

      <section className="lesson-section">
        <h2>10. Applications of Semiconductor Materials</h2>
        <ul>
          <li><strong>Diodes:</strong> Used for rectification, switching and signal detection.</li>
          <li><strong>Transistors:</strong> Used for signal amplification and electronic switching.</li>
          <li><strong>Integrated circuits:</strong> Semiconductor devices are fabricated together to build complex electronic systems.</li>
          <li><strong>Optoelectronic devices:</strong> LEDs, photodiodes and solar cells convert between electrical and optical energy.</li>
          <li><strong>Sensors:</strong> Semiconductor properties are used to detect light, temperature, pressure and other physical quantities.</li>
          <li><strong>Power electronics:</strong> Semiconductor devices control and convert electrical power.</li>
        </ul>
      </section>

      <section className="lesson-section">
        <h2>11. Important Formulae — Quick Reference</h2>
        <div className="responsive-table">
          <table>
            <thead><tr><th>Concept</th><th>Formula</th></tr></thead>
            <tbody>
              <tr><td>Energy gap</td><td>Eg = EC − EV</td></tr>
              <tr><td>Intrinsic carrier concentration</td><td>n = p = ni</td></tr>
              <tr><td>Mass action law</td><td>np = ni²</td></tr>
              <tr><td>Drift velocity</td><td>vd = μE</td></tr>
              <tr><td>Conductivity</td><td>σ = q(nμn + pμp)</td></tr>
              <tr><td>Resistivity</td><td>ρ = 1/σ</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson-section">
        <h2>12. Important Examination Questions</h2>
        <h3>Short-answer questions</h3>
        <ol>
          <li>Define a semiconductor and give two examples.</li>
          <li>What are valence band, conduction band and forbidden energy gap?</li>
          <li>Define intrinsic and extrinsic semiconductors.</li>
          <li>What is doping? Name two pentavalent and two trivalent impurities.</li>
          <li>Differentiate majority and minority carriers.</li>
          <li>Define drift current and diffusion current.</li>
          <li>State the mass action law.</li>
          <li>What is the Fermi level?</li>
        </ol>
        <h3>Long-answer questions</h3>
        <ol>
          <li>Explain energy band theory and compare conductors, semiconductors and insulators with diagrams.</li>
          <li>Explain the formation and operation of intrinsic semiconductors.</li>
          <li>Explain N-type and P-type semiconductors with suitable diagrams and comparison.</li>
          <li>Discuss drift and diffusion currents in semiconductor materials.</li>
          <li>Derive the semiconductor conductivity relationship and explain its parameters.</li>
          <li>Explain the mass action law and the position of the Fermi level in intrinsic and extrinsic semiconductors.</li>
        </ol>
      </section>

      <section className="lesson-section">
        <h2>13. Quick Revision</h2>
        <ul className="objective-list">
          <li><strong>Semiconductor:</strong> A material with controllable electrical conductivity.</li>
          <li><strong>Energy gap:</strong> Energy difference between the conduction-band edge and valence-band edge.</li>
          <li><strong>Intrinsic material:</strong> Pure semiconductor with equal electron and hole concentrations.</li>
          <li><strong>Extrinsic material:</strong> Semiconductor whose properties are modified by doping.</li>
          <li><strong>N-type:</strong> Pentavalent doping; electrons are majority carriers.</li>
          <li><strong>P-type:</strong> Trivalent doping; holes are majority carriers.</li>
          <li><strong>Generation:</strong> Creation of electron-hole pairs.</li>
          <li><strong>Recombination:</strong> An electron fills a hole.</li>
          <li><strong>Drift:</strong> Carrier motion due to an electric field.</li>
          <li><strong>Diffusion:</strong> Carrier motion due to a concentration gradient.</li>
          <li><strong>Mass action law:</strong> np = ni² at thermal equilibrium.</li>
        </ul>
      </section>
    </div>
  );
}


