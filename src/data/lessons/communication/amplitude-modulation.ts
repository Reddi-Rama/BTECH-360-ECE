export type LessonSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  points?: string[];
  formulas?: string[];
  note?: string;
  table?: { headers: string[]; rows: string[][] };
};

export type DetailedLesson = {
  id: string;
  title: string;
  subject: string;
  unit: string;
  duration: string;
  introduction: string;
  learningObjectives: string[];
  sections: LessonSection[];
  quickRevision: string[];
  importantQuestions: string[];
};

export const amplitudeModulationLesson: DetailedLesson = {
  id: "csn-1-2",
  title: "Amplitude Modulation (AM)",
  subject: "Communication Systems & Networks",
  unit: "Unit 1 – Analog Communication",
  duration: "45–60 minutes",
  introduction: "Amplitude Modulation is an analog modulation technique in which the amplitude of a high-frequency carrier is varied according to the instantaneous amplitude of the message signal.",
  learningObjectives: [
    "Understand the need for modulation.",
    "Define amplitude modulation and explain its working.",
    "Identify message, carrier and modulated signals.",
    "Derive the mathematical expression for an AM wave.",
    "Calculate modulation index and bandwidth.",
    "Identify under-modulation, 100% modulation and over-modulation.",
    "Understand AM power relations and applications."
  ],
  sections: [
    {
      id: "need",
      title: "1. Need for Modulation",
      paragraphs: [
        "A communication system transfers information from a source to a destination through a transmission medium. The original information signal is called the message signal or baseband signal.",
        "Message signals such as speech and audio generally contain low frequencies. Direct transmission can create practical difficulties, including impractical antenna dimensions and inefficient transmission.",
        "Modulation combines the information signal with a high-frequency carrier. The resulting signal is more suitable for transmission through a communication channel."
      ],
      points: [
        "Makes practical antenna dimensions possible.",
        "Supports long-distance communication using suitable transmission systems.",
        "Allows different messages to use different carrier-frequency bands.",
        "Helps organize spectrum usage."
      ],
      note: "Modulation changes a characteristic of the carrier according to the message. It does not create new information."
    },
    {
      id: "definition",
      title: "2. Definition of Amplitude Modulation",
      paragraphs: [
        "Amplitude Modulation is a process in which the amplitude of a high-frequency carrier is varied in accordance with the instantaneous amplitude of the message signal.",
        "In conventional AM, the carrier frequency and phase remain constant while its amplitude changes."
      ],
      formulas: ["s(t) = A_c [1 + μ cos(2πf_m t)] cos(2πf_c t)"],
      note: "This expression represents conventional AM with a single-tone sinusoidal message."
    },
    {
      id: "signals",
      title: "3. Signals Used in AM",
      paragraphs: [
        "Three signals are involved in basic AM: the message signal, the carrier signal and the modulated signal."
      ],
      formulas: [
        "Message: m(t) = A_m cos(2πf_m t)",
        "Carrier: c(t) = A_c cos(2πf_c t)"
      ],
      table: {
        headers: ["Symbol", "Meaning"],
        rows: [
          ["A_m", "Peak amplitude of the message signal"],
          ["A_c", "Peak amplitude of the carrier signal"],
          ["f_m", "Message frequency"],
          ["f_c", "Carrier frequency"],
          ["μ", "Modulation index"]
        ]
      }
    },
    {
      id: "working",
      title: "4. Working Principle of AM",
      paragraphs: [
        "The message signal and high-frequency carrier signal are applied to a modulator.",
        "The modulator varies the carrier amplitude in proportion to the instantaneous message amplitude. As the message increases, the carrier envelope increases; as the message decreases, the envelope decreases.",
        "The resulting waveform is called an amplitude-modulated wave. Its envelope follows the message signal when the modulation index does not exceed one."
      ],
      points: [
        "Generate the message signal.",
        "Generate the high-frequency carrier.",
        "Apply both signals to the modulator.",
        "Vary the carrier amplitude according to the message.",
        "Transmit the resulting AM signal."
      ]
    },
    {
      id: "mathematics",
      title: "5. Mathematical Expression of AM",
      paragraphs: [
        "Consider a sinusoidal message signal and a sinusoidal carrier signal. In conventional AM, the carrier amplitude varies according to the normalized message signal.",
        "Using the trigonometric identity cos A cos B = ½[cos(A+B) + cos(A−B)], the AM expression can be expanded into three frequency components."
      ],
      formulas: [
        "s(t) = A_c [1 + μ cos(2πf_m t)] cos(2πf_c t)",
        "s(t) = A_c cos(2πf_c t) + (μA_c/2) cos(2π(f_c+f_m)t) + (μA_c/2) cos(2π(f_c−f_m)t)"
      ],
      note: "The three components are the carrier, upper sideband and lower sideband."
    },
    {
      id: "frequency",
      title: "6. Frequency Components of AM",
      paragraphs: [
        "A single-tone conventional AM signal contains three frequency components. The carrier is at the carrier frequency, and two sidebands appear on either side."
      ],
      table: {
        headers: ["Component", "Frequency", "Meaning"],
        rows: [
          ["Carrier", "f_c", "Original high-frequency carrier"],
          ["Upper Sideband", "f_c + f_m", "Frequency above the carrier"],
          ["Lower Sideband", "f_c − f_m", "Frequency below the carrier"]
        ]
      },
      note: "For a message containing multiple frequencies, the sidebands occupy frequency ranges."
    },
    {
      id: "index",
      title: "7. Modulation Index",
      paragraphs: [
        "The modulation index indicates the extent to which the carrier amplitude is varied by the message signal. It measures the depth of modulation.",
        "It can also be calculated using the maximum and minimum envelope amplitudes."
      ],
      formulas: [
        "μ = A_m / A_c",
        "μ = (E_max − E_min) / (E_max + E_min)"
      ],
      points: [
        "μ < 1: under-modulation.",
        "μ = 1: 100% modulation.",
        "μ > 1: over-modulation."
      ]
    },
    {
      id: "types",
      title: "8. Types Based on Modulation Index",
      table: {
        headers: ["Condition", "Index", "Description"],
        rows: [
          ["Under-modulation", "μ < 1", "Envelope does not reach zero."],
          ["100% modulation", "μ = 1", "Envelope just reaches zero at its minimum."],
          ["Over-modulation", "μ > 1", "Envelope becomes distorted; ordinary envelope detection produces distortion."]
        ]
      },
      note: "Conventional AM with envelope detection normally uses a modulation index at or below one."
    },
    {
      id: "bandwidth",
      title: "9. Bandwidth of AM",
      paragraphs: [
        "Bandwidth is the range of frequencies occupied by a signal. For single-tone AM, the highest frequency is f_c + f_m and the lowest is f_c − f_m.",
        "Bandwidth is the difference between the upper and lower sideband frequencies."
      ],
      formulas: ["BW = (f_c + f_m) − (f_c − f_m) = 2f_m"],
      points: [
        "The carrier does not increase the required bandwidth.",
        "The message frequency determines the bandwidth for single-tone AM.",
        "For the highest message frequency f_m(max), BW = 2f_m(max)."
      ]
    },
    {
      id: "power",
      title: "10. Power Relations in AM",
      paragraphs: [
        "The total transmitted power in conventional AM consists of carrier power and the power contained in both sidebands."
      ],
      formulas: [
        "P_T = P_c (1 + μ²/2)",
        "P_USB = P_LSB = P_c μ²/4"
      ],
      points: [
        "P_T is total transmitted power.",
        "P_c is carrier power.",
        "P_USB is upper sideband power.",
        "P_LSB is lower sideband power."
      ],
      note: "These relations assume conventional single-tone AM and the same resistive load."
    },
    {
      id: "example",
      title: "11. Worked Numerical Example",
      paragraphs: [
        "A carrier has frequency 1 MHz and amplitude 20 V. It is modulated by a sinusoidal message of frequency 5 kHz and amplitude 10 V. Calculate the modulation index and bandwidth."
      ],
      points: ["A_c = 20 V", "A_m = 10 V", "f_m = 5 kHz", "f_c = 1 MHz"],
      formulas: [
        "μ = A_m / A_c = 10 / 20 = 0.5 = 50%",
        "BW = 2f_m = 2 × 5 kHz = 10 kHz",
        "USB = 1 MHz + 5 kHz = 1.005 MHz",
        "LSB = 1 MHz − 5 kHz = 0.995 MHz"
      ],
      note: "The modulation index is 0.5, so the signal is under-modulated. The required bandwidth is 10 kHz."
    },
    {
      id: "advantages",
      title: "12. Advantages and Limitations",
      table: {
        headers: ["Advantages", "Limitations"],
        rows: [
          ["Relatively simple modulation and demodulation.", "Conventional AM uses significant carrier power."],
          ["Can use comparatively simple circuits.", "Noise can affect received signal amplitude."],
          ["Useful for broadcasting.", "Both sidebands carry duplicated information."]
        ]
      }
    },
    {
      id: "applications",
      title: "13. Applications of AM",
      points: [
        "AM broadcasting in medium-wave and short-wave radio services.",
        "Aircraft communication in designated aviation frequency bands.",
        "Some two-way radio communication systems.",
        "Teaching and laboratory demonstrations of analog modulation.",
        "Foundation for understanding advanced modulation techniques."
      ]
    }
  ],
  quickRevision: [
    "AM varies carrier amplitude according to the message signal.",
    "Carrier frequency and phase remain constant in conventional AM.",
    "Modulation index: μ = A_m/A_c.",
    "Under-modulation: μ < 1.",
    "100% modulation: μ = 1.",
    "Over-modulation: μ > 1.",
    "Upper sideband: f_c + f_m.",
    "Lower sideband: f_c − f_m.",
    "Single-tone AM bandwidth: BW = 2f_m.",
    "Total power: P_T = P_c(1 + μ²/2)."
  ],
  importantQuestions: [
    "Define amplitude modulation and explain its need.",
    "Draw and explain the block-level working of an AM system.",
    "Derive the mathematical expression for a single-tone AM wave.",
    "Explain the carrier, upper sideband and lower sideband.",
    "Define modulation index and derive its envelope-based expression.",
    "Differentiate under-modulation, 100% modulation and over-modulation.",
    "Derive the bandwidth expression for conventional AM.",
    "Derive the total power relation for a single-tone AM signal.",
    "Solve numerical problems involving modulation index and bandwidth.",
    "List the advantages, limitations and applications of AM."
  ]
};

export const amplitudeModulationPractice = {
  solvedExamples: [
    {
      title: "Example 1: Calculate Modulation Index",
      problem: "A message signal has an amplitude of 6 V and the carrier amplitude is 15 V. Calculate the modulation index.",
      steps: [
        "Given: A_m = 6 V and A_c = 15 V.",
        "Formula: μ = A_m / A_c.",
        "Substitution: μ = 6 / 15.",
        "Result: μ = 0.4 or 40%."
      ],
      answer: "The modulation index is 0.4 (40%). The signal is under-modulated."
    },
    {
      title: "Example 2: Calculate AM Bandwidth",
      problem: "An AM signal contains a message frequency of 8 kHz. Find its bandwidth.",
      steps: [
        "Given: f_m = 8 kHz.",
        "Formula: BW = 2f_m.",
        "Substitution: BW = 2 × 8 kHz.",
        "Result: BW = 16 kHz."
      ],
      answer: "The required bandwidth is 16 kHz."
    },
    {
      title: "Example 3: Find Sideband Frequencies",
      problem: "A carrier frequency is 900 kHz and the message frequency is 4 kHz. Find the upper and lower sideband frequencies.",
      steps: [
        "Given: f_c = 900 kHz and f_m = 4 kHz.",
        "Upper sideband: USB = f_c + f_m = 900 + 4 = 904 kHz.",
        "Lower sideband: LSB = f_c − f_m = 900 − 4 = 896 kHz."
      ],
      answer: "USB = 904 kHz and LSB = 896 kHz."
    },
    {
      title: "Example 4: Calculate Total Transmitted Power",
      problem: "An AM transmitter has carrier power of 100 W and modulation index of 0.6. Calculate total transmitted power.",
      steps: [
        "Given: P_c = 100 W and μ = 0.6.",
        "Formula: P_T = P_c(1 + μ²/2).",
        "Substitution: P_T = 100(1 + 0.36/2).",
        "Calculation: P_T = 100 × 1.18."
      ],
      answer: "Total transmitted power = 118 W."
    },
    {
      title: "Example 5: Calculate Modulation Index from Envelope",
      problem: "The maximum and minimum envelope amplitudes of an AM signal are 18 V and 6 V. Find the modulation index.",
      steps: [
        "Given: E_max = 18 V and E_min = 6 V.",
        "Formula: μ = (E_max − E_min)/(E_max + E_min).",
        "Substitution: μ = (18 − 6)/(18 + 6).",
        "Calculation: μ = 12/24."
      ],
      answer: "The modulation index is 0.5 or 50%."
    }
  ],
  practiceQuestions: [
    {
      question: "A message amplitude is 5 V and carrier amplitude is 20 V. Find the modulation index.",
      answer: "0.25 or 25%"
    },
    {
      question: "An AM system has a maximum message frequency of 6 kHz. Calculate the bandwidth.",
      answer: "12 kHz"
    },
    {
      question: "The carrier frequency is 1.2 MHz and message frequency is 10 kHz. Find both sideband frequencies.",
      answer: "USB = 1.21 MHz; LSB = 1.19 MHz"
    },
    {
      question: "Carrier power is 200 W and modulation index is 0.5. Calculate total transmitted power.",
      answer: "225 W"
    },
    {
      question: "An AM signal has E_max = 24 V and E_min = 8 V. Find its modulation index.",
      answer: "0.5 or 50%"
    }
  ]
};
