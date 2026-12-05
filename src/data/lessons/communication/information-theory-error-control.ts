export const informationTheoryErrorControlLesson = {
  id: "csn-5-4",
  title: "Information Theory and Error Control Coding",
  duration: "70–80 minutes",

  introduction:
    "Information Theory studies the measurement, representation, storage and reliable transmission of information. It provides mathematical methods for understanding uncertainty, data compression and communication channel capacity. Error Control Coding improves communication reliability by adding structured redundancy to transmitted data so that errors can be detected and, in some cases, corrected at the receiver.",

  objectives: [
    "Understand information theory and its importance in communication.",
    "Explain self-information and entropy.",
    "Calculate information content and average information.",
    "Understand information rate and source coding.",
    "Explain channel capacity and Shannon's theorem.",
    "Differentiate between source coding and channel coding.",
    "Understand redundancy and transmission errors.",
    "Explain error detection using parity and checksums.",
    "Understand cyclic redundancy check (CRC).",
    "Explain error correction using Hamming codes.",
    "Understand the relationship between Hamming distance and error control."
  ],

  sections: [
    {
      id: "information-introduction",
      title: "1. Introduction to Information Theory",
      paragraphs: [
        "Information Theory is a mathematical framework developed to study how information can be measured, encoded, compressed and transmitted reliably through communication systems.",
        "Claude Shannon established the mathematical foundations of modern information theory in his landmark work on communication theory.",
        "The theory explains how much information a message contains, how efficiently information can be represented and how reliably information can be transmitted through a communication channel.",
        "Information theory is used in data compression, digital communication, wireless networks, storage systems, multimedia transmission and error-control coding."
      ],
      points: [
        "Measures the information associated with events.",
        "Studies uncertainty in information sources.",
        "Provides theoretical limits for data compression.",
        "Determines communication channel capacity.",
        "Supports reliable data transmission using coding techniques."
      ]
    },

    {
      id: "self-information",
      title: "2. Self-Information",
      paragraphs: [
        "Self-information measures the amount of information obtained when a particular event occurs.",
        "An event that is highly predictable provides relatively little new information. An event that is less likely provides more information when it occurs.",
        "For an event with probability P(x), self-information is defined as the negative logarithm of its probability.",
        "The logarithm is commonly taken to base 2, so information is measured in bits.",
        "For example, an event with probability 1/2 carries one bit of self-information, while an event with probability 1/4 carries two bits."
      ],
      formula: [
        { label: "Self-information", expression: "I(x) = -\\\\log_2 P(x)" },
        { label: "Equivalent form", expression: "I(x) = \\\\log_2 \\\\frac{1}{P(x)}" }
      ],
      points: [
        "I(x) represents the information associated with event x.",
        "P(x) is the probability of the event.",
        "Information is measured in bits when logarithms use base 2.",
        "A lower event probability produces greater self-information.",
        "An event with probability 1 has zero self-information."
      ]
    },

    {
      id: "entropy",
      title: "3. Entropy of an Information Source",
      paragraphs: [
        "Entropy is the average information produced by a source. It measures the uncertainty associated with the possible outcomes of a random variable.",
        "If a source can generate several symbols with different probabilities, its entropy is calculated by multiplying the probability of each symbol by its self-information and adding the results.",
        "A source with equally likely outcomes generally has greater entropy than a source in which one outcome is highly likely and the remaining outcomes are rare, provided the number of possible outcomes is the same.",
        "For a discrete source with symbols X and probabilities P(x), entropy is expressed in bits per symbol when the logarithm is taken to base 2.",
        "Entropy is a fundamental concept in source coding because it establishes a theoretical lower bound on the average number of bits required for lossless representation under suitable coding conditions."
      ],
      formula: [
        { label: "Entropy", expression: "H(X) = -\\\\sum_{i=1}^{n} P(x_i)\\\\log_2 P(x_i)" },
        { label: "Maximum entropy for n equally likely symbols", expression: "H_{max} = \\\\log_2 n" }
      ],
      diagram: "entropy",
      points: [
        "H(X) is the average information per source symbol.",
        "P(xi) is the probability of symbol xi.",
        "The sum includes all possible source symbols.",
        "Entropy is measured in bits per symbol.",
        "For n equally likely symbols, maximum entropy is log2(n)."
      ]
    },

    {
      id: "entropy-properties",
      title: "4. Properties of Entropy",
      paragraphs: [
        "Entropy has several mathematical properties that help describe the uncertainty of an information source.",
        "Entropy is non-negative because event probabilities lie between zero and one. For a source with a single certain outcome, entropy is zero.",
        "For a source with n possible outcomes, entropy cannot exceed log2(n) bits per symbol. The maximum occurs when all outcomes are equally likely.",
        "Entropy depends on the probability distribution of the source rather than the physical meaning of the symbols.",
        "These properties are useful when comparing sources and determining possible compression efficiency."
      ],
      table: {
        headers: ["Property", "Explanation"],
        rows: [
          ["Non-negativity", "Entropy is greater than or equal to zero"],
          ["Certain event", "A source with one certain outcome has zero entropy"],
          ["Maximum entropy", "Occurs when all possible symbols are equally likely"],
          ["Dependence on probability", "Entropy depends on the source probability distribution"],
          ["Unit", "Bits per symbol when base-2 logarithms are used"]
        ]
      }
    },

    {
      id: "binary-entropy",
      title: "5. Binary Entropy",
      paragraphs: [
        "A binary source produces one of two possible symbols, commonly represented by 0 and 1.",
        "If the probability of symbol 1 is p, the probability of symbol 0 is 1-p.",
        "Binary entropy measures the average information generated by this source.",
        "When both symbols are equally likely, binary entropy reaches its maximum value of one bit per symbol. When one symbol becomes almost certain, the entropy approaches zero."
      ],
      formula: [
        { label: "Binary entropy function", expression: "H_b(p) = -p\\\\log_2 p -(1-p)\\\\log_2(1-p)" },
        { label: "Maximum binary entropy", expression: "H_b(0.5) = 1 \\\\text{ bit}" }
      ],
      diagram: "binary-entropy",
      points: [
        "p represents the probability of one binary symbol.",
        "1-p represents the probability of the other symbol.",
        "Entropy is maximum when p = 0.5.",
        "Entropy approaches zero when p approaches 0 or 1."
      ]
    },

    {
      id: "information-rate",
      title: "6. Information Rate",
      paragraphs: [
        "Information rate describes how much information is generated or transmitted during a unit of time.",
        "If a source generates symbols at a rate of r symbols per second and each symbol has average entropy H(X), the information rate is r multiplied by H(X).",
        "The result is commonly expressed in bits per second.",
        "Information rate is important in communication system design because the communication channel must support the rate at which useful information is produced."
      ],
      formula: [
        { label: "Information rate", expression: "R = rH(X)" }
      ],
      points: [
        "R is the average information rate in bits per second.",
        "r is the source symbol rate in symbols per second.",
        "H(X) is the entropy in bits per symbol."
      ]
    },

    {
      id: "source-coding",
      title: "7. Source Coding and Data Compression",
      paragraphs: [
        "Source coding is the process of representing source information using an efficient sequence of code symbols.",
        "The main objective of lossless source coding is to reduce the average number of bits required to represent information without losing the original data.",
        "Frequently occurring symbols can be assigned shorter codewords, while less frequent symbols can be assigned longer codewords.",
        "Huffman coding is a widely used variable-length source coding technique. It constructs a prefix code based on symbol probabilities.",
        "Run-Length Encoding (RLE) represents repeated sequences using a symbol and its repetition count. It is useful when data contains long runs of repeated values.",
        "Lossless compression preserves the original information exactly. Lossy compression reduces data size by allowing selected information to be discarded according to an application-specific quality requirement."
      ],
      diagram: "source-coding",
      table: {
        headers: ["Technique", "Approach", "Typical use"],
        rows: [
          ["Huffman coding", "Variable-length prefix codes", "Lossless data compression"],
          ["Run-Length Encoding", "Represents repeated symbols compactly", "Simple image and data compression"],
          ["Arithmetic coding", "Represents a sequence using an interval", "Advanced compression systems"],
          ["Lossless compression", "Preserves original data", "Text and program files"],
          ["Lossy compression", "Removes selected information", "Images, audio and video"]
        ]
      }
    },

    {
      id: "channel-introduction",
      title: "8. Communication Channel and Noise",
      paragraphs: [
        "A communication channel is the medium or system through which information travels from a transmitter to a receiver.",
        "A channel may be wired, optical or wireless. During transmission, the signal may be affected by noise, interference, attenuation and distortion.",
        "Noise is an unwanted disturbance that affects the received signal. Thermal noise, atmospheric noise and interference are examples of disturbances in communication systems.",
        "The receiver must recover the transmitted information from the received signal despite these channel impairments.",
        "Channel coding introduces controlled redundancy into the transmitted information so that the receiver can detect or correct certain transmission errors."
      ],
      diagram: "communication-channel",
      points: [
        "The transmitter prepares information for transmission.",
        "The channel carries the transmitted signal.",
        "Noise and interference may affect the signal.",
        "The receiver processes the received signal.",
        "Error-control methods improve the reliability of recovered information."
      ]
    },

    {
      id: "channel-capacity",
      title: "9. Channel Capacity",
      paragraphs: [
        "Channel capacity is the maximum theoretical information rate at which information can be transmitted reliably through a communication channel under a specified channel model.",
        "For an ideal band-limited additive white Gaussian noise channel, Shannon's capacity formula relates bandwidth and signal-to-noise ratio.",
        "Increasing bandwidth generally increases channel capacity. Increasing the signal-to-noise ratio also increases the theoretical capacity.",
        "The signal-to-noise ratio must be expressed as a linear power ratio in the Shannon capacity formula, not directly in decibels.",
        "Channel capacity provides a theoretical performance limit. Practical systems operate below this limit because of implementation constraints and coding limitations."
      ],
      formula: [
        { label: "Shannon channel capacity", expression: "C = B\\\\log_2\\\\left(1+\\\\frac{S}{N}\\\\right)" },
        { label: "Signal-to-noise ratio in decibels", expression: "\\\\mathrm{SNR}_{dB} = 10\\\\log_{10}\\\\left(\\\\frac{S}{N}\\\\right)" }
      ],
      points: [
        "C is channel capacity in bits per second.",
        "B is channel bandwidth in hertz.",
        "S is average signal power.",
        "N is average noise power over the same bandwidth.",
        "S/N is the linear signal-to-noise power ratio."
      ]
    },

    {
      id: "shannon-theorem",
      title: "10. Shannon's Channel Coding Theorem",
      paragraphs: [
        "Shannon's channel coding theorem establishes a fundamental limit on reliable communication over a noisy channel.",
        "For a channel with capacity C, reliable communication is theoretically possible at information rates below capacity, provided suitable coding is used and sufficiently long codewords are allowed.",
        "When the communication rate exceeds channel capacity, reliable communication with arbitrarily small error probability is not possible under the assumed channel model.",
        "The theorem does not provide a single practical code for every channel. Instead, it establishes the theoretical limit that practical coding systems attempt to approach.",
        "This result is fundamental to modern digital communication, including wireless networks, optical communication and satellite links."
      ],
      diagram: "capacity",
      points: [
        "Reliable communication is theoretically possible below channel capacity.",
        "The channel coding theorem gives a fundamental performance limit.",
        "Practical systems use error-control codes to approach the theoretical limit.",
        "The theorem depends on the assumed channel model and coding conditions."
      ]
    },

    {
      id: "source-channel-coding",
      title: "11. Source Coding versus Channel Coding",
      paragraphs: [
        "Source coding and channel coding perform different but complementary functions in a digital communication system.",
        "Source coding reduces unnecessary redundancy to represent information efficiently. Channel coding adds structured redundancy to help detect or correct errors introduced during transmission.",
        "A typical digital communication system first performs source encoding and then channel encoding before modulation and transmission.",
        "At the receiver, channel decoding is performed before source decoding so that the original information can be reconstructed."
      ],
      diagram: "coding-comparison",
      table: {
        headers: ["Feature", "Source coding", "Channel coding"],
        rows: [
          ["Main purpose", "Reduce representation redundancy", "Improve transmission reliability"],
          ["Operation", "Usually compresses data", "Adds controlled redundancy"],
          ["Primary concern", "Efficient representation", "Error detection and correction"],
          ["Examples", "Huffman coding and RLE", "Parity, CRC and Hamming codes"],
          ["Position", "Before channel coding", "After source coding"]
        ]
      }
    },

    {
      id: "transmission-errors",
      title: "12. Transmission Errors and Redundancy",
      paragraphs: [
        "A transmission error occurs when the received data differs from the transmitted data.",
        "In digital communication, a bit may be received incorrectly because of noise, interference, fading or other channel impairments.",
        "A single-bit error affects one bit position. A burst error affects a group of bits within a sequence, although not every bit in the affected span must necessarily be incorrect.",
        "Redundancy is additional information introduced into a transmitted codeword. Error-control systems use this redundancy to identify or correct certain errors.",
        "Error detection identifies that an error has occurred. Error correction attempts to determine the original transmitted data without requiring retransmission."
      ],
      diagram: "transmission-errors",
      table: {
        headers: ["Error type", "Description"],
        rows: [
          ["Single-bit error", "One bit changes from 0 to 1 or from 1 to 0"],
          ["Burst error", "Errors occur across a sequence of bit positions"],
          ["Random errors", "Errors occur at separate positions"],
          ["Detected error", "The receiver identifies an invalid codeword"],
          ["Corrected error", "The receiver recovers the original data within the code's correction capability"]
        ]
      }
    },

    {
      id: "parity",
      title: "13. Error Detection Using Parity",
      paragraphs: [
        "Parity is a simple error-detection technique that adds an extra bit to a group of data bits.",
        "In even parity, the parity bit is selected so that the total number of 1s in the transmitted codeword is even.",
        "In odd parity, the parity bit is selected so that the total number of 1s is odd.",
        "At the receiver, the parity is checked again. If the received parity does not match the expected condition, an error is detected.",
        "A simple parity bit detects any odd number of bit errors within the protected group, but it cannot detect every even number of bit errors. It does not identify the exact location of an error."
      ],
      diagram: "parity",
      table: {
        headers: ["Data bits", "Number of 1s", "Even parity bit", "Odd parity bit"],
        rows: [
          ["1011", "3", "1", "0"],
          ["1001", "2", "0", "1"],
          ["0000", "0", "0", "1"],
          ["1111", "4", "0", "1"]
        ]
      }
    },

    {
      id: "checksum",
      title: "14. Error Detection Using Checksum",
      paragraphs: [
        "A checksum is an error-detection value calculated from a block of data and transmitted along with the data.",
        "At the sender, the data is divided into fixed-size words and combined using a defined arithmetic operation. The resulting checksum is included with the transmitted information.",
        "At the receiver, the same operation is performed on the received data and the checksum. The result is checked against the expected value.",
        "A mismatch indicates that the received data may have been corrupted.",
        "Checksums are used in several communication protocols and data integrity mechanisms. Their ability to detect errors depends on the checksum algorithm and the error pattern."
      ],
      diagram: "checksum",
      points: [
        "Divide the data into fixed-size words.",
        "Calculate the checksum using the defined algorithm.",
        "Transmit the data together with the checksum.",
        "Recalculate or verify the checksum at the receiver.",
        "A mismatch indicates a possible transmission error."
      ]
    },

    {
      id: "crc",
      title: "15. Cyclic Redundancy Check (CRC)",
      paragraphs: [
        "Cyclic Redundancy Check is an error-detection technique based on polynomial arithmetic over binary data.",
        "The sender treats the data bits as a polynomial over the binary field GF(2). The data is processed using a predefined generator polynomial.",
        "The sender appends the required number of zeros to the data and performs modulo-2 division using the generator polynomial. The remainder is called the CRC value.",
        "The CRC remainder is appended to the original data to form the transmitted codeword.",
        "The receiver performs the corresponding division on the received codeword. A zero remainder indicates that the codeword passes the CRC check, while a nonzero remainder indicates a detected error.",
        "CRC is widely used in communication protocols and storage systems because it provides strong detection of many common error patterns. CRC is an error-detection method, not an error-correction method."
      ],
      diagram: "crc",
      table: {
        headers: ["Stage", "Operation"],
        rows: [
          ["Generator selection", "Select a predefined generator polynomial"],
          ["Data preparation", "Append the required zero bits"],
          ["Modulo-2 division", "Divide using XOR-based binary polynomial division"],
          ["Remainder", "Obtain the CRC bits"],
          ["Codeword", "Append the CRC remainder to the original data"],
          ["Receiver verification", "Divide the received codeword and inspect the remainder"]
        ]
      }
    },

    {
      id: "error-correction",
      title: "16. Error Correction and Hamming Distance",
      paragraphs: [
        "Error correction is the process of recovering the original transmitted data when some bits have been corrupted during transmission.",
        "A codeword is a valid sequence of bits generated by an encoding system. Error-correcting codes introduce redundancy so that valid codewords can be distinguished from corrupted sequences.",
        "Hamming distance between two equal-length binary sequences is the number of bit positions in which they differ.",
        "The minimum Hamming distance of a code is the smallest Hamming distance between any two distinct valid codewords.",
        "A code with minimum distance dmin can detect up to dmin - 1 bit errors and correct up to floor((dmin - 1)/2) bit errors under the standard nearest-codeword model."
      ],
      formula: [
        { label: "Hamming distance", expression: "d_H(x,y) = \\\\sum_i [x_i \\\\ne y_i]" },
        { label: "Maximum detectable errors", expression: "e_{detect} = d_{min}-1" },
        { label: "Maximum correctable errors", expression: "e_{correct} = \\\\left\\\\lfloor\\\\frac{d_{min}-1}{2}\\\\right\\\\rfloor" }
      ],
      diagram: "hamming-distance",
      points: [
        "Hamming distance counts differing bit positions.",
        "Minimum distance determines the error-control capability.",
        "A larger minimum distance provides stronger error detection or correction capability.",
        "Detection and correction capabilities depend on the code structure and decoding method."
      ]
    },

    {
      id: "hamming-code",
      title: "17. Hamming Code",
      paragraphs: [
        "Hamming code is a family of linear error-correcting codes developed by Richard Hamming.",
        "A Hamming code introduces parity bits at selected positions so that single-bit errors can be identified and corrected.",
        "In a conventional Hamming code, parity bits are placed at positions that are powers of two, such as 1, 2, 4 and 8.",
        "Each parity bit checks a selected group of bit positions. At the receiver, the parity-check results form a syndrome that identifies the position of a single-bit error in a standard Hamming code.",
        "A standard Hamming code has minimum distance 3 and can correct one bit error. Extended Hamming codes add an overall parity bit and can provide single-error correction and double-error detection under the appropriate decoding scheme."
      ],
      diagram: "hamming-code",
      table: {
        headers: ["Parity bit position", "Positions checked"],
        rows: [
          ["P1 at position 1", "1, 3, 5, 7, 9, 11, ..."],
          ["P2 at position 2", "2, 3, 6, 7, 10, 11, ..."],
          ["P4 at position 4", "4, 5, 6, 7, 12, 13, 14, 15, ..."],
          ["P8 at position 8", "8 through 15, 24 through 31, ..."]
        ]
      }
    },

    {
      id: "applications",
      title: "18. Applications of Information Theory and Error Control Coding",
      paragraphs: [
        "Information theory and error-control coding are essential in modern digital communication and data storage.",
        "Source coding techniques reduce the size of images, audio, video and other data. Channel coding protects transmitted information against errors caused by noisy communication channels.",
        "Wireless communication systems use error-control coding to improve reliability under fading and interference.",
        "Optical fiber systems use coding and signal processing to support reliable high-speed data transmission.",
        "Satellite communication uses error-control coding to improve the reliability of signals transmitted over long distances.",
        "Storage devices and data networks also use error-detection and correction techniques to protect stored and transmitted information."
      ],
      table: {
        headers: ["Application", "Role of information theory or coding"],
        rows: [
          ["Mobile communication", "Error correction over noisy wireless channels"],
          ["Satellite communication", "Improves reliability over long communication links"],
          ["Optical communication", "Supports reliable high-speed data transfer"],
          ["Image and video compression", "Reduces storage and transmission requirements"],
          ["Computer networks", "Detects corrupted data during transmission"],
          ["Digital storage", "Detects and corrects errors in stored information"],
          ["Multimedia streaming", "Balances compression and transmission reliability"]
        ]
      }
    }
  ],

  workedExamples: [
    {
      title: "Example 1: Calculate self-information",
      problem: "An event has a probability of 1/8. Calculate its self-information.",
      steps: [
        "Given: P(x) = 1/8.",
        "Self-information: I(x) = -log2 P(x).",
        "I(x) = -log2(1/8).",
        "Since 1/8 = 2^-3, I(x) = 3 bits."
      ],
      answer: "The self-information is 3 bits."
    },
    {
      title: "Example 2: Calculate entropy of an equally likely binary source",
      problem: "A binary source produces 0 and 1 with equal probabilities. Calculate its entropy.",
      steps: [
        "P(0) = 0.5 and P(1) = 0.5.",
        "H(X) = -Σ P(x)log2 P(x).",
        "H(X) = -0.5log2(0.5) - 0.5log2(0.5).",
        "H(X) = 0.5 + 0.5 = 1 bit per symbol."
      ],
      answer: "The entropy is 1 bit per symbol."
    },
    {
      title: "Example 3: Calculate binary entropy",
      problem: "A binary source has P(1) = 0.25 and P(0) = 0.75. Calculate its entropy approximately.",
      steps: [
        "H(X) = -0.25log2(0.25) - 0.75log2(0.75).",
        "log2(0.25) = -2.",
        "log2(0.75) is approximately -0.415.",
        "H(X) = 0.5 + 0.311.",
        "H(X) is approximately 0.811 bits per symbol."
      ],
      answer: "The entropy is approximately 0.811 bits per symbol."
    },
    {
      title: "Example 4: Calculate information rate",
      problem: "A source generates 1000 symbols per second. Each symbol has an average entropy of 2 bits. Calculate the information rate.",
      steps: [
        "Symbol rate r = 1000 symbols/s.",
        "Entropy H(X) = 2 bits/symbol.",
        "Information rate R = rH(X).",
        "R = 1000 × 2 = 2000 bits/s."
      ],
      answer: "The information rate is 2000 bits/s or 2 kbps."
    },
    {
      title: "Example 5: Calculate Shannon channel capacity",
      problem: "A communication channel has a bandwidth of 3000 Hz and a linear signal-to-noise ratio of 15. Calculate its theoretical channel capacity.",
      steps: [
        "Given: B = 3000 Hz and S/N = 15.",
        "C = B log2(1 + S/N).",
        "C = 3000 log2(16).",
        "Since log2(16) = 4, C = 3000 × 4.",
        "C = 12000 bits/s."
      ],
      answer: "The theoretical channel capacity is 12 kbps."
    },
    {
      title: "Example 6: Calculate error detection and correction capability",
      problem: "A code has minimum Hamming distance 5. Find its maximum guaranteed error detection and correction capabilities.",
      steps: [
        "Given: dmin = 5.",
        "Maximum detectable errors = dmin - 1 = 5 - 1 = 4.",
        "Maximum correctable errors = floor((dmin - 1)/2).",
        "Maximum correctable errors = floor(4/2) = 2."
      ],
      answer: "The code can detect up to 4 errors and correct up to 2 errors under the standard model."
    },
    {
      title: "Example 7: Determine the parity bit",
      problem: "Find the even parity bit for data 101101.",
      steps: [
        "Count the number of 1s in 101101.",
        "There are four 1s.",
        "Four is already an even number.",
        "Therefore, the even parity bit is 0."
      ],
      answer: "The even parity bit is 0."
    }
  ],

  quickRevision: [
    "Information theory studies information measurement, encoding and reliable communication.",
    "Self-information measures the information associated with an event.",
    "Self-information is I(x) = -log2 P(x).",
    "Entropy measures average information or uncertainty.",
    "Entropy is H(X) = -ΣP(x)log2P(x).",
    "Maximum entropy for n equally likely symbols is log2(n).",
    "A binary source has maximum entropy of one bit per symbol.",
    "Information rate is R = rH(X).",
    "Source coding reduces representation redundancy.",
    "Huffman coding is a variable-length prefix coding technique.",
    "Channel capacity is the maximum theoretical reliable information rate.",
    "Shannon capacity is C = B log2(1 + S/N).",
    "S/N must be a linear ratio in the capacity equation.",
    "Source coding compresses information; channel coding adds redundancy.",
    "Transmission errors may be single-bit or burst errors.",
    "Parity provides simple error detection.",
    "Checksums verify data using a calculated value.",
    "CRC uses modulo-2 polynomial division.",
    "Hamming distance counts differing bit positions.",
    "Minimum distance determines error detection and correction capability.",
    "A standard Hamming code corrects one bit error.",
    "Extended Hamming codes can support single-error correction and double-error detection."
  ],

  importantQuestions: [
    "Define information theory and explain its importance in communication systems.",
    "Define self-information and derive its mathematical expression.",
    "Explain entropy and derive the entropy formula.",
    "Discuss the important properties of entropy.",
    "Explain binary entropy with a suitable example.",
    "Define information rate and derive its expression.",
    "Explain source coding and different compression techniques.",
    "Define channel capacity and derive Shannon's channel capacity formula.",
    "State and explain Shannon's channel coding theorem.",
    "Differentiate between source coding and channel coding.",
    "Explain transmission errors and the role of redundancy.",
    "Explain even parity and odd parity with examples.",
    "Describe checksum-based error detection.",
    "Explain the working of Cyclic Redundancy Check.",
    "Define Hamming distance and explain its importance.",
    "Explain Hamming code and its error-correction capability.",
    "Differentiate between error detection and error correction.",
    "Discuss applications of information theory and error-control coding.",
    "Solve numerical problems based on self-information, entropy and channel capacity."
  ]
};
