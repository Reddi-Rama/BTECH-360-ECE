export const computerCommunicationNetworksLesson = {
  id: "csn-5-1",
  title: "Computer Communication Networks",
  duration: "60–70 minutes",

  introduction:
    "A computer communication network is a collection of interconnected devices that exchange information and share resources through communication links. Networks enable computers, servers, mobile devices and other systems to communicate using standard protocols. They form the foundation of the internet, cloud computing, enterprise systems and modern digital communication.",

  objectives: [
    "Understand computer communication networks and their characteristics.",
    "Explain different types of computer networks.",
    "Understand network topologies and their characteristics.",
    "Explain the OSI reference model and its seven layers.",
    "Understand the TCP/IP protocol architecture.",
    "Compare the OSI and TCP/IP models.",
    "Explain common networking protocols.",
    "Understand transmission media and network devices.",
    "Explain encapsulation and decapsulation."
  ],

  sections: [
    {
      id: "network-introduction",
      title: "1. Introduction to Computer Communication Networks",
      paragraphs: [
        "A computer network is a group of interconnected computers and devices that communicate with one another and share information and resources.",
        "Communication takes place through wired or wireless transmission media. Devices follow communication rules called protocols to exchange information correctly.",
        "A network may connect two computers in a small office or millions of devices across different countries. The internet is the largest example of an interconnected global network.",
        "Computer networks support resource sharing, file transfer, communication, remote access, distributed computing and centralized management."
      ],
      points: [
        "Resource sharing: devices can share printers, storage and applications.",
        "Communication: users can exchange messages and information.",
        "File sharing: data can be transferred between connected systems.",
        "Remote access: users can access systems from different locations.",
        "Centralized management: network resources can be administered centrally.",
        "Scalability: networks can be expanded by connecting additional devices."
      ]
    },

    {
      id: "network-components",
      title: "2. Basic Components of a Computer Network",
      paragraphs: [
        "A computer network consists of hardware and software components that work together to transmit information.",
        "Nodes are devices connected to a network. They may act as hosts, servers, routers, switches or other network equipment.",
        "Transmission media provide the physical or wireless path through which information travels. Network interface cards allow devices to connect to the network.",
        "Protocols define how information is formatted, transmitted, received and interpreted."
      ],
      diagram: "components",
      table: {
        headers: ["Component", "Description", "Example"],
        rows: [
          ["Node", "Any device connected to a network", "Computer, printer, server"],
          ["Network interface", "Provides network connectivity", "Ethernet or Wi-Fi adapter"],
          ["Transmission medium", "Carries communication signals", "Fiber, copper, radio"],
          ["Networking device", "Connects or manages network traffic", "Router, switch"],
          ["Protocol", "Defines communication rules", "TCP, IP, HTTP"],
          ["Network software", "Supports network services and management", "Network operating system"]
        ]
      }
    },

    {
      id: "network-types",
      title: "3. Types of Computer Networks",
      paragraphs: [
        "Computer networks are classified according to their geographical coverage, ownership, architecture and purpose.",
        "A Personal Area Network (PAN) connects personal devices over a short distance. A Local Area Network (LAN) connects devices within a limited area such as a home, office or campus.",
        "A Metropolitan Area Network (MAN) covers a city or large metropolitan region. A Wide Area Network (WAN) connects devices and networks across large geographical distances.",
        "The internet is a global network that interconnects numerous independent networks."
      ],
      diagram: "network-types",
      table: {
        headers: ["Network", "Coverage", "Example"],
        rows: [
          ["PAN", "A few metres around a person", "Bluetooth-connected devices"],
          ["LAN", "Room, building or campus", "Office Ethernet network"],
          ["MAN", "City or metropolitan region", "City-wide institutional network"],
          ["WAN", "Country or global region", "Internet and enterprise WAN"]
        ]
      },
      points: [
        "PAN is suitable for personal device communication.",
        "LAN provides high-speed connectivity within a limited area.",
        "MAN connects networks across a metropolitan region.",
        "WAN provides communication over large geographical areas."
      ]
    },

    {
      id: "network-topologies",
      title: "4. Network Topologies",
      paragraphs: [
        "Network topology describes the physical or logical arrangement of devices and communication links in a network.",
        "Bus topology connects devices through a shared communication backbone. Star topology connects devices to a central switch or hub.",
        "Ring topology connects devices in a circular arrangement. Mesh topology provides multiple connections between nodes.",
        "Tree topology organizes devices in a hierarchical structure. Hybrid topology combines two or more different topology types.",
        "The choice of topology affects cost, reliability, scalability, installation complexity and network performance."
      ],
      diagram: "topologies",
      table: {
        headers: ["Topology", "Structure", "Advantages", "Limitations"],
        rows: [
          ["Bus", "Shared backbone cable", "Simple and economical for small networks", "Backbone failure affects the network"],
          ["Star", "Devices connected to central device", "Easy management and fault isolation", "Central device is a dependency"],
          ["Ring", "Devices connected in a closed loop", "Organized communication arrangement", "A link failure can disrupt some ring designs"],
          ["Mesh", "Multiple interconnections", "High redundancy and reliability", "Cost and complexity"],
          ["Tree", "Hierarchical arrangement", "Scalable and structured", "Dependence on higher-level links"],
          ["Hybrid", "Combination of topologies", "Flexible design", "More complex management"]
        ]
      }
    },

    {
      id: "communication-modes",
      title: "5. Modes of Data Communication",
      paragraphs: [
        "Data communication modes describe the direction in which information flows between communicating devices.",
        "Simplex communication allows data transmission in only one direction. Half-duplex communication allows both devices to transmit, but not simultaneously.",
        "Full-duplex communication allows both devices to transmit and receive data simultaneously.",
        "The communication mode is selected according to application requirements and the capabilities of the communication medium."
      ],
      diagram: "communication-modes",
      table: {
        headers: ["Mode", "Direction", "Example"],
        rows: [
          ["Simplex", "One direction only", "Traditional broadcast transmission"],
          ["Half-duplex", "Both directions, one at a time", "Walkie-talkie communication"],
          ["Full-duplex", "Both directions simultaneously", "Telephone conversation"]
        ]
      }
    },

    {
      id: "osi-model",
      title: "6. OSI Reference Model",
      paragraphs: [
        "The Open Systems Interconnection (OSI) model is a conceptual reference model developed by the International Organization for Standardization (ISO). It divides network communication into seven layers.",
        "Each layer performs specific functions and provides services to the layer above it. This layered architecture makes network design easier to understand, develop and troubleshoot.",
        "The Physical layer transmits raw bits through the medium. The Data Link layer handles framing and local link delivery. The Network layer provides logical addressing and routing.",
        "The Transport layer supports end-to-end data delivery. The Session layer manages communication sessions. The Presentation layer handles data representation, translation and related functions. The Application layer provides network services to user applications."
      ],
      diagram: "osi",
      table: {
        headers: ["Layer", "Name", "Main responsibility", "Examples"],
        rows: [
          ["7", "Application", "Network services for applications", "HTTP, FTP, SMTP, DNS"],
          ["6", "Presentation", "Data representation and translation", "Encoding, encryption, compression"],
          ["5", "Session", "Session establishment and management", "Session control"],
          ["4", "Transport", "End-to-end transport and reliability", "TCP, UDP"],
          ["3", "Network", "Logical addressing and routing", "IP, ICMP"],
          ["2", "Data Link", "Framing and local link delivery", "Ethernet, MAC"],
          ["1", "Physical", "Transmission of raw bits", "Cables, connectors, radio signals"]
        ]
      },
      points: [
        "The OSI model contains seven layers.",
        "Each layer has a defined responsibility.",
        "The model separates network functions into manageable sections.",
        "It helps explain communication between different systems.",
        "It provides a useful framework for troubleshooting."
      ]
    },

    {
      id: "physical-datalink",
      title: "7. Physical and Data Link Layers",
      paragraphs: [
        "The Physical layer is the lowest layer of the OSI model. It is responsible for transmitting raw bits through a physical or wireless communication medium.",
        "It defines electrical, mechanical, timing and physical interface characteristics. Examples include cable specifications, connectors, signal levels and transmission rates.",
        "The Data Link layer provides node-to-node data delivery over a local communication link. It organizes bits into frames and performs functions such as medium access control and error detection.",
        "The Data Link layer commonly includes Logical Link Control (LLC) and Media Access Control (MAC) functions in IEEE LAN architectures."
      ],
      points: [
        "Physical layer transmits raw bits.",
        "Data Link layer organizes data into frames.",
        "MAC addresses are used for local link identification in Ethernet and Wi-Fi.",
        "Error detection helps identify corrupted frames.",
        "Media access methods control how devices use a shared medium."
      ]
    },

    {
      id: "network-transport",
      title: "8. Network and Transport Layers",
      paragraphs: [
        "The Network layer is responsible for logical addressing and forwarding packets between networks. IP is the main protocol used for this function in the internet architecture.",
        "Routers use destination IP addresses and routing information to forward packets towards their destinations.",
        "The Transport layer provides communication between application processes on different hosts. It uses port numbers to identify application endpoints.",
        "TCP provides connection-oriented reliable byte-stream delivery using acknowledgements, sequencing and retransmission. UDP provides connectionless datagram delivery with lower protocol overhead but without built-in reliable delivery."
      ],
      table: {
        headers: ["Feature", "TCP", "UDP"],
        rows: [
          ["Connection", "Connection-oriented", "Connectionless"],
          ["Reliability", "Reliable delivery mechanisms", "No built-in delivery guarantee"],
          ["Ordering", "Maintains byte-stream order", "No built-in ordering guarantee"],
          ["Overhead", "Generally higher", "Generally lower"],
          ["Applications", "Web, file transfer and email", "DNS queries, streaming and real-time applications"]
        ]
      },
      points: [
        "Network layer handles logical addressing and routing.",
        "IP provides addressing and packet forwarding.",
        "Transport layer supports process-to-process communication.",
        "TCP provides reliable ordered byte-stream delivery.",
        "UDP provides lightweight datagram communication."
      ]
    },

    {
      id: "tcp-ip",
      title: "9. TCP/IP Reference Model",
      paragraphs: [
        "The TCP/IP model is the protocol architecture used by the internet. It describes how data moves between communicating devices through a set of network protocols.",
        "The commonly taught four-layer TCP/IP model consists of the Application, Transport, Internet and Network Access layers.",
        "The Application layer provides services used by applications. The Transport layer provides process-to-process communication. The Internet layer handles logical addressing and routing. The Network Access layer manages communication over the local network medium.",
        "The TCP/IP model combines some responsibilities that are separated into different layers in the OSI model."
      ],
      diagram: "tcpip",
      table: {
        headers: ["TCP/IP layer", "Main function", "Example protocols"],
        rows: [
          ["Application", "Application-level network services", "HTTP, HTTPS, DNS, SMTP, FTP"],
          ["Transport", "Process-to-process communication", "TCP, UDP"],
          ["Internet", "Logical addressing and routing", "IPv4, IPv6, ICMP"],
          ["Network Access", "Local network transmission and framing", "Ethernet, Wi-Fi"]
        ]
      }
    },

    {
      id: "model-comparison",
      title: "10. Comparison of OSI and TCP/IP Models",
      paragraphs: [
        "The OSI model is primarily a reference framework for understanding network communication. The TCP/IP model represents the practical protocol architecture used for internet communication.",
        "The OSI model contains seven layers, while the commonly used TCP/IP model contains four layers.",
        "The OSI Session and Presentation layers are generally included within the TCP/IP Application layer. The OSI Physical and Data Link layers are represented within the TCP/IP Network Access layer.",
        "Both models use layered communication principles and help explain how data moves between applications and communication media."
      ],
      diagram: "comparison",
      table: {
        headers: ["OSI model", "TCP/IP model"],
        rows: [
          ["Application", "Application"],
          ["Presentation", "Application"],
          ["Session", "Application"],
          ["Transport", "Transport"],
          ["Network", "Internet"],
          ["Data Link", "Network Access"],
          ["Physical", "Network Access"]
        ]
      }
    },

    {
      id: "protocols",
      title: "11. Common Network Protocols",
      paragraphs: [
        "A network protocol is a set of rules that defines how devices exchange information. Protocols specify message formats, addressing, communication procedures and error handling.",
        "HTTP and HTTPS are used for web communication. DNS translates domain names into IP addresses. FTP supports file transfer, while SMTP is used to send email.",
        "TCP and UDP provide transport services. IP provides logical addressing and packet forwarding. DHCP automatically provides network configuration to devices.",
        "Protocols work together across different layers to support complete communication between applications."
      ],
      table: {
        headers: ["Protocol", "Purpose", "Typical layer"],
        rows: [
          ["HTTP", "Web communication", "Application"],
          ["HTTPS", "Secure web communication", "Application"],
          ["DNS", "Name resolution", "Application"],
          ["DHCP", "Automatic network configuration", "Application"],
          ["FTP", "File transfer", "Application"],
          ["SMTP", "Sending email", "Application"],
          ["TCP", "Reliable transport", "Transport"],
          ["UDP", "Datagram transport", "Transport"],
          ["IP", "Logical addressing and routing", "Internet / Network"],
          ["ICMP", "Network diagnostics and error reporting", "Internet / Network"]
        ]
      }
    },

    {
      id: "transmission-media",
      title: "12. Network Transmission Media",
      paragraphs: [
        "Transmission media provide the path through which data signals travel between network devices. They are classified into guided and unguided media.",
        "Guided media use a physical path to carry signals. Examples include twisted-pair cables, coaxial cables and optical fiber.",
        "Unguided media transmit signals through free space using electromagnetic waves. Examples include radio waves, microwaves and infrared communication.",
        "The choice of transmission medium depends on distance, bandwidth, cost, interference, security and installation requirements."
      ],
      diagram: "media",
      table: {
        headers: ["Medium", "Type", "Characteristics"],
        rows: [
          ["Twisted pair", "Guided", "Economical and commonly used in LANs"],
          ["Coaxial cable", "Guided", "Shielded construction and good noise protection"],
          ["Optical fiber", "Guided", "High bandwidth and immunity to electromagnetic interference"],
          ["Radio waves", "Unguided", "Supports wireless communication"],
          ["Microwaves", "Unguided", "Used in directional wireless links"],
          ["Infrared", "Unguided", "Common in short-range line-of-sight applications"]
        ]
      }
    },

    {
      id: "network-devices",
      title: "13. Networking Devices",
      paragraphs: [
        "Networking devices connect systems and control the movement of data across a network.",
        "A repeater regenerates or retimes signals to extend a communication segment. A hub broadcasts incoming signals to its connected ports.",
        "A switch forwards Ethernet frames using MAC address information. A router forwards packets between different IP networks using routing information.",
        "A bridge connects LAN segments at the Data Link layer. A gateway can connect systems that use different protocols or architectures. A wireless access point allows wireless devices to connect to a network."
      ],
      diagram: "devices",
      table: {
        headers: ["Device", "Main function", "OSI layer association"],
        rows: [
          ["Repeater", "Regenerates or retimes signals", "Physical"],
          ["Hub", "Repeats signals to multiple ports", "Physical"],
          ["Bridge", "Connects LAN segments", "Data Link"],
          ["Switch", "Forwards frames using MAC addresses", "Data Link"],
          ["Router", "Forwards packets between networks", "Network"],
          ["Gateway", "Connects different systems or protocols", "Depends on function"],
          ["Access point", "Connects wireless clients to a network", "Data Link / Physical"]
        ]
      }
    },

    {
      id: "encapsulation",
      title: "14. Data Encapsulation and Decapsulation",
      paragraphs: [
        "Encapsulation is the process of adding protocol information to data as it moves down the layers of a network architecture before transmission.",
        "At the Application layer, the information is represented as application data. The Transport layer adds transport information such as port numbers and creates a segment or datagram.",
        "The Internet layer adds IP addressing information and creates an IP packet. The Network Access layer places the packet into a frame and prepares it for transmission through the medium.",
        "At the receiving device, decapsulation takes place in the reverse order. Each layer processes and removes its corresponding protocol information before passing the remaining data to the next layer."
      ],
      diagram: "encapsulation",
      table: {
        headers: ["Layer", "Data unit"],
        rows: [
          ["Application", "Data"],
          ["Transport", "Segment or datagram"],
          ["Internet / Network", "Packet"],
          ["Network Access / Data Link", "Frame"],
          ["Physical", "Bits"]
        ]
      },
      points: [
        "Encapsulation adds protocol headers during transmission.",
        "Each layer provides services to the layer above it.",
        "Decapsulation removes and processes protocol information at the receiver.",
        "The names of data units help identify the layer processing them."
      ]
    }
  ],

  workedExamples: [
    {
      title: "Example 1: Identify the network type",
      problem: "An organization connects computers in its office building using Ethernet switches. Identify the network type.",
      steps: [
        "The computers are connected within one building.",
        "The geographical coverage is limited.",
        "The network provides local resource and information sharing.",
        "Therefore, it is classified as a Local Area Network."
      ],
      answer: "The network is a LAN."
    },
    {
      title: "Example 2: Identify the OSI layer",
      problem: "A router examines destination IP addresses to forward packets. Identify the corresponding OSI layer.",
      steps: [
        "IP addresses provide logical addressing.",
        "Packet forwarding between networks is a routing function.",
        "Routing is associated with the Network layer.",
        "Therefore, the corresponding OSI layer is Layer 3."
      ],
      answer: "Network layer (Layer 3)."
    },
    {
      title: "Example 3: Calculate transmission time",
      problem: "A 12 MB file is transmitted over a 24 Mbps connection. Calculate the ideal transmission time, assuming 1 MB = 10⁶ bytes and ignoring overhead.",
      steps: [
        "File size = 12 × 10⁶ bytes.",
        "Convert to bits: 12 × 10⁶ × 8 = 96 × 10⁶ bits.",
        "Transmission rate = 24 × 10⁶ bits/s.",
        "Time = Data size / Data rate.",
        "Time = 96 × 10⁶ / 24 × 10⁶.",
        "Therefore, time = 4 seconds."
      ],
      answer: "The ideal transmission time is 4 seconds."
    },
    {
      title: "Example 4: Calculate the number of network layers",
      problem: "How many layers are present in the OSI model and the commonly taught TCP/IP model?",
      steps: [
        "The OSI reference model contains seven layers.",
        "The TCP/IP model commonly contains four layers.",
        "Difference = 7 − 4.",
        "Therefore, the OSI model has three more layers."
      ],
      answer: "OSI has 7 layers; TCP/IP has 4 layers."
    }
  ],

  quickRevision: [
    "A computer network connects devices for communication and resource sharing.",
    "PAN, LAN, MAN and WAN are common network categories.",
    "Network topology describes device and link arrangement.",
    "Bus, star, ring, mesh, tree and hybrid are common topologies.",
    "Simplex supports one-way communication.",
    "Half-duplex supports two-way communication one direction at a time.",
    "Full-duplex supports simultaneous two-way communication.",
    "The OSI model contains seven layers.",
    "The TCP/IP model commonly contains four layers.",
    "TCP provides reliable ordered byte-stream delivery.",
    "UDP provides connectionless datagram communication.",
    "IP provides logical addressing and packet forwarding.",
    "DNS translates domain names into IP addresses.",
    "Switches forward frames using MAC addresses.",
    "Routers forward packets between IP networks.",
    "Guided media include twisted pair, coaxial cable and optical fiber.",
    "Encapsulation adds protocol information before transmission.",
    "Decapsulation processes protocol information at the receiver."
  ],

  importantQuestions: [
    "Define a computer network and explain its advantages.",
    "Explain the basic components of a computer communication network.",
    "Differentiate between PAN, LAN, MAN and WAN.",
    "Explain different network topologies with diagrams.",
    "Compare simplex, half-duplex and full-duplex communication.",
    "Draw and explain the seven layers of the OSI reference model.",
    "Explain the functions of the Physical and Data Link layers.",
    "Describe the Network and Transport layers.",
    "Draw and explain the TCP/IP reference model.",
    "Compare the OSI and TCP/IP models.",
    "Explain common networking protocols and their applications.",
    "Differentiate between guided and unguided transmission media.",
    "Explain the functions of hub, switch, router, bridge and gateway.",
    "Explain data encapsulation and decapsulation with a diagram.",
    "Solve numerical problems involving data transmission time."
  ]
};
