export const antennaFundamentalsLesson = {
  id: "csn-3-2",
  title: "Antenna Fundamentals and Parameters",
  duration: "50–60 minutes",

  introduction:
    "An antenna is a device that converts electrical signals into electromagnetic waves during transmission and converts received electromagnetic waves into electrical signals during reception. Antennas are essential components of wireless communication, broadcasting, radar, satellite communication and navigation systems.",

  objectives: [
    "Understand the basic definition and working principle of an antenna.",
    "Explain the transmitting and receiving functions of antennas.",
    "Understand antenna radiation patterns and their types.",
    "Explain radiation intensity, directivity and gain.",
    "Understand beamwidth, bandwidth and antenna efficiency.",
    "Explain input impedance, VSWR and return loss.",
    "Understand antenna polarization and radiation resistance.",
    "Identify important antenna parameters and their applications."
  ],

  sections: [
    {
      id: "introduction",
      title: "1. Introduction to Antennas",
      paragraphs: [
        "An antenna is a conducting structure designed to transmit or receive electromagnetic waves. It acts as a transition device between a guided electromagnetic wave in a transmission line or waveguide and a freely propagating electromagnetic wave in space.",
        "During transmission, an antenna converts electrical energy supplied by a transmitter into electromagnetic radiation. During reception, it captures electromagnetic energy and produces an electrical signal that can be processed by a receiver.",
        "The physical dimensions and design of an antenna depend on its operating frequency, wavelength, radiation requirements and application."
      ],
      points: [
        "Converts electrical energy into electromagnetic radiation during transmission.",
        "Converts received electromagnetic energy into electrical signals during reception.",
        "Provides coupling between a transmission line and free space.",
        "Determines the direction and distribution of radiated energy.",
        "Used in broadcasting, mobile communication, radar and satellite systems."
      ]
    },
    {
      id: "working",
      title: "2. Working Principle of an Antenna",
      paragraphs: [
        "When an alternating current flows through an antenna conductor, electric charges accelerate and produce time-varying electric and magnetic fields. These fields combine to form electromagnetic waves that propagate away from the antenna.",
        "During reception, an incoming electromagnetic wave produces a time-varying voltage and current in the antenna conductor. The resulting electrical signal is delivered to the receiver.",
        "The transmitting and receiving operations are governed by electromagnetic principles. Under corresponding conditions, the same antenna can be used for both transmission and reception."
      ],
      points: [
        "An alternating electrical signal excites the transmitting antenna.",
        "Accelerating charges produce time-varying electromagnetic fields.",
        "The electromagnetic wave propagates through the surrounding medium.",
        "A receiving antenna interacts with the incoming electromagnetic wave.",
        "The induced electrical signal is transferred to the receiver."
      ]
    },
    {
      id: "radiation",
      title: "3. Antenna Radiation and Radiation Pattern",
      paragraphs: [
        "Antenna radiation describes how electromagnetic energy is distributed in different directions around an antenna.",
        "A radiation pattern is a graphical representation of the radiation properties of an antenna as a function of direction. It is commonly plotted in the far-field region.",
        "Radiation patterns may represent field strength, power density or gain. They are often displayed using polar plots or three-dimensional representations."
      ],
      points: [
        "Main lobe: the lobe containing the direction of maximum radiation.",
        "Side lobes: smaller lobes outside the main lobe.",
        "Back lobe: radiation in the direction opposite to the main beam.",
        "Null: a direction in which the radiation level is very small or ideally zero.",
        "Beam direction: the direction of maximum radiation."
      ]
    },
    {
      id: "pattern-types",
      title: "4. Types of Radiation Patterns",
      paragraphs: [
        "Antenna radiation patterns are commonly classified according to how radiation is distributed in space.",
        "An isotropic radiator is an ideal reference source that radiates equally in all directions. It is a theoretical model rather than a practical antenna.",
        "An omnidirectional antenna has approximately uniform radiation in one plane, usually the horizontal plane, while its radiation may vary in the vertical plane.",
        "A directional antenna concentrates radiation in selected directions and is useful when communication is required over a particular path."
      ],
      table: {
        headers: ["Pattern type", "Description", "Typical application"],
        rows: [
          ["Isotropic", "Ideal equal radiation in all directions.", "Reference for antenna gain."],
          ["Omnidirectional", "Approximately uniform radiation in one plane.", "Mobile and broadcast coverage."],
          ["Directional", "Concentrates radiation toward selected directions.", "Point-to-point communication and radar."]
        ]
      }
    },
    {
      id: "radiation-intensity",
      title: "5. Radiation Intensity",
      paragraphs: [
        "Radiation intensity is the power radiated by an antenna per unit solid angle in a particular direction.",
        "It describes how strongly an antenna radiates in a particular direction and is measured in watts per steradian.",
        "Radiation intensity is related to the far-field power density and the square of the distance from the antenna."
      ],
      formulas: [
        {
          name: "Radiation intensity",
          expression: "U=r^2 S_r",
          explanation: "For a far-field observation, U is radiation intensity and S_r is the radial power density."
        },
        {
          name: "Total radiated power",
          expression: "P_{rad}=\\int_{4\\pi}U\\,d\\Omega",
          explanation: "Total radiated power is obtained by integrating radiation intensity over the full sphere."
        }
      ]
    },
    {
      id: "directivity",
      title: "6. Antenna Directivity",
      paragraphs: [
        "Directivity describes how strongly an antenna concentrates its radiation in a particular direction compared with an isotropic radiator having the same total radiated power.",
        "An antenna with high directivity concentrates energy into a smaller angular region. An antenna with low directivity distributes energy over a wider region.",
        "Directivity depends on the shape of the radiation pattern and does not by itself include losses caused by antenna resistance or imperfect materials."
      ],
      formulas: [
        {
          name: "Directivity in a given direction",
          expression: "D=\\frac{4\\pi U}{P_{rad}}",
          explanation: "U is radiation intensity in the selected direction and P_rad is total radiated power."
        },
        {
          name: "Maximum directivity",
          expression: "D_{max}=\\frac{4\\pi U_{max}}{P_{rad}}",
          explanation: "Uses the maximum radiation intensity."
        }
      ],
      points: [
        "Directivity is a dimensionless ratio.",
        "It is commonly expressed in dBi relative to an isotropic radiator.",
        "Higher directivity generally indicates a narrower main radiation beam.",
        "Directivity does not include antenna losses."
      ]
    },
    {
      id: "gain",
      title: "7. Antenna Gain",
      paragraphs: [
        "Antenna gain describes the ability of an antenna to direct accepted input power into a particular direction compared with a reference antenna.",
        "Gain accounts for radiation efficiency as well as the directional concentration of radiation.",
        "Gain is commonly expressed in dBi when the reference is an isotropic radiator or in dBd when the reference is a half-wave dipole."
      ],
      formulas: [
        {
          name: "Gain and directivity",
          expression: "G=\\eta D",
          explanation: "For the usual radiation-efficiency definition, gain equals radiation efficiency multiplied by directivity."
        },
        {
          name: "Gain in decibels relative to isotropic",
          expression: "G_{dBi}=10\\log_{10}(G)",
          explanation: "G is the linear gain ratio."
        },
        {
          name: "Relationship between dBi and dBd",
          expression: "G_{dBi}\\approx G_{dBd}+2.15",
          explanation: "The reference half-wave dipole has approximately 2.15 dB gain relative to an isotropic radiator in free space."
        }
      ]
    },
    {
      id: "beamwidth",
      title: "8. Beamwidth",
      paragraphs: [
        "Beamwidth describes the angular width of an antenna's radiation pattern.",
        "The Half-Power Beamwidth (HPBW) is the angle between the two directions on either side of the main beam where the radiation power falls to half its maximum value.",
        "The half-power level corresponds to approximately −3 dB relative to the maximum power level."
      ],
      points: [
        "HPBW is measured in degrees or radians.",
        "A narrow beamwidth indicates a more concentrated radiation pattern.",
        "A wide beamwidth provides coverage over a larger angular region.",
        "Beamwidth is important in antenna selection and coverage planning."
      ]
    },
    {
      id: "bandwidth",
      title: "9. Antenna Bandwidth",
      paragraphs: [
        "Antenna bandwidth is the range of frequencies over which an antenna satisfies specified performance requirements.",
        "Performance requirements may include impedance matching, VSWR, gain, radiation pattern and efficiency.",
        "A wideband antenna can operate over a broad frequency range, while a narrowband antenna is designed for a relatively small frequency range."
      ],
      formulas: [
        {
          name: "Absolute bandwidth",
          expression: "BW=f_H-f_L",
          explanation: "f_H is the upper operating frequency and f_L is the lower operating frequency."
        },
        {
          name: "Fractional bandwidth",
          expression: "FBW=\\frac{f_H-f_L}{f_c}\\times100\\%",
          explanation: "f_c is the chosen centre frequency, often the arithmetic midpoint for a simple band."
        }
      ]
    },
    {
      id: "efficiency",
      title: "10. Antenna Efficiency",
      paragraphs: [
        "Antenna efficiency describes how effectively an antenna converts accepted input power into radiated electromagnetic power.",
        "Some input power is lost due to conductor resistance, dielectric losses and other practical effects. These losses reduce radiation efficiency.",
        "Radiation efficiency is different from total antenna efficiency, which may also account for impedance mismatch."
      ],
      formulas: [
        {
          name: "Radiation efficiency",
          expression: "\\eta_r=\\frac{P_{rad}}{P_{accepted}}",
          explanation: "P_rad is radiated power and P_accepted is the power accepted by the antenna."
        },
        {
          name: "Total efficiency",
          expression: "\\eta_{total}=\\eta_{mismatch}\\eta_r",
          explanation: "Total efficiency includes both mismatch efficiency and radiation efficiency."
        }
      ]
    },
    {
      id: "impedance",
      title: "11. Antenna Input Impedance",
      paragraphs: [
        "Antenna input impedance is the impedance presented by the antenna at its feed point. It is generally represented as a complex quantity containing resistance and reactance.",
        "The resistive part includes radiation resistance and loss resistance. Radiation resistance represents the power carried away by electromagnetic radiation, while loss resistance represents power dissipated as heat or other losses.",
        "Proper impedance matching between the transmission line and antenna reduces reflections and improves power transfer."
      ],
      formulas: [
        {
          name: "Input impedance",
          expression: "Z_{in}=R_{in}+jX_{in}",
          explanation: "R_in is input resistance and X_in is input reactance."
        },
        {
          name: "Input resistance",
          expression: "R_{in}=R_r+R_l",
          explanation: "In a simplified equivalent model, radiation resistance and loss resistance contribute to input resistance."
        }
      ]
    },
    {
      id: "vswr",
      title: "12. VSWR and Impedance Matching",
      paragraphs: [
        "Voltage Standing Wave Ratio (VSWR) indicates the degree of impedance mismatch between a transmission line and its load.",
        "When the antenna impedance is not matched to the characteristic impedance of the transmission line, some incident power is reflected back toward the source.",
        "A VSWR of 1:1 represents an ideal matched condition. Larger VSWR values indicate greater mismatch."
      ],
      formulas: [
        {
          name: "Voltage Standing Wave Ratio",
          expression: "VSWR=\\frac{1+|\\Gamma|}{1-|\\Gamma|}",
          explanation: "Γ is the voltage reflection coefficient."
        },
        {
          name: "Reflection coefficient",
          expression: "\\Gamma=\\frac{Z_L-Z_0}{Z_L+Z_0}",
          explanation: "Z_L is load impedance and Z_0 is transmission-line characteristic impedance."
        }
      ]
    },
    {
      id: "return-loss",
      title: "13. Return Loss",
      paragraphs: [
        "Return loss measures the amount of reflected signal power relative to incident signal power. It is commonly used to evaluate antenna impedance matching.",
        "A higher positive return-loss value generally indicates a smaller reflected signal and better impedance matching.",
        "Return loss and VSWR are related through the magnitude of the reflection coefficient."
      ],
      formulas: [
        {
          name: "Return loss",
          expression: "RL=-20\\log_{10}|\\Gamma|",
          explanation: "Return loss is expressed in decibels."
        },
        {
          name: "Reflected power ratio",
          expression: "\\frac{P_{reflected}}{P_{incident}}=|\\Gamma|^2",
          explanation: "The reflected power fraction equals the square of the reflection-coefficient magnitude."
        }
      ]
    },
    {
      id: "polarization",
      title: "14. Antenna Polarization",
      paragraphs: [
        "Antenna polarization describes the polarization of the electromagnetic wave radiated by the antenna in a specified direction.",
        "It is determined by the orientation and time variation of the electric-field vector.",
        "The transmitting and receiving antennas should have compatible polarization to reduce polarization mismatch loss."
      ],
      points: [
        "Vertical linear polarization.",
        "Horizontal linear polarization.",
        "Circular polarization.",
        "Elliptical polarization.",
        "Polarization matching is important in satellite and terrestrial communication."
      ]
    },
    {
      id: "near-far-field",
      title: "15. Near-Field and Far-Field Regions",
      paragraphs: [
        "The electromagnetic field around an antenna is commonly divided into near-field and far-field regions.",
        "The near-field region is close to the antenna, where reactive and radiating field components may be important. Field behaviour can be complex and strongly dependent on distance and geometry.",
        "In the far-field region, the angular field pattern becomes approximately independent of distance, and the fields have the characteristics of a radiating electromagnetic wave.",
        "Antenna radiation patterns and gain are normally specified using far-field measurements or suitable far-field approximations."
      ],
      points: [
        "Reactive near-field: very close to the antenna, where stored energy is significant.",
        "Radiating near-field: radiation is present, but the angular field distribution can depend on distance.",
        "Far-field: the radiation pattern is approximately independent of distance.",
        "Measurement distance must be selected according to antenna size and operating wavelength."
      ]
    },
    {
      id: "parameters",
      title: "16. Summary of Important Antenna Parameters",
      table: {
        headers: ["Parameter", "Meaning", "Typical unit"],
        rows: [
          ["Radiation pattern", "Directional distribution of radiation.", "Polar or 3D plot"],
          ["Radiation intensity", "Radiated power per unit solid angle.", "W/sr"],
          ["Directivity", "Concentration relative to an isotropic radiator.", "Ratio or dBi"],
          ["Gain", "Directional radiation performance including efficiency.", "Ratio, dBi or dBd"],
          ["Beamwidth", "Angular width of the main beam.", "Degree"],
          ["Bandwidth", "Frequency range meeting performance requirements.", "Hz"],
          ["Efficiency", "Ratio of radiated power to accepted power.", "Percentage"],
          ["Input impedance", "Impedance at the antenna feed point.", "Ohm"],
          ["VSWR", "Measure of standing-wave mismatch.", "Ratio"],
          ["Return loss", "Measure of reflected power relative to incident power.", "dB"],
          ["Polarization", "Orientation and variation of the electric field.", "Type"],
          ["Front-to-back ratio", "Comparison of forward and backward radiation.", "dB"]
        ]
      }
    },
    {
      id: "applications",
      title: "17. Applications of Antenna Parameters",
      points: [
        "Radiation pattern is used to determine coverage direction.",
        "Gain and directivity are important in long-distance communication links.",
        "Beamwidth helps in selecting antennas for radar and point-to-point links.",
        "Bandwidth determines the frequency range of operation.",
        "VSWR and return loss are used to assess impedance matching.",
        "Polarization is important in satellite and mobile communication.",
        "Efficiency helps evaluate antenna power performance.",
        "Front-to-back ratio is useful when unwanted rear radiation must be limited."
      ]
    }
  ],

  solvedExamples: [
    {
      title: "Example 1: Calculate Antenna Wavelength",
      problem: "An antenna operates at 300 MHz. Calculate its free-space wavelength.",
      steps: [
        "Given: f = 300 × 10⁶ Hz.",
        "Formula: λ = c / f.",
        "Substitute: λ = (3 × 10⁸) / (300 × 10⁶).",
        "Therefore, λ = 1 m."
      ],
      answer: "Wavelength = 1 metre."
    },
    {
      title: "Example 2: Calculate Antenna Gain",
      problem: "An antenna has directivity 10 and radiation efficiency 80%. Calculate its gain in linear form.",
      steps: [
        "Given: D = 10 and η = 0.8.",
        "Formula: G = ηD.",
        "Substitute: G = 0.8 × 10.",
        "Therefore, G = 8."
      ],
      answer: "Antenna gain = 8 (linear ratio)."
    },
    {
      title: "Example 3: Calculate Gain in dBi",
      problem: "An antenna has a linear gain of 10. Calculate its gain in dBi.",
      steps: [
        "Formula: G(dBi) = 10 log₁₀(G).",
        "Substitute: G(dBi) = 10 log₁₀(10).",
        "Since log₁₀(10) = 1."
      ],
      answer: "Gain = 10 dBi."
    },
    {
      title: "Example 4: Calculate Bandwidth",
      problem: "An antenna operates between 900 MHz and 1000 MHz. Calculate its absolute bandwidth.",
      steps: [
        "Upper frequency = 1000 MHz.",
        "Lower frequency = 900 MHz.",
        "Bandwidth = fH − fL.",
        "Bandwidth = 1000 − 900."
      ],
      answer: "Absolute bandwidth = 100 MHz."
    },
    {
      title: "Example 5: Calculate VSWR",
      problem: "An antenna system has a reflection coefficient magnitude of 0.2. Calculate VSWR.",
      steps: [
        "Given: |Γ| = 0.2.",
        "Formula: VSWR = (1 + |Γ|) / (1 − |Γ|).",
        "Substitute: VSWR = 1.2 / 0.8."
      ],
      answer: "VSWR = 1.5:1."
    },
    {
      title: "Example 6: Calculate Return Loss",
      problem: "The magnitude of the reflection coefficient is 0.1. Calculate return loss.",
      steps: [
        "Given: |Γ| = 0.1.",
        "Formula: RL = −20 log₁₀|Γ|.",
        "Substitute: RL = −20 log₁₀(0.1).",
        "Since log₁₀(0.1) = −1."
      ],
      answer: "Return loss = 20 dB."
    }
  ],

  practiceQuestions: [
    { question: "What is the main function of an antenna?", answer: "To convert electrical signals into electromagnetic waves and vice versa." },
    { question: "What is an isotropic radiator?", answer: "An ideal source that radiates equally in all directions." },
    { question: "What does directivity measure?", answer: "The concentration of radiation in a direction relative to an isotropic radiator." },
    { question: "What is antenna gain?", answer: "Directional radiation performance that includes antenna efficiency." },
    { question: "What is HPBW?", answer: "Half-Power Beamwidth, the angular width between the two half-power points of the main beam." },
    { question: "What does VSWR indicate?", answer: "The degree of impedance mismatch on a transmission line." },
    { question: "What is the ideal VSWR for a matched system?", answer: "1:1." },
    { question: "What does a high return-loss value generally indicate?", answer: "Low reflected power and good impedance matching." },
    { question: "What is antenna bandwidth?", answer: "The frequency range over which the antenna meets specified performance requirements." },
    { question: "What is polarization?", answer: "The orientation and time variation of the electric-field vector." }
  ],

  quickRevision: [
    "An antenna converts electrical energy into electromagnetic radiation and vice versa.",
    "A radiation pattern shows how radiation varies with direction.",
    "Main lobes, side lobes, back lobes and nulls describe pattern features.",
    "An isotropic radiator is an ideal reference source.",
    "Radiation intensity is measured in watts per steradian.",
    "Directivity describes directional concentration of radiation.",
    "Gain includes antenna radiation efficiency.",
    "HPBW is the angular width between half-power points.",
    "Bandwidth is the operating frequency range.",
    "Radiation efficiency compares radiated power with accepted power.",
    "Input impedance contains resistance and reactance.",
    "VSWR indicates impedance mismatch.",
    "Return loss measures reflected signal level.",
    "Polarization describes electric-field orientation.",
    "Far-field measurements are used to characterise antenna radiation patterns."
  ],

  importantQuestions: [
    "Define an antenna and explain its working principle.",
    "Explain the radiation mechanism of an antenna.",
    "What is a radiation pattern? Explain its important features.",
    "Compare isotropic, omnidirectional and directional radiation patterns.",
    "Define radiation intensity and derive its relationship with radiated power.",
    "Explain antenna directivity and gain with equations.",
    "Differentiate between directivity and gain.",
    "Define beamwidth and explain Half-Power Beamwidth.",
    "Explain antenna bandwidth and fractional bandwidth.",
    "Define antenna efficiency and derive the relationship between gain and directivity.",
    "Explain antenna input impedance and radiation resistance.",
    "Define VSWR and derive its relationship with reflection coefficient.",
    "Explain return loss and its relationship with reflected power.",
    "Explain different types of antenna polarization.",
    "Differentiate between near-field and far-field regions.",
    "Solve numerical problems based on antenna gain, bandwidth, VSWR and return loss."
  ]
};
