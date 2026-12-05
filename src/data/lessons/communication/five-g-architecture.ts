export const fiveGArchitectureLesson = {
  id: "csn-2-3",
  title: "5G Network Architecture",
  duration: "50–60 minutes",

  introduction:
    "5G is the fifth generation of mobile communication technology. It is designed to provide higher data rates, lower latency, greater network capacity and support for a massive number of connected devices. Its architecture combines an advanced radio access network with a flexible 5G Core.",

  objectives: [
    "Understand the need and major features of 5G.",
    "Explain the three major 5G service categories.",
    "Describe the 5G Radio Access Network and gNodeB.",
    "Explain the architecture and functions of the 5G Core.",
    "Differentiate Standalone and Non-Standalone 5G.",
    "Understand network slicing and service-based architecture.",
    "Explain massive MIMO, beamforming and millimetre-wave communication.",
    "Describe the basic flow of data through a 5G network."
  ],

  sections: [
    {
      id: "intro",
      title: "1. Introduction to 5G",
      paragraphs: [
        "5G stands for fifth-generation mobile communication technology. It is developed to support advanced mobile broadband, highly responsive communication and large-scale machine connectivity.",
        "Unlike earlier generations that primarily focused on connecting people through voice and data services, 5G is designed to connect people, machines, sensors, vehicles and industrial systems.",
        "5G uses a combination of new radio technologies, flexible network architecture, cloud-based functions and advanced antenna systems."
      ],
      points: [
        "Higher potential data rates than previous mobile generations.",
        "Lower latency for supported applications and configurations.",
        "Improved network capacity and spectral efficiency.",
        "Support for a large number of connected devices.",
        "Flexible network deployment and service management.",
        "Improved support for industrial and IoT applications."
      ]
    },
    {
      id: "service-categories",
      title: "2. Major 5G Service Categories",
      paragraphs: [
        "5G defines three important service categories to address different communication requirements. Each category is designed for a different combination of data rate, latency, reliability and device density."
      ],
      table: {
        headers: ["Category", "Full form", "Main purpose", "Example applications"],
        rows: [
          ["eMBB", "Enhanced Mobile Broadband", "High data-rate communication.", "4K/8K streaming, high-speed internet and immersive media."],
          ["URLLC", "Ultra-Reliable Low-Latency Communication", "Highly responsive and reliable communication.", "Industrial control, automation and selected vehicle applications."],
          ["mMTC", "Massive Machine-Type Communication", "Large-scale device connectivity.", "Smart meters, environmental sensors and IoT devices."]
        ]
      },
      points: [
        "eMBB focuses on high-throughput mobile broadband.",
        "URLLC focuses on reliability and low communication latency.",
        "mMTC focuses on connecting a very large number of devices."
      ]
    },
    {
      id: "spectrum",
      title: "3. 5G Frequency Bands",
      paragraphs: [
        "5G can operate across a range of frequency bands. The characteristics of each band influence coverage, data capacity and signal propagation.",
        "Low-band frequencies provide broad coverage and better building penetration, while mid-band frequencies provide a balance between coverage and capacity. High-band millimetre-wave frequencies can provide very high capacity over shorter coverage areas."
      ],
      table: {
        headers: ["Frequency range category", "Typical characteristics", "Common role"],
        rows: [
          ["Low-band", "Wide coverage and better propagation.", "Broad-area mobile coverage."],
          ["Mid-band", "Balance of coverage and capacity.", "High-capacity urban and suburban networks."],
          ["High-band / mmWave", "Very high bandwidth potential but shorter range and greater obstruction sensitivity.", "Dense areas, hotspots and specialised high-capacity deployments."]
        ]
      },
      note: "The exact frequency ranges and bands used depend on national spectrum allocation and operator deployment. Millimetre-wave is commonly associated with frequencies around 24 GHz and above."
    },
    {
      id: "ran",
      title: "4. 5G Radio Access Network (NG-RAN)",
      paragraphs: [
        "The Next Generation Radio Access Network (NG-RAN) connects user equipment to the 5G Core through wireless communication.",
        "The main base station in a 5G New Radio network is called the gNodeB (gNB). It manages radio communication and provides connectivity between the user equipment and the 5G Core.",
        "A gNodeB may be implemented using different functional arrangements, including centralized and distributed processing, depending on the network design."
      ],
      points: [
        "Provides the radio connection between UE and the 5G network.",
        "Manages radio resource scheduling.",
        "Supports mobility and handover procedures.",
        "Uses 5G New Radio (NR) technology.",
        "Supports advanced antenna techniques.",
        "Connects to the 5G Core through the NG interface."
      ]
    },
    {
      id: "gNB",
      title: "5. gNodeB (gNB)",
      paragraphs: [
        "The gNodeB is the primary 5G NR base station. It transmits and receives radio signals and coordinates communication with connected devices.",
        "The gNodeB performs radio resource management, scheduling, radio bearer handling and mobility-related functions.",
        "The gNodeB communicates with the 5G Core using NG interfaces. The control-plane connection is called NG-C, while the user-plane connection is called NG-U."
      ],
      table: {
        headers: ["Interface", "Connection", "Purpose"],
        rows: [
          ["NG-C", "gNodeB – AMF", "Control-plane signalling."],
          ["NG-U", "gNodeB – UPF", "User-plane data forwarding."],
          ["Xn", "gNodeB – gNodeB", "Inter-node communication and mobility support."]
        ]
      }
    },
    {
      id: "core",
      title: "6. 5G Core Network (5GC)",
      paragraphs: [
        "The 5G Core is the central part of the 5G system. It manages subscriber access, authentication, mobility, sessions, policy control and user-data forwarding.",
        "The 5G Core uses a service-based architecture. Network functions communicate through defined services, allowing the core to be modular and flexible.",
        "Many 5G Core functions can be implemented using cloud-native and virtualized technologies, depending on the deployment."
      ],
      points: [
        "AMF – Access and Mobility Management Function.",
        "SMF – Session Management Function.",
        "UPF – User Plane Function.",
        "UDM – Unified Data Management.",
        "AUSF – Authentication Server Function.",
        "PCF – Policy Control Function.",
        "NRF – Network Repository Function.",
        "NSSF – Network Slice Selection Function."
      ]
    },
    {
      id: "amf",
      title: "7. Access and Mobility Management Function (AMF)",
      paragraphs: [
        "The AMF is a major control-plane function in the 5G Core. It manages access and mobility-related procedures for user equipment.",
        "It handles registration, connection management and coordination of mobility procedures. It also supports security-related signalling with other network functions."
      ],
      points: [
        "Manages UE registration and access.",
        "Handles connection and reachability management.",
        "Supports mobility management.",
        "Coordinates authentication procedures with AUSF and UDM.",
        "Selects or interacts with appropriate session-management functions."
      ]
    },
    {
      id: "smf",
      title: "8. Session Management Function (SMF)",
      paragraphs: [
        "The SMF manages data sessions for user equipment. A session establishes the connectivity required for a device to access a data network.",
        "The SMF selects and controls UPF resources and manages session-related information."
      ],
      points: [
        "Establishes, modifies and releases PDU sessions.",
        "Selects and controls the UPF.",
        "Manages IP address allocation coordination.",
        "Handles session-related policy interactions.",
        "Coordinates user-plane path configuration."
      ]
    },
    {
      id: "upf",
      title: "9. User Plane Function (UPF)",
      paragraphs: [
        "The UPF is responsible for handling user-plane traffic in the 5G Core. It forwards packets between the radio access network and external data networks.",
        "It can also support packet inspection, traffic routing, quality-of-service enforcement and usage reporting, depending on deployment and configuration."
      ],
      points: [
        "Forwards user data packets.",
        "Connects the 5G access network to data networks.",
        "Supports traffic routing and packet handling.",
        "Applies configured user-plane rules.",
        "Supports usage measurement and reporting."
      ]
    },
    {
      id: "other-functions",
      title: "10. Other Important 5G Core Functions",
      table: {
        headers: ["Function", "Full form", "Main responsibility"],
        rows: [
          ["UDM", "Unified Data Management", "Manages subscriber data."],
          ["AUSF", "Authentication Server Function", "Supports subscriber authentication."],
          ["PCF", "Policy Control Function", "Provides policy decisions."],
          ["NRF", "Network Repository Function", "Supports discovery of available network functions."],
          ["NSSF", "Network Slice Selection Function", "Assists in selecting appropriate network slices."],
          ["NEF", "Network Exposure Function", "Provides controlled exposure of network capabilities."],
          ["AF", "Application Function", "Provides application-related input to policy and network services."]
        ]
      }
    },
    {
      id: "architecture-style",
      title: "11. Service-Based Architecture",
      paragraphs: [
        "A major feature of the 5G Core is its Service-Based Architecture (SBA). In this architecture, network functions provide and consume services through standardized interfaces.",
        "This approach supports modular network design, function discovery and flexible deployment. It differs from the more traditionally node-and-interface-oriented EPC architecture used in LTE.",
        "The Network Repository Function helps network functions discover other available network functions."
      ],
      points: [
        "Network functions are modular logical components.",
        "Functions can expose services to other authorized functions.",
        "The NRF supports network-function discovery.",
        "The architecture supports flexible scaling and deployment.",
        "Security and authorization are required for service communication."
      ]
    },
    {
      id: "sa-nsa",
      title: "12. Standalone and Non-Standalone 5G",
      paragraphs: [
        "5G networks can be deployed using Standalone (SA) or Non-Standalone (NSA) architecture.",
        "In Non-Standalone deployment, 5G NR works with an existing LTE radio and EPC-based foundation. This allows operators to introduce 5G radio services while continuing to use parts of the existing 4G infrastructure.",
        "In Standalone deployment, 5G NR connects to a 5G Core. This provides the complete 5G system architecture and supports 5G Core capabilities."
      ],
      table: {
        headers: ["Feature", "NSA 5G", "SA 5G"],
        rows: [
          ["Core network", "Uses LTE/EPC-based anchor architecture in common deployments.", "Uses 5G Core."],
          ["Radio access", "Combines LTE and 5G NR in common configurations.", "Uses 5G NR access."],
          ["Deployment", "Can support faster introduction using existing LTE infrastructure.", "Requires deployment of 5G Core capabilities."],
          ["5G Core features", "Does not provide the complete 5G Core architecture.", "Supports 5G Core capabilities such as native network slicing."]
        ]
      }
    },
    {
      id: "massive-mimo",
      title: "13. Massive MIMO",
      paragraphs: [
        "MIMO stands for Multiple Input Multiple Output. It uses multiple antennas at the transmitter, receiver or both to improve communication performance.",
        "Massive MIMO extends this approach by using a large number of antenna elements at a base station. It can serve multiple users and improve spectral efficiency through spatial processing.",
        "The performance benefits depend on antenna configuration, propagation conditions, channel estimation and interference management."
      ],
      points: [
        "Uses many antenna elements at the base station.",
        "Supports spatial multiplexing.",
        "Can serve multiple users using spatial separation.",
        "Can improve spectral efficiency.",
        "Works with beamforming techniques."
      ]
    },
    {
      id: "beamforming",
      title: "14. Beamforming",
      paragraphs: [
        "Beamforming is a signal-processing technique that controls the phase and amplitude of signals transmitted through multiple antenna elements.",
        "By combining signals appropriately, the antenna system can direct more signal energy toward a selected direction or user instead of transmitting uniformly in all directions.",
        "Beamforming can improve signal quality and help manage interference. It is particularly useful in high-frequency 5G deployments."
      ],
      points: [
        "Directs radio energy toward a desired direction.",
        "Can improve received signal strength.",
        "Supports spatial separation of users.",
        "Can reduce unwanted interference.",
        "May be implemented using analog, digital or hybrid techniques."
      ]
    },
    {
      id: "mmwave",
      title: "15. Millimetre-Wave Communication",
      paragraphs: [
        "Millimetre-wave communication uses high-frequency radio spectrum, commonly including bands around 24 GHz and above.",
        "These frequencies can provide wide bandwidth and high data-rate potential. However, signals generally experience greater propagation loss and are more sensitive to blockage than lower-frequency signals.",
        "Dense small-cell deployments, directional antennas and beamforming can help address coverage limitations."
      ],
      points: [
        "Provides access to wide frequency bandwidths.",
        "Supports high-capacity communication.",
        "Has shorter practical coverage in many deployment conditions.",
        "Can be affected by buildings, walls and other obstructions.",
        "Often uses directional transmission and dense cell deployment."
      ]
    },
    {
      id: "slicing",
      title: "16. Network Slicing",
      paragraphs: [
        "Network slicing is a 5G capability that allows multiple logical network slices to be created over a shared physical network infrastructure.",
        "Each slice can be configured to meet the needs of a particular service or application. For example, a slice for industrial control may require different performance characteristics from a slice for mobile broadband.",
        "Network slicing involves coordinated configuration of network functions and resources. It does not mean that each slice must have completely separate physical equipment."
      ],
      points: [
        "Creates multiple logical networks over shared infrastructure.",
        "Supports different service requirements.",
        "Can provide customised network behaviour.",
        "Helps separate services and operational policies.",
        "Requires management, orchestration and security."
      ]
    },
    {
      id: "data-flow",
      title: "17. Working of 5G Data Communication",
      paragraphs: [
        "When a 5G device connects to a network, it first establishes radio communication with a gNodeB.",
        "The AMF participates in registration, access and mobility management. Authentication functions work with the relevant subscriber-data functions.",
        "When the device requests data connectivity, the SMF establishes and manages a PDU session and configures the appropriate UPF.",
        "The UPF forwards user packets between the gNodeB and the external data network. Response packets return through the configured user-plane path."
      ],
      points: [
        "The UE establishes a radio connection with the gNodeB.",
        "The AMF handles registration and access-related signalling.",
        "Authentication is supported by AUSF and UDM.",
        "The SMF establishes and manages the PDU session.",
        "The SMF selects and configures the UPF.",
        "The UPF forwards packets toward the external data network.",
        "Response packets return through the established user-plane path."
      ]
    },
    {
      id: "applications",
      title: "18. Applications of 5G",
      points: [
        "High-speed mobile broadband.",
        "Smart manufacturing and industrial automation.",
        "Connected transportation and vehicle communication.",
        "Smart cities and connected infrastructure.",
        "Large-scale IoT sensor networks.",
        "Remote monitoring and control applications.",
        "Immersive media and augmented reality.",
        "Cloud-connected services and edge computing."
      ]
    }
  ],

  solvedExamples: [
    {
      title: "Example 1: Identify the 5G Service Category",
      problem: "Which 5G service category is designed for high-speed mobile broadband?",
      steps: [
        "The requirement is high data throughput.",
        "Enhanced Mobile Broadband is designed for this purpose."
      ],
      answer: "eMBB – Enhanced Mobile Broadband."
    },
    {
      title: "Example 2: Identify the 5G Core Function",
      problem: "Which 5G Core function manages PDU sessions?",
      steps: [
        "PDU sessions provide data connectivity.",
        "Session establishment and management are handled by the SMF."
      ],
      answer: "SMF – Session Management Function."
    },
    {
      title: "Example 3: Identify the User-Plane Component",
      problem: "Which 5G Core function forwards user data packets?",
      steps: [
        "User-plane traffic must be forwarded toward the data network.",
        "The UPF performs user-plane packet handling and forwarding."
      ],
      answer: "UPF – User Plane Function."
    },
    {
      title: "Example 4: Calculate a Simple Latency Difference",
      problem: "Assume a hypothetical communication path has a latency of 40 ms before an improvement and 10 ms afterward. Calculate the reduction in latency.",
      steps: [
        "Original latency = 40 ms.",
        "New latency = 10 ms.",
        "Reduction = 40 − 10 = 30 ms."
      ],
      answer: "Latency is reduced by 30 ms, or 75% relative to the original value. This is an illustrative calculation, not a guaranteed 5G latency."
    }
  ],

  practiceQuestions: [
    { question: "What is the 5G base station called?", answer: "gNodeB (gNB)." },
    { question: "Which category supports massive machine-type communication?", answer: "mMTC." },
    { question: "Which function manages access and mobility?", answer: "AMF." },
    { question: "Which function manages PDU sessions?", answer: "SMF." },
    { question: "Which function forwards user-plane packets?", answer: "UPF." },
    { question: "What does NSA stand for?", answer: "Non-Standalone." },
    { question: "Which function supports network-function discovery?", answer: "NRF." },
    { question: "What is network slicing?", answer: "Creating multiple logical networks over shared physical infrastructure." }
  ],

  quickRevision: [
    "5G is the fifth generation of mobile communication technology.",
    "eMBB supports enhanced mobile broadband.",
    "URLLC supports ultra-reliable low-latency communication.",
    "mMTC supports massive machine-type communication.",
    "NG-RAN is the 5G radio access network.",
    "gNodeB is the 5G NR base station.",
    "5GC is the 5G Core network.",
    "AMF manages access and mobility.",
    "SMF manages PDU sessions.",
    "UPF handles user-plane packet forwarding.",
    "UDM manages subscriber data.",
    "AUSF supports authentication.",
    "PCF provides policy control.",
    "NRF supports network-function discovery.",
    "SA uses a 5G Core; NSA uses an LTE/EPC-based anchor architecture in common deployments.",
    "Massive MIMO uses a large number of antenna elements.",
    "Beamforming directs radio energy toward selected directions.",
    "Network slicing creates logical networks over shared infrastructure."
  ],

  importantQuestions: [
    "Explain the main features and requirements of 5G technology.",
    "Describe the three major 5G service categories.",
    "Explain the architecture of the 5G Radio Access Network.",
    "Describe the functions of gNodeB.",
    "Draw and explain the 5G Core architecture.",
    "Explain the functions of AMF, SMF and UPF.",
    "Describe the functions of UDM, AUSF, PCF and NRF.",
    "Explain the Service-Based Architecture of 5G Core.",
    "Differentiate Standalone and Non-Standalone 5G.",
    "Explain Massive MIMO and beamforming.",
    "Discuss millimetre-wave communication and its limitations.",
    "Explain network slicing with suitable applications.",
    "Describe the flow of data through a 5G network."
  ]
};
