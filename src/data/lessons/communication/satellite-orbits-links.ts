export const satelliteOrbitsLinksLesson = {
  id: "csn-4-2",
  title: "Satellite Orbits and Link Systems",
  duration: "55–65 minutes",

  introduction:
    "Satellite orbit selection determines the coverage area, propagation delay, visibility period and communication characteristics of a satellite system. Satellite link systems connect earth stations through uplink and downlink paths while maintaining sufficient signal quality for reliable communication.",

  objectives: [
    "Understand the meaning and characteristics of satellite orbits.",
    "Differentiate GEO, MEO and LEO satellites.",
    "Understand orbital altitude, period and inclination.",
    "Explain satellite coverage and footprint.",
    "Understand the basic satellite communication link.",
    "Explain free-space path loss and link budget parameters.",
    "Understand uplink and downlink performance.",
    "Solve basic satellite orbit and link calculations."
  ],

  sections: [
    {
      id: "orbit-introduction",
      title: "1. Introduction to Satellite Orbits",
      paragraphs: [
        "A satellite orbit is the path followed by a satellite around the Earth due to gravitational attraction and its orbital velocity.",
        "The orbit determines the satellite's altitude, orbital period, coverage area and the time for which it remains visible to a particular earth station.",
        "Satellite communication systems use different orbital configurations depending on their applications. Common orbit categories include Geostationary Earth Orbit (GEO), Medium Earth Orbit (MEO) and Low Earth Orbit (LEO).",
        "The selection of an orbit involves balancing coverage, latency, satellite count, launch cost, ground infrastructure and service requirements."
      ],
      points: [
        "Orbit is the path followed by a satellite around Earth.",
        "Altitude is the height of a satellite above Earth's surface.",
        "Orbital period is the time required to complete one revolution.",
        "Inclination is the angle between the orbital plane and the Earth's equatorial plane.",
        "Orbital selection affects coverage and communication delay."
      ]
    },

    {
      id: "geo",
      title: "2. Geostationary Earth Orbit (GEO)",
      paragraphs: [
        "A Geostationary Earth Orbit satellite revolves around the Earth in a circular equatorial orbit with the same angular velocity as the Earth's rotation.",
        "Its orbital period is approximately 24 hours, more precisely one sidereal day of about 23 hours and 56 minutes. As a result, the satellite appears nearly stationary relative to an observer on the Earth's surface.",
        "The nominal altitude of a geostationary satellite is approximately 35,786 km above the equator.",
        "A GEO satellite can provide continuous coverage over a large region. Three suitably positioned GEO satellites can provide coverage over most of the inhabited world, although polar regions have limited visibility.",
        "GEO satellites are commonly used for television broadcasting, weather observation and fixed satellite communication. Their large distance introduces significant propagation delay."
      ],
      diagram: "geo",
      points: [
        "Altitude: approximately 35,786 km.",
        "Orbital period: approximately 23 hours and 56 minutes.",
        "Appears stationary relative to the Earth's surface.",
        "Provides wide geographical coverage.",
        "Experiences relatively high propagation delay.",
        "Requires accurate orbital positioning and station keeping."
      ]
    },

    {
      id: "meo",
      title: "3. Medium Earth Orbit (MEO)",
      paragraphs: [
        "Medium Earth Orbit satellites operate between Low Earth Orbit and Geostationary Earth Orbit.",
        "Their altitude is generally between approximately 2,000 km and 35,786 km. The exact orbital altitude depends on the application.",
        "MEO satellites have shorter propagation delays than GEO satellites because they are closer to Earth. However, their orbital movement means that they do not remain fixed over one geographical location.",
        "MEO systems are used in satellite navigation and selected communication services. Navigation satellite constellations commonly operate in MEO."
      ],
      points: [
        "Altitude: approximately 2,000 km to 35,786 km.",
        "Orbital period is shorter than GEO.",
        "Lower propagation delay than GEO.",
        "Satellite movement requires suitable coverage and handover arrangements.",
        "Commonly used in satellite navigation systems."
      ]
    },

    {
      id: "leo",
      title: "4. Low Earth Orbit (LEO)",
      paragraphs: [
        "Low Earth Orbit satellites operate relatively close to the Earth's surface, generally at altitudes below approximately 2,000 km.",
        "Because LEO satellites are much closer to Earth than GEO satellites, they can provide lower propagation delay and reduced free-space path loss for comparable frequencies and antenna conditions.",
        "However, a LEO satellite moves rapidly relative to an earth station. It remains visible over a particular location for a limited period.",
        "To provide continuous regional or global coverage, LEO communication systems generally use constellations containing multiple satellites.",
        "LEO satellites are used in broadband internet, Earth observation, scientific research and remote sensing."
      ],
      points: [
        "Altitude: generally below 2,000 km.",
        "Short orbital period compared with GEO.",
        "Lower propagation delay than GEO.",
        "Requires multiple satellites for continuous wide-area coverage.",
        "Frequent satellite handovers may be required.",
        "Used in broadband and Earth observation applications."
      ]
    },

    {
      id: "comparison",
      title: "5. Comparison of GEO, MEO and LEO",
      paragraphs: [
        "The three major satellite orbit categories have different characteristics. GEO offers wide coverage from a fixed apparent position, while MEO provides an intermediate altitude and LEO offers lower propagation delay.",
        "The appropriate orbit depends on the communication application, required latency, coverage, system cost and constellation design."
      ],
      table: {
        headers: ["Parameter", "GEO", "MEO", "LEO"],
        rows: [
          ["Altitude", "About 35,786 km", "About 2,000–35,786 km", "Generally below 2,000 km"],
          ["Orbital period", "About 23 h 56 min", "Intermediate", "Usually about 90–120 min, depending on altitude"],
          ["Apparent motion", "Nearly stationary", "Moves relative to Earth", "Moves rapidly relative to Earth"],
          ["Propagation delay", "High", "Moderate", "Low"],
          ["Coverage per satellite", "Very large", "Intermediate", "Smaller"],
          ["Satellite count", "Relatively few for wide coverage", "Multiple depending on service", "Constellation commonly required"],
          ["Applications", "Broadcasting and fixed communication", "Navigation and communication", "Broadband and Earth observation"]
        ]
      }
    },

    {
      id: "orbital-parameters",
      title: "6. Important Orbital Parameters",
      paragraphs: [
        "Orbital parameters describe the size, shape and orientation of a satellite orbit.",
        "Semi-major axis represents half of the longest diameter of an elliptical orbit. For a circular orbit, it is equal to the orbital radius measured from Earth's centre.",
        "Eccentricity describes the shape of an orbit. A circular orbit has eccentricity equal to zero, while an elliptical orbit has eccentricity greater than zero and less than one.",
        "Inclination describes the angle between the orbital plane and the Earth's equatorial plane.",
        "Orbital period is the time required by a satellite to complete one revolution around Earth. These parameters are important for predicting satellite position and visibility."
      ],
      table: {
        headers: ["Parameter", "Meaning"],
        rows: [
          ["Altitude", "Height above Earth's surface"],
          ["Orbital radius", "Distance from Earth's centre to satellite"],
          ["Semi-major axis", "Half of the major axis of an elliptical orbit"],
          ["Eccentricity", "Describes the shape of the orbit"],
          ["Inclination", "Angle between orbital plane and equatorial plane"],
          ["Orbital period", "Time required for one complete revolution"]
        ]
      },
      formulas: [
        {
          name: "Orbital radius",
          expression: "r = R_E + h",
          explanation: "R_E is Earth's mean radius and h is satellite altitude."
        },
        {
          name: "Kepler's orbital period relation",
          expression: "T = 2\\\\pi\\\\sqrt{\\\\frac{a^3}{\\\\mu}}",
          explanation: "a is the semi-major axis and μ is Earth's gravitational parameter."
        },
        {
          name: "Circular orbital velocity",
          expression: "v = \\\\sqrt{\\\\frac{\\\\mu}{r}}",
          explanation: "For an ideal circular orbit, r is the orbital radius."
        }
      ]
    },

    {
      id: "footprint",
      title: "7. Satellite Coverage and Footprint",
      paragraphs: [
        "A satellite footprint is the geographical area on Earth where a satellite's signal can be received with sufficient strength.",
        "The footprint depends on satellite altitude, antenna beamwidth, antenna gain, transmitted power, frequency and the required received signal quality.",
        "A wide-beam antenna can cover a large geographical region, while a spot beam concentrates energy over a smaller area.",
        "Modern communication satellites may use multiple spot beams to provide capacity to different geographical regions. Frequency reuse can improve spectrum efficiency when interference is properly managed."
      ],
      diagram: "footprint",
      points: [
        "Coverage area is the region served by a satellite beam.",
        "Beamwidth influences the geographical coverage.",
        "A spot beam concentrates power over a smaller region.",
        "Multiple beams can serve different regions.",
        "Frequency reuse improves capacity when interference is controlled."
      ]
    },

    {
      id: "link-system",
      title: "8. Satellite Communication Link System",
      paragraphs: [
        "A satellite communication link is the complete signal path between transmitting and receiving earth stations through a satellite.",
        "The transmitting earth station generates the required information signal, performs modulation, converts it to the uplink frequency and amplifies it before transmission.",
        "The satellite receives the uplink signal and processes it using its communication payload. It then retransmits the signal through the downlink.",
        "The receiving earth station captures the signal, amplifies it, performs frequency conversion and demodulates it to recover the information.",
        "The quality of the link depends on transmitted power, antenna gain, propagation losses, receiver noise and interference."
      ],
      diagram: "link",
      points: [
        "Transmitter: generates the RF signal.",
        "Uplink antenna: directs the signal towards the satellite.",
        "Satellite transponder: receives and processes the signal.",
        "Downlink antenna: transmits the signal towards Earth.",
        "Receiving antenna: captures the downlink signal.",
        "Receiver: processes and recovers the information."
      ]
    },

    {
      id: "path-loss",
      title: "9. Free-Space Path Loss",
      paragraphs: [
        "Free-space path loss (FSPL) represents the reduction in received signal power caused by the spreading of electromagnetic energy as it travels through free space.",
        "As the distance between a transmitter and receiver increases, the received power decreases for a fixed transmitted power and antenna gains.",
        "Free-space path loss also depends on signal frequency. At the same distance, a higher frequency produces a greater free-space path loss when expressed using the same reference antenna gain conditions.",
        "The free-space path loss equation is an ideal propagation model. Practical satellite links may also experience atmospheric absorption, rain attenuation, polarization mismatch and other losses."
      ],
      formulas: [
        {
          name: "Free-space path loss",
          expression: "FSPL = \\\\left(\\\\frac{4\\\\pi d}{\\\\lambda}\\\\right)^2",
          explanation: "Linear power ratio, where d is distance and λ is wavelength."
        },
        {
          name: "Free-space path loss in decibels",
          expression: "FSPL_{dB} = 20\\\\log_{10}\\\\left(\\\\frac{4\\\\pi d}{\\\\lambda}\\\\right)",
          explanation: "Equivalent expression in decibels."
        },
        {
          name: "Common practical form",
          expression: "FSPL_{dB} = 92.45 + 20\\\\log_{10}(f_{GHz}) + 20\\\\log_{10}(d_{km})",
          explanation: "Use frequency in GHz and distance in kilometres."
        }
      ],
      points: [
        "Path loss increases with distance.",
        "Path loss increases with frequency for fixed distance.",
        "Antenna gain can compensate for some propagation loss.",
        "Atmospheric and rain losses must be considered in practical links."
      ]
    },

    {
      id: "link-budget",
      title: "10. Satellite Link Budget",
      paragraphs: [
        "A link budget is a calculation that accounts for gains and losses along a communication path. It is used to determine whether the received signal has sufficient power and quality for reliable communication.",
        "The link budget begins with the transmitter output power. Transmit antenna gain increases the effective radiated power, while feeder losses and propagation losses reduce the available signal power.",
        "At the receiving end, the receiving antenna gain increases the received signal level. Additional losses are subtracted to estimate the received carrier power.",
        "A simplified link budget is expressed by adding power and gain values in decibels and subtracting losses in decibels.",
        "The carrier-to-noise ratio and energy-per-bit-to-noise-density ratio are important measures used to evaluate communication link quality."
      ],
      formulas: [
        {
          name: "Simplified received power",
          expression: "P_r = P_t + G_t + G_r - L_t - L_r - FSPL",
          explanation: "All terms are in dB or dB-based units; P_t is in dBW, gains in dBi and losses in dB."
        },
        {
          name: "Carrier-to-noise ratio",
          expression: "C/N = C - N",
          explanation: "In decibel form, carrier power minus noise power measured over the same bandwidth."
        },
        {
          name: "Energy per bit to noise density",
          expression: "\\\\frac{E_b}{N_0} = \\\\frac{C}{N_0}\\\\frac{1}{R_b}",
          explanation: "C/N₀ is carrier-to-noise-density ratio and R_b is bit rate."
        }
      ],
      points: [
        "Transmit power determines the initial signal level.",
        "Antenna gains improve the link.",
        "Feeder and propagation losses reduce received power.",
        "Receiver noise affects signal quality.",
        "Link margin provides allowance for changing propagation conditions and system variations."
      ]
    },

    {
      id: "impairments",
      title: "11. Satellite Link Impairments",
      paragraphs: [
        "Satellite signals travel through long propagation paths and may experience several impairments.",
        "Rain attenuation occurs when rain absorbs and scatters radio-frequency energy. It is particularly important for many Ku-band and Ka-band links.",
        "Atmospheric gases and clouds can also contribute to attenuation, depending on frequency and weather conditions.",
        "Multipath effects may occur when reflected signals reach a receiver through different paths. Interference from other systems can also reduce link quality.",
        "Doppler shift occurs when there is relative motion between the satellite and the earth station. It is particularly important in systems using fast-moving LEO satellites."
      ],
      table: {
        headers: ["Impairment", "Effect"],
        rows: [
          ["Rain attenuation", "Reduces received signal strength"],
          ["Atmospheric absorption", "Causes frequency-dependent signal loss"],
          ["Doppler shift", "Changes the observed signal frequency"],
          ["Interference", "Reduces signal quality"],
          ["Polarization mismatch", "Reduces effective received signal power"],
          ["Multipath propagation", "Can cause fading and signal distortion"]
        ]
      }
    },

    {
      id: "orbit-applications",
      title: "12. Applications of Different Satellite Orbits",
      paragraphs: [
        "GEO satellites are suitable for services that require continuous coverage over a large fixed geographical region.",
        "MEO satellites are commonly used by global navigation satellite systems and selected communication networks.",
        "LEO satellites are suitable for applications requiring lower latency and closer observation of the Earth's surface.",
        "Modern satellite networks may combine different orbit types to achieve suitable coverage, capacity, resilience and service quality."
      ],
      table: {
        headers: ["Orbit", "Typical applications"],
        rows: [
          ["GEO", "TV broadcasting, weather observation and fixed satellite communication"],
          ["MEO", "Satellite navigation and communication"],
          ["LEO", "Broadband internet, Earth observation and scientific missions"]
        ]
      }
    }
  ],

  workedExamples: [
    {
      title: "Example 1: Calculate orbital radius",
      problem: "A satellite is located at an altitude of 500 km. Calculate its orbital radius measured from Earth's centre. Take Earth's mean radius as 6,371 km.",
      steps: [
        "Given: Earth's radius R_E = 6,371 km.",
        "Satellite altitude h = 500 km.",
        "Formula: r = R_E + h.",
        "r = 6,371 + 500.",
        "Therefore, r = 6,871 km."
      ],
      answer: "The orbital radius is 6,871 km."
    },
    {
      title: "Example 2: Calculate orbital velocity",
      problem: "Calculate the approximate circular orbital velocity of a satellite at an orbital radius of 7,000 km. Use Earth's gravitational parameter μ = 3.986 × 10¹⁴ m³/s².",
      steps: [
        "Given: r = 7,000 km = 7 × 10⁶ m.",
        "Formula: v = √(μ/r).",
        "Substitute: v = √(3.986 × 10¹⁴ / 7 × 10⁶).",
        "v = √(5.694 × 10⁷).",
        "Therefore, v ≈ 7,546 m/s."
      ],
      answer: "The approximate orbital velocity is 7.55 km/s."
    },
    {
      title: "Example 3: Calculate free-space path loss",
      problem: "Calculate the free-space path loss for a 12 GHz signal travelling over a distance of 40,000 km.",
      steps: [
        "Given: f = 12 GHz and d = 40,000 km.",
        "Formula: FSPL = 92.45 + 20 log₁₀(f) + 20 log₁₀(d).",
        "FSPL = 92.45 + 20 log₁₀(12) + 20 log₁₀(40,000).",
        "FSPL ≈ 92.45 + 21.58 + 92.04.",
        "Therefore, FSPL ≈ 206.07 dB."
      ],
      answer: "The free-space path loss is approximately 206.07 dB."
    },
    {
      title: "Example 4: Calculate simplified received power",
      problem: "A satellite link has transmitter power 20 dBW, transmit antenna gain 35 dBi, receive antenna gain 30 dBi and total path and system losses of 210 dB. Calculate received power.",
      steps: [
        "Given: P_t = 20 dBW.",
        "Transmit gain G_t = 35 dBi.",
        "Receive gain G_r = 30 dBi.",
        "Total losses = 210 dB.",
        "P_r = P_t + G_t + G_r − losses.",
        "P_r = 20 + 35 + 30 − 210.",
        "Therefore, P_r = −125 dBW."
      ],
      answer: "The simplified received power is −125 dBW."
    }
  ],

  quickRevision: [
    "A satellite orbit is the path followed by a satellite around Earth.",
    "GEO satellites operate at approximately 35,786 km altitude.",
    "A GEO satellite has an orbital period of approximately one sidereal day.",
    "MEO lies between LEO and GEO.",
    "LEO satellites generally operate below 2,000 km altitude.",
    "LEO satellites provide lower propagation delay than GEO satellites.",
    "A satellite footprint is the geographical area served by its signal.",
    "A spot beam concentrates satellite coverage over a smaller region.",
    "A satellite link includes uplink, satellite processing and downlink.",
    "Free-space path loss increases with distance and frequency.",
    "A link budget accounts for transmitter power, antenna gains and system losses.",
    "Rain attenuation is important in many higher-frequency satellite links.",
    "Doppler shift is important in systems with relative satellite movement."
  ],

  importantQuestions: [
    "Define a satellite orbit and explain its important parameters.",
    "Explain the characteristics of Geostationary Earth Orbit.",
    "Describe Medium Earth Orbit and its applications.",
    "Explain Low Earth Orbit and its advantages.",
    "Compare GEO, MEO and LEO satellites.",
    "Explain the important orbital parameters of a satellite.",
    "Define satellite footprint and explain spot-beam coverage.",
    "Draw and explain a satellite communication link system.",
    "Derive or explain the free-space path loss equation.",
    "Explain the concept and importance of a satellite link budget.",
    "Discuss the major impairments affecting satellite links.",
    "Solve numerical problems involving orbital radius, velocity, path loss and received power."
  ]
};
