export const electromagneticWavePropagationLesson = {
  id: "csn-3-1",
  title: "Electromagnetic Wave Propagation",
  duration: "50–60 minutes",

  introduction:
    "Electromagnetic wave propagation is the process by which electromagnetic energy travels from a transmitting antenna to a receiving antenna through space or another medium. Understanding propagation is essential for designing radio communication systems, mobile networks, satellite links, radar systems and wireless networks.",

  objectives: [
    "Understand electromagnetic waves and their properties.",
    "Explain the relationship between frequency, wavelength and velocity.",
    "Describe the electromagnetic spectrum and radio-frequency bands.",
    "Understand different electromagnetic wave propagation mechanisms.",
    "Explain ground-wave, sky-wave and space-wave propagation.",
    "Understand reflection, refraction, diffraction and scattering.",
    "Explain attenuation, absorption, polarization and fading.",
    "Identify the applications of different propagation modes."
  ],

  sections: [
    {
      id: "fundamentals",
      title: "1. Fundamentals of Electromagnetic Waves",
      paragraphs: [
        "An electromagnetic wave consists of time-varying electric and magnetic fields that propagate through space. The electric field and magnetic field are mutually perpendicular and are also perpendicular to the direction of propagation in a uniform plane electromagnetic wave.",
        "Electromagnetic waves are produced by accelerating electric charges. In wireless communication, a transmitting antenna converts electrical signals into electromagnetic energy that travels through the surrounding environment.",
        "At the receiving end, an antenna captures part of the electromagnetic energy and converts it into an electrical signal."
      ],
      points: [
        "Electric field: represented by E.",
        "Magnetic field: represented by H or B, depending on the field quantity.",
        "Direction of propagation: perpendicular to both electric and magnetic fields in a uniform plane wave.",
        "Electromagnetic waves can propagate through vacuum.",
        "The speed of electromagnetic waves in vacuum is approximately 3 × 10⁸ m/s."
      ]
    },
    {
      id: "characteristics",
      title: "2. Characteristics of Electromagnetic Waves",
      paragraphs: [
        "Electromagnetic waves are described using several physical quantities. These quantities determine how the wave travels and how it interacts with objects and materials.",
        "Frequency represents the number of complete oscillations per second. Wavelength is the distance between two successive points having the same phase. Wave velocity represents the distance travelled by the wave per unit time."
      ],
      table: {
        headers: ["Parameter", "Symbol", "Meaning", "Unit"],
        rows: [
          ["Frequency", "f", "Number of cycles per second.", "Hertz (Hz)"],
          ["Wavelength", "λ", "Distance between successive points of equal phase.", "Metre (m)"],
          ["Velocity", "v", "Speed at which the wave propagates.", "m/s"],
          ["Amplitude", "A", "Maximum magnitude of the field quantity.", "Depends on field"],
          ["Period", "T", "Time required for one complete cycle.", "Second (s)"],
          ["Phase", "φ", "Position within the wave cycle.", "Degree or radian"]
        ]
      },
      formulas: [
        {
          name: "Wave velocity relationship",
          expression: "v=f\\lambda",
          explanation: "Velocity equals frequency multiplied by wavelength."
        },
        {
          name: "Period and frequency",
          expression: "T=\\frac{1}{f}",
          explanation: "The period is the reciprocal of frequency."
        },
        {
          name: "Free-space wavelength",
          expression: "\\lambda=\\frac{c}{f}",
          explanation: "In vacuum, c is approximately 3 × 10⁸ m/s."
        }
      ]
    },
    {
      id: "spectrum",
      title: "3. Electromagnetic Spectrum and Radio Frequencies",
      paragraphs: [
        "The electromagnetic spectrum contains electromagnetic waves over a wide range of frequencies and wavelengths. Radio communication uses selected portions of this spectrum.",
        "Different frequency bands have different propagation characteristics. Lower frequencies can provide longer-range propagation under suitable conditions, while higher frequencies can support wider bandwidths but may experience greater blockage and propagation loss."
      ],
      table: {
        headers: ["Band", "Frequency range", "Common applications"],
        rows: [
          ["VLF", "3–30 kHz", "Specialised long-range communication and navigation."],
          ["LF", "30–300 kHz", "Navigation and long-wave broadcasting."],
          ["MF", "300 kHz–3 MHz", "AM broadcasting."],
          ["HF", "3–30 MHz", "Shortwave and long-distance radio communication."],
          ["VHF", "30–300 MHz", "FM broadcasting, television and aviation communication."],
          ["UHF", "300 MHz–3 GHz", "Mobile communication, television and wireless systems."],
          ["SHF", "3–30 GHz", "Radar, satellite and microwave communication."],
          ["EHF", "30–300 GHz", "Millimetre-wave communication and specialised radar."]
        ]
      }
    },
    {
      id: "propagation-modes",
      title: "4. Types of Electromagnetic Wave Propagation",
      paragraphs: [
        "Radio waves can reach a receiver through different propagation paths. The propagation mode depends on frequency, transmitting and receiving antenna heights, atmospheric conditions, terrain and the surrounding environment.",
        "Three traditional propagation modes are ground-wave propagation, sky-wave propagation and space-wave propagation."
      ],
      points: [
        "Ground-wave propagation: waves travel along or near the surface of the Earth.",
        "Sky-wave propagation: waves are refracted by ionospheric regions and may return toward Earth.",
        "Space-wave propagation: waves travel through the atmosphere mainly along direct and ground-reflected paths."
      ]
    },
    {
      id: "ground-wave",
      title: "5. Ground-Wave Propagation",
      paragraphs: [
        "Ground-wave propagation occurs when radio waves travel along the surface of the Earth. The wave follows the curvature of the Earth to some extent, and its electric field induces currents in the conducting ground.",
        "The strength of ground waves depends on frequency and ground conductivity. Lower frequencies generally experience less attenuation over suitable conducting surfaces than higher frequencies.",
        "Ground-wave propagation is commonly associated with low-frequency and medium-frequency radio systems."
      ],
      points: [
        "Follows the Earth's surface.",
        "Can reach beyond the visual horizon under suitable conditions.",
        "Depends strongly on ground conductivity.",
        "Experiences attenuation as energy is absorbed by the ground.",
        "Used in selected long-wave and medium-wave broadcasting systems."
      ]
    },
    {
      id: "sky-wave",
      title: "6. Sky-Wave Propagation",
      paragraphs: [
        "Sky-wave propagation uses the ionosphere, a region of the upper atmosphere containing charged particles, to return suitable radio waves toward the Earth's surface.",
        "The ionosphere contains different regions with varying electron densities. These regions influence the refraction and absorption of radio waves.",
        "Under suitable frequency and atmospheric conditions, a transmitted wave can travel beyond the direct line-of-sight distance and reach distant locations."
      ],
      points: [
        "Uses ionospheric refraction to return radio energy toward Earth.",
        "Commonly associated with the HF frequency band.",
        "Can support long-distance communication.",
        "Propagation conditions vary with time, solar activity and frequency.",
        "May involve multiple hops between Earth and ionospheric regions."
      ]
    },
    {
      id: "space-wave",
      title: "7. Space-Wave Propagation",
      paragraphs: [
        "Space-wave propagation occurs mainly through direct and ground-reflected paths between transmitting and receiving antennas.",
        "It is commonly used at VHF, UHF and microwave frequencies. The propagation is generally limited by the radio horizon and the heights of the transmitting and receiving antennas.",
        "Space-wave communication is important in television broadcasting, mobile communication, radar and microwave links."
      ],
      points: [
        "Includes direct and ground-reflected waves.",
        "Usually requires a suitable line-of-sight or near-line-of-sight path.",
        "Affected by terrain, buildings and obstacles.",
        "Used in mobile, television, radar and microwave systems.",
        "Antenna height influences the radio horizon."
      ]
    },
    {
      id: "comparison",
      title: "8. Comparison of Propagation Modes",
      table: {
        headers: ["Feature", "Ground wave", "Sky wave", "Space wave"],
        rows: [
          ["Main path", "Along Earth's surface.", "Through ionospheric refraction.", "Direct and ground-reflected paths."],
          ["Common frequency association", "LF and MF.", "HF.", "VHF, UHF and microwave."],
          ["Range", "Can extend beyond the visual horizon under suitable conditions.", "Can support long-distance communication.", "Generally limited by radio horizon and obstacles."],
          ["Major influencing factor", "Ground conductivity.", "Ionospheric conditions.", "Antenna height and obstructions."],
          ["Applications", "Long-wave and medium-wave radio.", "Shortwave radio.", "TV, mobile, radar and microwave links."]
        ]
      }
    },
    {
      id: "reflection",
      title: "9. Reflection of Electromagnetic Waves",
      paragraphs: [
        "Reflection occurs when an electromagnetic wave encounters a boundary or surface and a portion of its energy returns into the original medium.",
        "The amount of reflection depends on the electrical properties of the materials, the angle of incidence, frequency and polarisation.",
        "Reflection from buildings, walls and other surfaces can create multiple propagation paths in wireless communication systems."
      ],
      points: [
        "Incident wave: the wave arriving at a surface.",
        "Reflected wave: the wave returning from the surface.",
        "Angle of incidence: angle between the incident wave direction and the surface normal.",
        "Angle of reflection: angle between the reflected wave direction and the surface normal.",
        "For ideal specular reflection, the angle of incidence equals the angle of reflection."
      ]
    },
    {
      id: "refraction",
      title: "10. Refraction of Electromagnetic Waves",
      paragraphs: [
        "Refraction is the change in direction of a wave when it enters a medium in which its propagation velocity is different.",
        "The frequency remains constant across a stationary boundary, while wavelength changes according to the propagation velocity in the new medium.",
        "Refraction is important in understanding atmospheric propagation and the behaviour of electromagnetic waves in different materials."
      ],
      formulas: [
        {
          name: "Snell's law",
          expression: "n_1\\sin\\theta_1=n_2\\sin\\theta_2",
          explanation: "For two optical media, refractive indices and angles are related by Snell's law."
        },
        {
          name: "Refractive index",
          expression: "n=\\frac{c}{v}",
          explanation: "The refractive index is the ratio of free-space wave velocity to wave velocity in the medium."
        }
      ]
    },
    {
      id: "diffraction",
      title: "11. Diffraction",
      paragraphs: [
        "Diffraction is the bending and spreading of electromagnetic waves around obstacles or through openings.",
        "Diffraction is more noticeable when the size of an obstacle or opening is comparable to the wavelength.",
        "It allows radio signals to reach some regions that are not directly visible from the transmitting antenna, although the received signal may be weaker."
      ],
      points: [
        "Wave spreading occurs around obstacles and edges.",
        "The effect depends on wavelength and obstacle geometry.",
        "Can contribute to coverage behind buildings and terrain features.",
        "Important in radio coverage planning."
      ]
    },
    {
      id: "scattering",
      title: "12. Scattering",
      paragraphs: [
        "Scattering occurs when radio waves encounter objects or irregularities that redirect energy in multiple directions.",
        "Objects such as foliage, rough surfaces, buildings and atmospheric particles can contribute to scattering.",
        "Scattering may provide additional propagation paths, but it can also reduce the strength of the signal received along a desired path."
      ],
      points: [
        "Redirects energy in multiple directions.",
        "Depends on object size, shape and material properties.",
        "Can create multipath propagation.",
        "Can influence signal strength and fading."
      ]
    },
    {
      id: "attenuation",
      title: "13. Attenuation and Absorption",
      paragraphs: [
        "Attenuation is the reduction in signal strength as an electromagnetic wave travels through a propagation medium.",
        "Absorption occurs when part of the electromagnetic energy is converted into other forms of energy within a material. Atmospheric gases, rain, walls and other materials can contribute to signal loss at different frequencies.",
        "In communication systems, attenuation affects the received signal level and must be considered during link-budget calculations."
      ],
      points: [
        "Free-space spreading reduces received power with distance.",
        "Materials can absorb electromagnetic energy.",
        "Rain and atmospheric gases can cause additional losses at certain frequencies.",
        "Obstacles can block or weaken the signal.",
        "Antenna gain and transmission power influence the received signal level."
      ]
    },
    {
      id: "polarization",
      title: "14. Polarization of Electromagnetic Waves",
      paragraphs: [
        "Polarization describes the orientation and time variation of the electric-field vector of an electromagnetic wave.",
        "The orientation of the transmitting and receiving antenna should be compatible to obtain effective reception. Polarization mismatch can cause additional signal loss.",
        "Linear, circular and elliptical polarization are commonly discussed in antenna and radio communication systems."
      ],
      points: [
        "Vertical linear polarization.",
        "Horizontal linear polarization.",
        "Circular polarization.",
        "Elliptical polarization.",
        "Polarization matching is important in antenna systems."
      ]
    },
    {
      id: "fading",
      title: "15. Multipath Propagation and Fading",
      paragraphs: [
        "In a real wireless environment, a signal may reach a receiver through multiple paths due to reflection, diffraction and scattering.",
        "These signals may combine constructively or destructively depending on their relative phases. As a result, the received signal strength can vary over time or position. This variation is known as fading.",
        "Multipath fading is an important consideration in mobile communication system design."
      ],
      points: [
        "Multiple copies of a transmitted signal may reach the receiver.",
        "Constructive combination can increase received signal strength.",
        "Destructive combination can reduce received signal strength.",
        "Movement of the transmitter, receiver or surrounding objects can change propagation paths.",
        "Diversity techniques and equalisation can help reduce the effects of fading."
      ]
    },
    {
      id: "applications",
      title: "16. Applications of Electromagnetic Wave Propagation",
      points: [
        "AM and FM broadcasting.",
        "Mobile communication systems such as 4G and 5G.",
        "Satellite communication.",
        "Radar and navigation systems.",
        "Wireless local area networks.",
        "Microwave communication links.",
        "Aircraft and maritime communication.",
        "Remote sensing and environmental monitoring."
      ]
    }
  ],

  solvedExamples: [
    {
      title: "Example 1: Calculate Wavelength",
      problem: "Calculate the free-space wavelength of a radio wave with frequency 100 MHz. Take c = 3 × 10⁸ m/s.",
      steps: [
        "Given: f = 100 MHz = 100 × 10⁶ Hz.",
        "Formula: λ = c / f.",
        "Substitute: λ = (3 × 10⁸) / (100 × 10⁶).",
        "Therefore, λ = 3 m."
      ],
      answer: "Wavelength = 3 metres."
    },
    {
      title: "Example 2: Calculate Frequency",
      problem: "An electromagnetic wave has a wavelength of 2 metres in free space. Calculate its frequency.",
      steps: [
        "Given: λ = 2 m and c = 3 × 10⁸ m/s.",
        "Formula: f = c / λ.",
        "Substitute: f = (3 × 10⁸) / 2.",
        "Therefore, f = 1.5 × 10⁸ Hz."
      ],
      answer: "Frequency = 150 MHz."
    },
    {
      title: "Example 3: Calculate Wave Period",
      problem: "Find the time period of a signal having a frequency of 2 MHz.",
      steps: [
        "Given: f = 2 × 10⁶ Hz.",
        "Formula: T = 1 / f.",
        "Substitute: T = 1 / (2 × 10⁶).",
        "Therefore, T = 0.5 × 10⁻⁶ seconds."
      ],
      answer: "Time period = 0.5 microseconds."
    },
    {
      title: "Example 4: Identify the Propagation Mode",
      problem: "A radio system uses ionospheric refraction to communicate over long distances. Identify the propagation mode.",
      steps: [
        "The wave interacts with ionospheric regions.",
        "The wave is refracted back toward the Earth's surface."
      ],
      answer: "Sky-wave propagation."
    },
    {
      title: "Example 5: Calculate Frequency from Wavelength",
      problem: "A free-space radio wave has a wavelength of 0.5 m. Calculate its frequency.",
      steps: [
        "Given: λ = 0.5 m.",
        "Formula: f = c / λ.",
        "Substitute: f = (3 × 10⁸) / 0.5.",
        "Therefore, f = 6 × 10⁸ Hz."
      ],
      answer: "Frequency = 600 MHz."
    }
  ],

  practiceQuestions: [
    { question: "What are the two fields that form an electromagnetic wave?", answer: "Electric field and magnetic field." },
    { question: "What is the approximate speed of electromagnetic waves in vacuum?", answer: "3 × 10⁸ m/s." },
    { question: "Which propagation mode uses the ionosphere?", answer: "Sky-wave propagation." },
    { question: "Which propagation mode travels along the Earth's surface?", answer: "Ground-wave propagation." },
    { question: "Which propagation mode is commonly used in VHF and UHF systems?", answer: "Space-wave propagation." },
    { question: "What is the bending of waves around obstacles called?", answer: "Diffraction." },
    { question: "What is the redirection of waves by irregular objects called?", answer: "Scattering." },
    { question: "What does polarization describe?", answer: "The orientation and time variation of the electric-field vector." },
    { question: "What is fading?", answer: "Variation in received signal strength due to changing propagation conditions and signal combination." },
    { question: "Calculate the wavelength of a 300 MHz signal in free space.", answer: "1 metre." }
  ],

  quickRevision: [
    "Electromagnetic waves contain electric and magnetic fields.",
    "The fields are perpendicular to each other and to the propagation direction in a uniform plane wave.",
    "The speed of electromagnetic waves in vacuum is approximately 3 × 10⁸ m/s.",
    "Wave velocity is given by v = fλ.",
    "Wavelength in free space is λ = c/f.",
    "Ground waves travel along the Earth's surface.",
    "Sky waves use ionospheric refraction.",
    "Space waves include direct and ground-reflected paths.",
    "Reflection occurs when waves return from a boundary.",
    "Refraction changes wave direction due to a change in propagation velocity.",
    "Diffraction is wave bending and spreading around obstacles.",
    "Scattering redirects energy in multiple directions.",
    "Attenuation is the reduction in signal strength.",
    "Polarization describes the electric-field orientation.",
    "Multipath signals can combine constructively or destructively.",
    "Fading is variation in received signal strength."
  ],

  importantQuestions: [
    "Explain the fundamentals and characteristics of electromagnetic waves.",
    "Derive the relationship between frequency, wavelength and velocity.",
    "Explain the electromagnetic spectrum and radio-frequency bands.",
    "Describe ground-wave propagation with a suitable diagram.",
    "Explain sky-wave propagation and the role of the ionosphere.",
    "Describe space-wave propagation and its applications.",
    "Compare ground-wave, sky-wave and space-wave propagation.",
    "Explain reflection and refraction of electromagnetic waves.",
    "Describe diffraction and scattering with examples.",
    "Explain attenuation and absorption in radio communication.",
    "What is polarization? Explain its different types.",
    "Explain multipath propagation and fading.",
    "Solve numerical problems based on frequency, wavelength and time period."
  ]
};
