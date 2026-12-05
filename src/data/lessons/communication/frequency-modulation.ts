export type FMSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
  formulas?: string[];
  table?: { headers: string[]; rows: string[][] };
  note?: string;
};

export const frequencyModulationLesson = {
  id: "csn-1-3",
  title: "Frequency Modulation (FM)",
  subject: "Communication Systems & Networks",
  unit: "Unit 1 – Fundamentals of Analog and Digital Communication",
  duration: "45–60 minutes",

  introduction:
    "Frequency Modulation (FM) is an analog modulation technique in which the instantaneous frequency of a high-frequency carrier signal is varied according to the instantaneous amplitude of the message signal. The amplitude of the carrier remains constant. FM is widely used in radio broadcasting because of its good noise performance.",

  learningObjectives: [
    "Define frequency modulation and explain its working principle.",
    "Understand frequency deviation and modulation index.",
    "Derive the mathematical representation of an FM signal.",
    "Explain narrowband FM and wideband FM.",
    "Calculate FM modulation index and bandwidth.",
    "Understand FM generation and demodulation.",
    "Compare amplitude modulation and frequency modulation."
  ],

  sections: [
    {
      id: "definition",
      title: "1. Introduction and Definition of FM",
      paragraphs: [
        "Frequency Modulation is a process in which the instantaneous frequency of a carrier signal changes according to the instantaneous amplitude of the message signal.",
        "When the message amplitude increases in the positive direction, the carrier frequency increases. When the message amplitude decreases, the carrier frequency decreases.",
        "Unlike conventional AM, the carrier amplitude remains constant in FM. The information is represented through changes in carrier frequency."
      ],
      formulas: [
        "Carrier: c(t) = A_c cos(2πf_c t)"
      ],
      points: [
        "Carrier amplitude remains constant.",
        "Instantaneous carrier frequency varies with the message.",
        "Frequency deviation indicates the maximum frequency change.",
        "The information is carried by frequency variations."
      ]
    },
    {
      id: "working",
      title: "2. Working Principle of FM",
      paragraphs: [
        "An FM modulator receives the message signal and a high-frequency carrier signal. It varies the instantaneous frequency of the carrier according to the message amplitude.",
        "During the positive peak of the message signal, the carrier frequency reaches its maximum value. During the negative peak, it reaches its minimum value. When the message signal is zero, the instantaneous frequency equals the carrier frequency.",
        "The amplitude remains constant throughout this process, while the spacing between successive cycles changes."
      ],
      points: [
        "Generate the message signal.",
        "Generate a high-frequency carrier.",
        "Apply both signals to an FM modulator.",
        "Vary the carrier frequency according to the message amplitude.",
        "Transmit the resulting frequency-modulated signal."
      ],
      note: "Closely spaced cycles represent higher instantaneous frequency. Widely spaced cycles represent lower instantaneous frequency."
    },
    {
      id: "mathematical",
      title: "3. Mathematical Representation of FM",
      paragraphs: [
        "Consider a sinusoidal message signal m(t) = A_m cos(2πf_m t). The instantaneous frequency of the FM signal is proportional to the message signal.",
        "The instantaneous frequency is the rate at which the phase of a signal changes with time, measured in cycles per second."
      ],
      formulas: [
        "f_i(t) = f_c + k_f m(t)",
        "f_i(t) = f_c + Δf cos(2πf_m t)",
        "s(t) = A_c cos[2πf_c t + β sin(2πf_m t)]"
      ],
      points: [
        "f_i(t) – Instantaneous frequency.",
        "f_c – Unmodulated carrier frequency.",
        "k_f – Frequency sensitivity of the modulator.",
        "Δf – Peak frequency deviation.",
        "β – FM modulation index."
      ],
      note: "The sinusoidal FM expression assumes a single-tone message signal."
    },
    {
      id: "deviation",
      title: "4. Frequency Deviation",
      paragraphs: [
        "Frequency deviation is the maximum difference between the instantaneous frequency of the modulated carrier and its unmodulated carrier frequency.",
        "It represents how far the carrier frequency moves above or below its original frequency."
      ],
      formulas: [
        "Δf = f_max − f_c",
        "Δf = f_c − f_min",
        "Δf = k_f A_m"
      ],
      points: [
        "f_max is the maximum instantaneous frequency.",
        "f_min is the minimum instantaneous frequency.",
        "f_c is the unmodulated carrier frequency.",
        "Δf is measured in hertz."
      ]
    },
    {
      id: "index",
      title: "5. FM Modulation Index",
      paragraphs: [
        "The FM modulation index represents the ratio of peak frequency deviation to the frequency of the modulating signal.",
        "It indicates how much the carrier frequency varies relative to the message frequency."
      ],
      formulas: [
        "β = Δf / f_m"
      ],
      points: [
        "A smaller β indicates a smaller frequency deviation relative to the message frequency.",
        "A larger β indicates a greater frequency deviation relative to the message frequency.",
        "The modulation index is dimensionless."
      ]
    },
    {
      id: "types",
      title: "6. Types of Frequency Modulation",
      paragraphs: [
        "Based on the modulation index, FM is commonly classified into narrowband FM and wideband FM."
      ],
      table: {
        headers: ["Feature", "Narrowband FM", "Wideband FM"],
        rows: [
          ["Modulation index", "β much smaller than 1", "β greater than 1"],
          ["Frequency deviation", "Relatively small", "Relatively large"],
          ["Bandwidth", "Relatively narrow", "Relatively wide"],
          ["Applications", "Some communication links", "FM broadcasting"]
        ]
      },
      note: "The classification is based on the modulation index and the resulting spectral characteristics."
    },
    {
      id: "bandwidth",
      title: "7. Bandwidth of FM",
      paragraphs: [
        "An FM signal can contain multiple sideband pairs around the carrier frequency. Therefore, its bandwidth depends on the frequency deviation and the message frequency.",
        "Carson's Rule provides a practical approximation for the bandwidth containing most of the significant FM signal power."
      ],
      formulas: [
        "BW ≈ 2(Δf + f_m)",
        "BW ≈ 2f_m(β + 1)"
      ],
      points: [
        "Δf is the peak frequency deviation.",
        "f_m is the highest modulating frequency.",
        "β is the modulation index.",
        "For a message containing multiple frequencies, use the maximum message frequency."
      ],
      note: "Carson's Rule is an approximate bandwidth rule, not an exact limit on all FM sidebands."
    },
    {
      id: "generation",
      title: "8. FM Generation Methods",
      paragraphs: [
        "FM generation methods are broadly classified into direct FM generation and indirect FM generation.",
        "In direct FM generation, the carrier frequency is varied directly using a voltage-controlled oscillator or another suitable frequency-varying circuit.",
        "In indirect FM generation, phase modulation is used along with suitable signal processing to produce the required frequency-modulated signal."
      ],
      table: {
        headers: ["Method", "Working principle", "Main feature"],
        rows: [
          ["Direct FM", "Directly varies oscillator frequency using the message.", "Simple frequency-control approach."],
          ["Indirect FM", "Uses phase modulation and frequency multiplication.", "Can provide good frequency stability."]
        ]
      }
    },
    {
      id: "demodulation",
      title: "9. FM Demodulation",
      paragraphs: [
        "FM demodulation is the process of recovering the original message signal from the frequency-modulated carrier.",
        "An FM detector converts frequency variations into a corresponding output voltage. The recovered voltage represents the original message signal.",
        "Common FM demodulation circuits include discriminator circuits, ratio detectors and phase-locked loop detectors."
      ],
      points: [
        "Frequency discriminator.",
        "Ratio detector.",
        "Phase-locked loop (PLL) detector."
      ]
    },
    {
      id: "comparison",
      title: "10. Comparison Between AM and FM",
      table: {
        headers: ["Parameter", "AM", "FM"],
        rows: [
          ["Varied quantity", "Carrier amplitude", "Carrier frequency"],
          ["Carrier amplitude", "Varies", "Remains constant"],
          ["Noise performance", "More affected by amplitude noise", "Generally better noise immunity"],
          ["Bandwidth", "2f_m for single-tone conventional AM", "Usually wider; approximated using Carson's Rule"],
          ["Modulation index", "A_m/A_c", "Δf/f_m"],
          ["Common application", "AM radio broadcasting", "FM radio broadcasting"]
        ]
      }
    },
    {
      id: "advantages",
      title: "11. Advantages and Limitations of FM",
      table: {
        headers: ["Advantages", "Limitations"],
        rows: [
          ["Better resistance to amplitude noise.", "Requires greater bandwidth in many applications."],
          ["Constant carrier amplitude permits efficient power amplification.", "FM transmitters and receivers can be more complex."],
          ["Good audio quality in FM broadcasting.", "Equipment design may require more careful frequency control."]
        ]
      }
    },
    {
      id: "applications",
      title: "12. Applications of FM",
      points: [
        "FM radio broadcasting.",
        "Two-way radio communication.",
        "Wireless communication systems.",
        "Telemetry and remote measurement systems.",
        "Audio transmission and communication links.",
        "Certain radar and instrumentation applications."
      ]
    }
  ],

  solvedExamples: [
    {
      title: "Example 1: Calculate FM Modulation Index",
      problem: "An FM signal has a maximum frequency deviation of 75 kHz and a message frequency of 15 kHz. Calculate its modulation index.",
      steps: [
        "Given: Δf = 75 kHz and f_m = 15 kHz.",
        "Formula: β = Δf/f_m.",
        "Substitution: β = 75/15."
      ],
      answer: "FM modulation index β = 5."
    },
    {
      title: "Example 2: Calculate Frequency Deviation",
      problem: "The maximum instantaneous frequency is 105 MHz and the carrier frequency is 100 MHz. Find the frequency deviation.",
      steps: [
        "Given: f_max = 105 MHz and f_c = 100 MHz.",
        "Formula: Δf = f_max − f_c.",
        "Substitution: Δf = 105 − 100."
      ],
      answer: "Frequency deviation = 5 MHz."
    },
    {
      title: "Example 3: Calculate FM Bandwidth",
      problem: "An FM signal has a frequency deviation of 50 kHz and a maximum message frequency of 10 kHz. Calculate the approximate bandwidth.",
      steps: [
        "Given: Δf = 50 kHz and f_m = 10 kHz.",
        "Formula: BW ≈ 2(Δf + f_m).",
        "Substitution: BW ≈ 2(50 + 10)."
      ],
      answer: "Approximate bandwidth = 120 kHz."
    },
    {
      title: "Example 4: Find Maximum and Minimum Frequencies",
      problem: "A carrier frequency is 90 MHz and its peak frequency deviation is 75 kHz. Calculate the maximum and minimum instantaneous frequencies.",
      steps: [
        "Given: f_c = 90 MHz and Δf = 75 kHz.",
        "Maximum: f_max = 90 + 0.075 MHz.",
        "Minimum: f_min = 90 − 0.075 MHz."
      ],
      answer: "Maximum frequency = 90.075 MHz; minimum frequency = 89.925 MHz."
    }
  ],

  practiceQuestions: [
    {
      question: "An FM signal has Δf = 40 kHz and f_m = 8 kHz. Find β.",
      answer: "β = 5."
    },
    {
      question: "An FM signal has Δf = 25 kHz and f_m = 5 kHz. Calculate its approximate bandwidth.",
      answer: "60 kHz."
    },
    {
      question: "A carrier of 98 MHz has a deviation of 50 kHz. Find its maximum frequency.",
      answer: "98.05 MHz."
    },
    {
      question: "What happens to carrier amplitude during conventional FM?",
      answer: "It remains constant."
    }
  ],

  quickRevision: [
    "FM varies the instantaneous frequency of the carrier.",
    "The carrier amplitude remains constant.",
    "Frequency deviation is the maximum frequency change from the carrier frequency.",
    "FM modulation index: β = Δf/f_m.",
    "Narrowband FM has a small modulation index.",
    "Wideband FM has a modulation index greater than one.",
    "Carson's Rule: BW ≈ 2(Δf + f_m).",
    "Direct FM varies oscillator frequency.",
    "Indirect FM uses phase modulation.",
    "FM generally provides better resistance to amplitude noise than AM."
  ],

  importantQuestions: [
    "Define frequency modulation and explain its working principle.",
    "Derive the mathematical expression for a sinusoidal FM signal.",
    "Define frequency deviation and modulation index.",
    "Explain narrowband FM and wideband FM.",
    "State and explain Carson's Rule.",
    "Explain direct and indirect methods of FM generation.",
    "Describe the common methods of FM demodulation.",
    "Compare AM and FM.",
    "Explain the advantages, limitations and applications of FM.",
    "Solve numerical problems involving frequency deviation, modulation index and bandwidth."
  ]
};
