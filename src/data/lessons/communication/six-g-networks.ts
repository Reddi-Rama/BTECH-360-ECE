export const sixGNetworksLesson = {
  id: "csn-2-4",
  title: "Introduction to 6G Networks",
  duration: "45–55 minutes",
  introduction: "6G refers to the proposed sixth generation of mobile communication systems expected to follow 5G. Research focuses on combining advanced wireless communication, artificial intelligence, sensing, computing and integrated terrestrial and non-terrestrial networks. 6G is still under research and standardisation; its final specifications and commercial capabilities are not yet fixed.",

  objectives: [
    "Understand the vision and motivation behind 6G.",
    "Identify the expected requirements of future 6G networks.",
    "Explain the role of terahertz communication.",
    "Understand AI-native and intelligent network concepts.",
    "Describe reconfigurable intelligent surfaces.",
    "Explain integrated sensing and communication.",
    "Understand satellite and terrestrial network integration.",
    "Identify the challenges and possible applications of 6G."
  ],

  sections: [
    {
      id: "vision",
      title: "1. Introduction and Vision of 6G",
      paragraphs: [
        "6G is the proposed next generation of mobile communication technology after 5G. It aims to support communication requirements that may exceed the capabilities of existing mobile networks.",
        "The 6G vision extends beyond faster internet access. It includes intelligent connectivity, integrated sensing, distributed computing, immersive communication and seamless connectivity across different environments.",
        "Research organisations and industry groups are exploring possible 6G technologies. The final architecture, frequency bands, performance targets and standards will be determined through future standardisation work."
      ],
      points: [
        "Intelligent and adaptive communication networks.",
        "Higher capacity and data-rate potential.",
        "Improved reliability and energy efficiency.",
        "Integration of communication, sensing and computing.",
        "Support for terrestrial, aerial and satellite connectivity.",
        "AI-assisted network management."
      ]
    },
    {
      id: "motivation",
      title: "2. Need for 6G",
      paragraphs: [
        "The development of 6G is motivated by the expected growth of connected devices, immersive applications, intelligent automation and data-intensive services.",
        "Future applications may require high data throughput, very responsive communication, accurate sensing and reliable connectivity across different geographical environments.",
        "6G research therefore investigates new spectrum, antenna systems, network architectures and intelligent resource-management techniques."
      ],
      points: [
        "Increasing demand for high-capacity communication.",
        "Growth of connected sensors and intelligent machines.",
        "Advanced augmented and virtual reality applications.",
        "Demand for communication in remote and underserved regions.",
        "Need for energy-efficient and sustainable networks.",
        "Integration of communication with computing and sensing."
      ]
    },
    {
      id: "requirements",
      title: "3. Expected Requirements of 6G",
      paragraphs: [
        "6G research explores ambitious performance goals beyond 5G. These goals are research directions rather than final guaranteed specifications.",
        "Performance depends on the spectrum, network architecture, propagation environment, hardware and application requirements."
      ],
      table: {
        headers: ["Requirement", "Meaning"],
        rows: [
          ["Higher data rates", "Support for extremely data-intensive applications."],
          ["Low latency", "Reduce communication delay for responsive applications."],
          ["High reliability", "Maintain dependable communication under demanding conditions."],
          ["Massive connectivity", "Support large populations of connected devices."],
          ["Energy efficiency", "Reduce energy consumption across network equipment and devices."],
          ["Wide-area coverage", "Improve connectivity across urban, rural, aerial and remote environments."],
          ["Integrated sensing", "Use radio signals for communication and environmental sensing."],
          ["Intelligent operation", "Use AI techniques to improve network planning and management."]
        ]
      },
      note: "Numerical 6G targets are still under research. Avoid treating proposed research targets as final international standards."
    },
    {
      id: "spectrum",
      title: "4. Spectrum and Terahertz Communication",
      paragraphs: [
        "Wireless communication requires radio-frequency spectrum. As demand for bandwidth increases, researchers investigate higher-frequency spectrum for future communication systems.",
        "Terahertz (THz) communication generally refers to frequencies in the region between millimetre waves and infrared radiation. Different research communities use slightly different boundaries.",
        "The availability of wide frequency bandwidths at these frequencies creates the potential for extremely high data rates. However, propagation loss, atmospheric absorption, blockage and hardware limitations are significant challenges."
      ],
      points: [
        "Potential access to very wide bandwidths.",
        "High data-rate communication over suitable short-range links.",
        "High sensitivity to blockage and propagation conditions.",
        "Challenges in generating, amplifying and detecting THz signals.",
        "Potential use in indoor hotspots, data centres and specialised short-range links."
      ]
    },
    {
      id: "ai-native",
      title: "5. AI-Native Networks",
      paragraphs: [
        "Artificial intelligence is expected to play an important role in future communication networks. An AI-native network is designed with intelligence integrated into network operation rather than using AI only as an additional external tool.",
        "AI and machine learning can analyse network measurements, identify patterns and assist in making decisions about resource allocation, traffic prediction and fault detection.",
        "AI-assisted decisions must be evaluated for accuracy, security, reliability and fairness. Important network functions still require appropriate control and verification."
      ],
      points: [
        "Predicting network traffic and congestion.",
        "Optimising radio resource allocation.",
        "Supporting intelligent handover decisions.",
        "Detecting network faults and unusual behaviour.",
        "Optimising energy consumption.",
        "Supporting automated network configuration."
      ]
    },
    {
      id: "ris",
      title: "6. Reconfigurable Intelligent Surfaces (RIS)",
      paragraphs: [
        "A Reconfigurable Intelligent Surface is a surface containing many controllable electromagnetic elements. These elements can adjust how incoming radio waves are reflected or otherwise manipulated.",
        "RIS research investigates whether radio propagation can be influenced by controlling the wireless environment. For example, a surface may help direct reflected signals toward a receiver in a difficult coverage area.",
        "RIS is a developing research area. Practical performance depends on hardware design, channel estimation, control algorithms and deployment conditions."
      ],
      points: [
        "Contains multiple controllable electromagnetic elements.",
        "Can modify the phase or other properties of reflected signals.",
        "May improve coverage in selected environments.",
        "Can assist communication in areas affected by obstacles.",
        "Requires accurate control and channel information."
      ]
    },
    {
      id: "isac",
      title: "7. Integrated Sensing and Communication (ISAC)",
      paragraphs: [
        "Integrated Sensing and Communication combines wireless communication and sensing functions using shared or coordinated radio resources.",
        "Communication systems normally transmit information between devices. Sensing systems analyse reflected signals to estimate information about objects, movement or the surrounding environment.",
        "ISAC explores how a wireless network can communicate with devices while also detecting or estimating environmental information."
      ],
      points: [
        "Object detection and tracking research.",
        "Environmental and movement sensing.",
        "Potential support for intelligent transportation.",
        "Coordination of communication and sensing resources.",
        "Improved use of shared radio infrastructure."
      ]
    },
    {
      id: "integrated-networks",
      title: "8. Integrated Terrestrial and Non-Terrestrial Networks",
      paragraphs: [
        "A terrestrial network uses ground-based infrastructure such as cellular base stations. Non-terrestrial networks use platforms such as satellites and high-altitude systems to provide connectivity.",
        "Future network research investigates the integration of terrestrial and non-terrestrial systems to extend coverage and improve connectivity in remote or difficult environments.",
        "Integrated systems must manage different propagation delays, mobility conditions, frequency resources and handover requirements."
      ],
      points: [
        "Ground-based cellular networks.",
        "Low Earth Orbit (LEO) satellite systems.",
        "Other satellite orbit configurations.",
        "High-altitude platforms.",
        "Connectivity in remote and rural locations.",
        "Coordination between different network layers."
      ]
    },
    {
      id: "edge-computing",
      title: "9. Edge Computing and Distributed Intelligence",
      paragraphs: [
        "Edge computing places computing resources closer to users or connected devices rather than processing every task in a distant central cloud.",
        "Processing data near its source can reduce the amount of information sent across the network and may reduce response time for suitable applications.",
        "Future networks may coordinate devices, edge servers and cloud platforms to distribute computing tasks according to application requirements."
      ],
      points: [
        "Local processing of sensor and application data.",
        "Reduced dependence on distant cloud processing for suitable tasks.",
        "Support for real-time analytics.",
        "Distributed AI model execution.",
        "Coordination between edge and cloud infrastructure."
      ]
    },
    {
      id: "digital-twins",
      title: "10. Digital Twins in 6G",
      paragraphs: [
        "A digital twin is a digital representation of a physical object, system or process. It can be updated using information collected from the real-world system.",
        "In communication networks, digital twins may represent network equipment, radio environments or entire network sections. They can be used to simulate possible changes before applying them to real infrastructure.",
        "Digital twins may support network planning, performance analysis, fault prediction and optimisation."
      ],
      points: [
        "Creates a digital representation of a physical system.",
        "Uses measurements and operational data.",
        "Supports simulation and scenario testing.",
        "Can assist network planning and optimisation.",
        "Can help identify possible faults before they become serious."
      ]
    },
    {
      id: "security",
      title: "11. Security, Privacy and Trust",
      paragraphs: [
        "Future communication networks are expected to connect critical services, personal devices, industrial systems and intelligent infrastructure. Security and privacy are therefore important design requirements.",
        "The increased use of AI, distributed computing, satellites and sensing introduces additional security considerations.",
        "Security research includes authentication, encryption, secure software updates, privacy protection, threat detection and trustworthy AI operation."
      ],
      points: [
        "Strong device and network authentication.",
        "Protection of communication data.",
        "Privacy-aware sensing and data processing.",
        "Secure communication between network functions.",
        "Detection of malicious traffic and abnormal behaviour.",
        "Protection of AI models and network management systems."
      ]
    },
    {
      id: "applications",
      title: "12. Possible Applications of 6G",
      points: [
        "Advanced augmented and virtual reality.",
        "Holographic and immersive communication research.",
        "Intelligent transportation systems.",
        "Industrial automation and connected robotics.",
        "Integrated sensing and environmental monitoring.",
        "Remote healthcare and connected medical systems.",
        "Smart cities and intelligent infrastructure.",
        "Satellite-supported connectivity in remote regions.",
        "Digital twins for industrial and network systems."
      ]
    },
    {
      id: "challenges",
      title: "13. Challenges in Developing 6G",
      paragraphs: [
        "Although 6G research offers many possibilities, building a practical network requires solving technical, economic and regulatory problems.",
        "Higher-frequency communication may require advanced hardware and dense infrastructure. AI-assisted networks introduce requirements for data quality, explainability and secure operation. Global deployment also requires spectrum coordination and common standards."
      ],
      points: [
        "High-frequency propagation loss and blockage.",
        "Complex antenna and radio-frequency hardware.",
        "Energy consumption and sustainability.",
        "Infrastructure cost and deployment complexity.",
        "Security, privacy and data governance.",
        "Interoperability and global standardisation.",
        "Spectrum allocation and regulatory coordination."
      ]
    },
    {
      id: "timeline",
      title: "14. 5G and 6G Comparison",
      table: {
        headers: ["Feature", "5G", "6G research direction"],
        rows: [
          ["Generation", "Fifth-generation mobile technology.", "Proposed sixth-generation technology."],
          ["Radio access", "5G New Radio.", "Research into advanced radio and spectrum technologies."],
          ["Core network", "5G Core with service-based architecture.", "More intelligent and integrated network architecture is being explored."],
          ["AI", "AI can assist network optimisation.", "AI-native operation is a major research direction."],
          ["Sensing", "Separate sensing systems are commonly used.", "Integrated sensing and communication is being investigated."],
          ["Spectrum", "Sub-6 GHz and selected millimetre-wave bands.", "Research includes higher-frequency and THz regions."],
          ["Connectivity", "Terrestrial and selected non-terrestrial integration.", "More seamless terrestrial, aerial and satellite integration is being explored."]
        ]
      }
    }
  ],

  solvedExamples: [
    {
      title: "Example 1: Identify the Technology",
      problem: "Which proposed mobile generation is being researched as the successor to 5G?",
      steps: [
        "The question asks for the generation after 5G.",
        "The proposed successor is the sixth generation."
      ],
      answer: "6G – Sixth Generation Mobile Communication."
    },
    {
      title: "Example 2: Identify the Frequency Technology",
      problem: "Which high-frequency communication region is being investigated for extremely high data-rate 6G links?",
      steps: [
        "The question refers to frequencies above commonly used millimetre-wave bands.",
        "Terahertz communication is an important research area."
      ],
      answer: "Terahertz (THz) communication."
    },
    {
      title: "Example 3: Identify the Intelligent Surface",
      problem: "Which technology uses controllable electromagnetic elements to influence radio-wave propagation?",
      steps: [
        "The technology uses a surface with configurable elements.",
        "It can modify the behaviour of reflected radio waves."
      ],
      answer: "Reconfigurable Intelligent Surface (RIS)."
    },
    {
      title: "Example 4: Understand Integrated Sensing",
      problem: "A wireless system communicates with devices and also estimates the position or movement of objects. Which concept does this represent?",
      steps: [
        "The system combines communication and sensing.",
        "This is the purpose of Integrated Sensing and Communication."
      ],
      answer: "Integrated Sensing and Communication (ISAC)."
    }
  ],

  practiceQuestions: [
    { question: "What is the proposed successor to 5G?", answer: "6G." },
    { question: "What does THz stand for?", answer: "Terahertz." },
    { question: "What does RIS stand for?", answer: "Reconfigurable Intelligent Surface." },
    { question: "What is ISAC?", answer: "Integrated Sensing and Communication." },
    { question: "What is a digital twin?", answer: "A digital representation of a physical object, system or process." },
    { question: "What is edge computing?", answer: "Processing data closer to users or devices instead of relying entirely on a distant cloud." },
    { question: "Why is satellite integration important?", answer: "It can extend connectivity to remote and difficult-to-reach regions." },
    { question: "Is the final 6G standard already fixed?", answer: "No. 6G specifications are still under research and standardisation." }
  ],

  quickRevision: [
    "6G is the proposed sixth generation of mobile communication.",
    "6G research extends beyond faster mobile internet.",
    "Higher data rates and improved reliability are important research goals.",
    "Terahertz communication offers wide bandwidth potential but faces propagation and hardware challenges.",
    "AI-native networks integrate intelligence into network operation.",
    "RIS uses controllable elements to influence radio-wave propagation.",
    "ISAC combines communication and sensing.",
    "Integrated networks combine terrestrial and non-terrestrial connectivity.",
    "Edge computing processes information closer to its source.",
    "Digital twins represent physical systems digitally.",
    "Security and privacy are essential design considerations.",
    "6G specifications and commercial capabilities are not yet finalised."
  ],

  importantQuestions: [
    "Explain the vision, motivation and expected requirements of 6G.",
    "Discuss the major technologies being investigated for 6G.",
    "Explain terahertz communication and its advantages and challenges.",
    "Describe AI-native networks and their applications.",
    "Explain Reconfigurable Intelligent Surfaces.",
    "What is Integrated Sensing and Communication? Explain its applications.",
    "Explain the integration of terrestrial and non-terrestrial networks.",
    "Discuss the role of edge computing in future networks.",
    "Explain digital twins and their applications in communication networks.",
    "Discuss security and privacy challenges in 6G.",
    "Compare 5G and the research directions of 6G.",
    "Explain the major technical challenges in developing 6G."
  ]
};
