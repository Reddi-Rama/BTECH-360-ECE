export const digitalModulationLesson = {
  id: "csn-1-4",
  title: "Digital Modulation: PSK and QAM",
  subject: "Communication Systems & Networks",
  unit: "Unit 1 – Fundamentals of Analog and Digital Communication",
  duration: "50–60 minutes",

  introduction:
    "Digital modulation is the process of representing digital information by changing a characteristic of a high-frequency carrier signal. It allows binary data to be transmitted through wireless and wired communication channels. Phase Shift Keying (PSK) and Quadrature Amplitude Modulation (QAM) are important digital modulation techniques used in modern communication systems.",

  learningObjectives: [
    "Understand the need for digital modulation.",
    "Explain binary digital modulation and its basic parameters.",
    "Understand Binary Phase Shift Keying (BPSK).",
    "Explain Quadrature Phase Shift Keying (QPSK).",
    "Understand the principle of Quadrature Amplitude Modulation (QAM).",
    "Interpret basic constellation diagrams.",
    "Calculate bit rate, symbol rate and transmission time.",
    "Compare PSK and QAM."
  ],

  sections: [
    {
      id: "introduction",
      title: "1. Introduction to Digital Modulation",
      paragraphs: [
        "Digital communication systems transmit information in the form of binary bits, represented by 0s and 1s. However, a communication channel may require these bits to be represented using a suitable physical signal.",
        "Digital modulation converts digital data into changes in a carrier signal. Depending on the technique, the carrier amplitude, frequency or phase is varied.",
        "Digital modulation is widely used in wireless networks, mobile communication, Wi-Fi, satellite communication and digital broadcasting."
      ],
      points: [
        "It enables digital data transmission over communication channels.",
        "It supports reliable communication when suitable detection and error-control methods are used.",
        "It allows different data rates and spectral efficiencies.",
        "It is suitable for modern digital communication networks."
      ]
    },
    {
      id: "parameters",
      title: "2. Basic Parameters of Digital Modulation",
      paragraphs: [
        "A bit is the smallest unit of binary information. A symbol represents one transmitted signal state and may represent one or more bits.",
        "Bit rate measures how many bits are transmitted per second. Symbol rate, also called baud rate, measures how many symbols are transmitted per second."
      ],
      formulas: [
        "Bit rate (R_b) = Number of transmitted bits / Time",
        "Symbol rate (R_s) = Number of transmitted symbols / Time",
        "Bits per symbol = log₂(M)",
        "R_b = R_s × log₂(M)"
      ],
      points: [
        "M represents the number of distinct modulation symbols.",
        "BPSK has 2 possible symbols and carries 1 bit per symbol.",
        "QPSK has 4 possible symbols and carries 2 bits per symbol.",
        "16-QAM has 16 possible symbols and carries 4 bits per symbol."
      ]
    },
    {
      id: "psk",
      title: "3. Phase Shift Keying (PSK)",
      paragraphs: [
        "Phase Shift Keying is a digital modulation technique in which the phase of the carrier signal is changed according to the digital input data.",
        "The carrier amplitude generally remains constant. Different digital symbols are represented by different carrier phases.",
        "PSK is useful in digital communication systems because phase-based signaling can provide good noise performance with suitable receiver design."
      ],
      formulas: [
        "s(t) = A_c cos(2πf_c t + φ_i)"
      ],
      points: [
        "A_c is the carrier amplitude.",
        "f_c is the carrier frequency.",
        "φ_i is the phase selected for the transmitted symbol."
      ]
    },
    {
      id: "bpsk",
      title: "4. Binary Phase Shift Keying (BPSK)",
      paragraphs: [
        "Binary Phase Shift Keying is the simplest form of PSK. It uses two different carrier phases to represent binary 0 and binary 1.",
        "The two phases are separated by 180 degrees. When the input bit changes, the transmitted carrier phase changes according to the selected binary mapping.",
        "Since BPSK has two possible symbols, each symbol represents exactly one bit."
      ],
      formulas: [
        "Number of symbols: M = 2",
        "Bits per symbol = log₂(2) = 1"
      ],
      points: [
        "Two distinct carrier phases are used.",
        "Each symbol carries one bit.",
        "It has a simple constellation with two points.",
        "It provides good noise tolerance compared with many higher-order modulation schemes."
      ],
      note: "A common BPSK mapping uses phases of 0° and 180°. The assignment of these phases to binary 0 and 1 depends on the chosen convention."
    },
    {
      id: "qpsk",
      title: "5. Quadrature Phase Shift Keying (QPSK)",
      paragraphs: [
        "Quadrature Phase Shift Keying is a digital modulation technique that uses four different carrier phases to represent four possible symbols.",
        "Each symbol represents two bits because four distinct states are available. Therefore, QPSK transmits twice as many bits per symbol as BPSK.",
        "QPSK uses two orthogonal carrier components called the in-phase (I) and quadrature (Q) components. These components allow four different phase states to be represented."
      ],
      formulas: [
        "Number of symbols: M = 4",
        "Bits per symbol = log₂(4) = 2"
      ],
      points: [
        "Four different phase states are used.",
        "Each symbol carries two bits.",
        "It offers greater bit transmission per symbol than BPSK.",
        "It is widely used in digital wireless communication."
      ],
      note: "The exact phase angles and bit assignments depend on the QPSK constellation convention."
    },
    {
      id: "qam",
      title: "6. Quadrature Amplitude Modulation (QAM)",
      paragraphs: [
        "Quadrature Amplitude Modulation is a digital modulation technique in which both the amplitude and phase of the carrier are varied to represent digital information.",
        "QAM combines two carrier components that are 90 degrees apart: the in-phase component and the quadrature component. By selecting different amplitude combinations for these components, multiple signal states can be produced.",
        "Higher-order QAM schemes represent more bits in each symbol. Examples include 16-QAM, 64-QAM and 256-QAM."
      ],
      formulas: [
        "s(t) = I(t) cos(2πf_c t) − Q(t) sin(2πf_c t)",
        "Bits per symbol = log₂(M)"
      ],
      points: [
        "I represents the in-phase component.",
        "Q represents the quadrature component.",
        "Both amplitude and phase can vary.",
        "Higher-order QAM improves spectral efficiency when the channel supports reliable detection."
      ]
    },
    {
      id: "qam-levels",
      title: "7. Common QAM Modulation Levels",
      paragraphs: [
        "QAM schemes are classified according to the number of available constellation points. Increasing the number of points allows each symbol to represent more bits."
      ],
      table: {
        headers: ["Scheme", "Symbols (M)", "Bits per symbol"],
        rows: [
          ["4-QAM", "4", "2"],
          ["16-QAM", "16", "4"],
          ["64-QAM", "64", "6"],
          ["256-QAM", "256", "8"]
        ]
      },
      note: "Higher-order QAM requires a better signal-to-noise ratio and more accurate receiver performance to distinguish closely spaced constellation points."
    },
    {
      id: "constellation",
      title: "8. Constellation Diagrams",
      paragraphs: [
        "A constellation diagram is a graphical representation of the possible transmitted symbols in a digital modulation scheme.",
        "The horizontal axis represents the in-phase component (I), while the vertical axis represents the quadrature component (Q). Each point represents one possible transmitted symbol.",
        "The distance between constellation points is important because noise can move a received point away from its ideal position. Greater separation generally makes symbol detection more reliable for a given noise level."
      ],
      points: [
        "BPSK has two constellation points.",
        "QPSK has four constellation points.",
        "16-QAM has sixteen constellation points.",
        "The receiver determines the most likely transmitted symbol from the received signal position."
      ]
    },
    {
      id: "comparison",
      title: "9. Comparison of BPSK, QPSK and QAM",
      table: {
        headers: ["Feature", "BPSK", "QPSK", "16-QAM"],
        rows: [
          ["Modulation property", "Phase", "Phase", "Amplitude and phase"],
          ["Number of symbols", "2", "4", "16"],
          ["Bits per symbol", "1", "2", "4"],
          ["Spectral efficiency", "Lower", "Higher than BPSK", "Higher than QPSK"],
          ["Noise requirement", "Relatively tolerant", "Moderate", "Higher signal quality needed"]
        ]
      }
    },
    {
      id: "applications",
      title: "10. Applications of Digital Modulation",
      points: [
        "BPSK is used in robust digital communication links and satellite systems.",
        "QPSK is used in mobile, satellite and wireless communication systems.",
        "16-QAM and 64-QAM are used in Wi-Fi and cellular communication.",
        "Higher-order QAM schemes are used in modern high-data-rate wireless systems.",
        "Digital modulation techniques are important in broadband and data communication."
      ]
    }
  ],

  solvedExamples: [
    {
      title: "Example 1: Calculate Bits per Symbol",
      problem: "A digital modulation scheme has 16 possible symbols. Find the number of bits represented by each symbol.",
      steps: [
        "Given: M = 16.",
        "Formula: Bits per symbol = log₂(M).",
        "Substitution: log₂(16) = 4."
      ],
      answer: "Each symbol represents 4 bits."
    },
    {
      title: "Example 2: Calculate Bit Rate",
      problem: "A QPSK system transmits 2000 symbols per second. Calculate its bit rate.",
      steps: [
        "QPSK carries 2 bits per symbol.",
        "Given: R_s = 2000 symbols/second.",
        "Formula: R_b = R_s × 2.",
        "Substitution: R_b = 2000 × 2."
      ],
      answer: "Bit rate = 4000 bits/second or 4 kbps."
    },
    {
      title: "Example 3: Calculate Symbol Rate",
      problem: "A 16-QAM system transmits data at 80 kbps. Find its symbol rate.",
      steps: [
        "16-QAM carries 4 bits per symbol.",
        "Given: R_b = 80,000 bits/second.",
        "Formula: R_s = R_b / 4.",
        "Substitution: R_s = 80,000 / 4."
      ],
      answer: "Symbol rate = 20,000 baud or 20 kbaud."
    },
    {
      title: "Example 4: Calculate Transmission Time",
      problem: "A BPSK system transmits 12,000 bits at 6000 bits per second. Find the transmission time.",
      steps: [
        "Given: Number of bits = 12,000.",
        "Bit rate = 6000 bits/second.",
        "Formula: Time = Number of bits / Bit rate.",
        "Substitution: Time = 12,000 / 6000."
      ],
      answer: "Transmission time = 2 seconds."
    }
  ],

  practiceQuestions: [
    {
      question: "How many bits are represented by one QPSK symbol?",
      answer: "2 bits."
    },
    {
      question: "How many bits per symbol are represented by 64-QAM?",
      answer: "6 bits."
    },
    {
      question: "A QPSK system transmits 5000 symbols per second. Find its bit rate.",
      answer: "10,000 bits per second."
    },
    {
      question: "A 16-QAM system transmits at 120 kbps. Find the symbol rate.",
      answer: "30 kbaud."
    },
    {
      question: "Which modulation technique changes both amplitude and phase?",
      answer: "QAM."
    }
  ],

  quickRevision: [
    "Digital modulation represents binary information using a carrier signal.",
    "PSK changes the phase of the carrier.",
    "BPSK has two symbols and carries one bit per symbol.",
    "QPSK has four symbols and carries two bits per symbol.",
    "QAM changes both amplitude and phase.",
    "16-QAM carries four bits per symbol.",
    "64-QAM carries six bits per symbol.",
    "Constellation diagrams show possible transmitted symbols.",
    "Bit rate = Symbol rate × Bits per symbol.",
    "Higher-order modulation improves spectral efficiency but requires better signal quality."
  ],

  importantQuestions: [
    "Define digital modulation and explain its need.",
    "Explain the principle of Phase Shift Keying.",
    "Describe BPSK with its constellation diagram.",
    "Explain QPSK and its advantages over BPSK.",
    "Explain the working principle of QAM.",
    "Draw and explain the constellation diagrams of BPSK, QPSK and 16-QAM.",
    "Compare BPSK, QPSK and QAM.",
    "Explain the relationship between bit rate and symbol rate.",
    "Solve numerical problems involving bits per symbol and symbol rate.",
    "Discuss the applications of digital modulation techniques."
  ]
};
