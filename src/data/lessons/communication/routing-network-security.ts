export const routingNetworkSecurityLesson = {
  id: "csn-5-2",
  title: "Routing and Network Security",
  duration: "65–75 minutes",

  introduction:
    "Routing and network security are two essential aspects of computer communication networks. Routing determines how data packets travel from a source network to a destination network. Network security protects communication systems, devices and information from unauthorized access, modification and disruption. Together, routing and security provide efficient and protected communication across interconnected networks.",

  objectives: [
    "Understand the fundamentals and purpose of routing.",
    "Explain how routers forward IP packets.",
    "Understand routing tables and their entries.",
    "Differentiate between static and dynamic routing.",
    "Explain distance-vector and link-state routing.",
    "Understand IPv4 addressing and subnet masks.",
    "Understand the purpose of network security.",
    "Explain confidentiality, integrity and availability.",
    "Identify common network security threats.",
    "Understand firewalls, encryption and secure communication."
  ],

  sections: [
    {
      id: "routing-introduction",
      title: "1. Introduction to Routing",
      paragraphs: [
        "Routing is the process of selecting a path through which data packets travel from a source network to a destination network. It is an important function of the Network layer of the OSI model.",
        "When a device sends information to another device on a different network, the packet is generally forwarded through one or more routers.",
        "A router examines the destination IP address of an incoming packet and uses its routing table to determine the next hop or outgoing interface.",
        "Routing allows multiple independent networks to communicate and forms a fundamental part of the internet."
      ],
      points: [
        "Routing connects different IP networks.",
        "Routers make forwarding decisions using destination IP addresses.",
        "Routing tables contain information about available network paths.",
        "A packet may pass through multiple routers before reaching its destination.",
        "Routing supports communication across local, regional and global networks."
      ]
    },

    {
      id: "router-working",
      title: "2. Working of a Router",
      paragraphs: [
        "A router is a networking device that forwards IP packets between different networks. It connects separate network segments and determines where packets should be sent next.",
        "When a router receives a frame, it processes the frame and examines the IP packet. It reads the destination IP address and searches its routing table for a suitable route.",
        "The router selects the most specific matching route, commonly called the longest-prefix match. If a matching route exists, the router forwards the packet through the selected outgoing interface or next-hop router.",
        "If no specific route is found, the router may use a configured default route. If no usable route exists, the packet is discarded and an error may be reported."
      ],
      diagram: "router",
      points: [
        "Receive the incoming frame.",
        "Process the frame and inspect the IP packet.",
        "Read the destination IP address.",
        "Search the routing table.",
        "Select the best matching route.",
        "Forward the packet through the appropriate interface.",
        "If no usable route exists, discard the packet or follow the applicable error-handling procedure."
      ]
    },

    {
      id: "routing-table",
      title: "3. Routing Table",
      paragraphs: [
        "A routing table is a data structure maintained by a router that contains information about destination networks and how to reach them.",
        "Each routing entry generally identifies a destination network, prefix length, next-hop address or outgoing interface, and route preference or metric.",
        "The router compares the destination IP address of a packet with routing table entries. When multiple entries match, the longest matching network prefix is normally preferred.",
        "A default route is used when no more specific route matches the destination. In IPv4, the default route is represented as 0.0.0.0/0."
      ],
      diagram: "table",
      table: {
        headers: ["Routing entry", "Meaning"],
        rows: [
          ["Destination network", "The network that can be reached"],
          ["Prefix length", "Identifies the network portion of the address"],
          ["Next hop", "The next router to which the packet is sent"],
          ["Outgoing interface", "The local interface used for forwarding"],
          ["Metric", "A value used to compare routes within a routing protocol"],
          ["Default route", "A route used when no more specific route matches"]
        ]
      }
    },

    {
      id: "routing-types",
      title: "4. Types of Routing",
      paragraphs: [
        "Routing can be classified according to how routes are configured and maintained.",
        "Static routing uses routes manually configured by a network administrator. These routes do not automatically change in response to topology changes unless manually updated or managed through additional mechanisms.",
        "Dynamic routing uses routing protocols to exchange network reachability information between routers. Routers can update their routing information when network conditions or topology change.",
        "Default routing sends packets to a predefined next hop when no more specific route is available."
      ],
      diagram: "routing-types",
      table: {
        headers: ["Feature", "Static routing", "Dynamic routing"],
        rows: [
          ["Configuration", "Manually configured", "Learned through routing protocols"],
          ["Updates", "Usually requires manual changes", "Can adapt automatically"],
          ["Resource usage", "Generally low protocol overhead", "Uses processing and network resources"],
          ["Scalability", "Suitable for smaller or stable networks", "Suitable for larger changing networks"],
          ["Administration", "Requires manual route management", "Requires protocol configuration and monitoring"],
          ["Examples", "Manually configured routes", "RIP, OSPF, BGP"]
        ]
      },
      points: [
        "Static routing is useful in small and predictable network environments.",
        "Dynamic routing is useful when networks have multiple paths or changing topology.",
        "Default routes provide a general forwarding path."
      ]
    },

    {
      id: "dynamic-routing",
      title: "5. Dynamic Routing Protocols",
      paragraphs: [
        "Dynamic routing protocols allow routers to exchange information about reachable networks and select routes automatically.",
        "Routing protocols use different methods to calculate and select paths. Two important categories are distance-vector routing and link-state routing.",
        "Distance-vector protocols exchange information about destination networks and their distance. Routers use this information to update their routing tables.",
        "Link-state protocols build a representation of network topology. Routers use this information to calculate shortest paths.",
        "Examples include RIP, OSPF and BGP. RIP is a distance-vector protocol, OSPF is a link-state protocol, and BGP is a path-vector protocol used for routing between autonomous systems."
      ],
      diagram: "protocols",
      table: {
        headers: ["Protocol", "Category", "Main characteristic"],
        rows: [
          ["RIP", "Distance-vector", "Uses hop count as its routing metric"],
          ["OSPF", "Link-state", "Uses link-state information and shortest-path calculation"],
          ["BGP", "Path-vector", "Exchanges reachability information between autonomous systems"]
        ]
      }
    },

    {
      id: "ip-addressing",
      title: "6. IP Addressing Fundamentals",
      paragraphs: [
        "An Internet Protocol address is a logical address assigned to a network interface. It helps identify a device's network location and supports packet delivery across interconnected networks.",
        "IPv4 uses a 32-bit address, usually written in dotted-decimal notation as four octets. Each octet represents eight bits and has a decimal value from 0 to 255.",
        "For example, 192.168.1.10 is an IPv4 address. The address is divided into network and host portions according to its subnet mask or prefix length.",
        "IPv6 uses 128-bit addresses and was developed to provide a much larger address space and additional protocol capabilities."
      ],
      diagram: "ip",
      table: {
        headers: ["Feature", "IPv4", "IPv6"],
        rows: [
          ["Address size", "32 bits", "128 bits"],
          ["Notation", "Dotted decimal", "Colon-separated hexadecimal"],
          ["Example", "192.168.1.10", "2001:db8::10"],
          ["Address space", "Approximately 4.3 billion addresses", "Very large 128-bit address space"],
          ["Broadcast", "Supports broadcast", "Does not use broadcast; uses multicast and other mechanisms"]
        ]
      }
    },

    {
      id: "subnetting",
      title: "7. Subnet Masks and Subnetting",
      paragraphs: [
        "A subnet mask identifies which bits of an IPv4 address represent the network portion and which bits represent the host portion.",
        "Subnetting is the process of dividing a larger IP network into smaller logical networks. It improves address organization and allows administrators to structure networks according to departments, locations or operational requirements.",
        "A subnet mask of 255.255.255.0 corresponds to the prefix /24. The first 24 bits identify the network portion, while the remaining eight bits identify host addresses within that subnet.",
        "For a conventional IPv4 subnet with h host bits, the number of usable host addresses is generally 2^h - 2. This traditional calculation excludes the network and broadcast addresses. Special-purpose subnet sizes and point-to-point conventions have exceptions."
      ],
      formula: [
        { label: "IPv4 address length", expression: "32\\\\text{ bits}" },
        { label: "Number of addresses in a subnet", expression: "2^h" },
        { label: "Traditional usable host addresses", expression: "2^h - 2" }
      ],
      table: {
        headers: ["Prefix", "Subnet mask", "Total addresses", "Traditional usable hosts"],
        rows: [
          ["/24", "255.255.255.0", "256", "254"],
          ["/25", "255.255.255.128", "128", "126"],
          ["/26", "255.255.255.192", "64", "62"],
          ["/27", "255.255.255.224", "32", "30"],
          ["/28", "255.255.255.240", "16", "14"]
        ]
      }
    },

    {
      id: "network-security",
      title: "8. Introduction to Network Security",
      paragraphs: [
        "Network security refers to the policies, technologies and practices used to protect network infrastructure, connected devices and transmitted information.",
        "The main objective is to prevent unauthorized access, misuse, modification, disclosure and disruption of network resources.",
        "Network security uses multiple protective mechanisms, including access control, authentication, encryption, firewalls, monitoring, secure configuration and regular updates.",
        "Security is not achieved through a single device or software product. It requires coordinated protection across users, devices, applications and network infrastructure."
      ],
      diagram: "security",
      points: [
        "Protect sensitive information from unauthorized disclosure.",
        "Prevent unauthorized modification of data.",
        "Maintain the availability of network services.",
        "Verify the identity of users and devices.",
        "Monitor network activity and respond to security incidents.",
        "Reduce vulnerabilities through secure configuration and updates."
      ]
    },

    {
      id: "cia-triad",
      title: "9. Fundamental Principles of Network Security",
      paragraphs: [
        "The CIA triad is a widely used information security model consisting of confidentiality, integrity and availability.",
        "Confidentiality ensures that information is accessible only to authorized users or systems. Encryption and access controls are common mechanisms used to support confidentiality.",
        "Integrity ensures that information remains accurate and has not been modified in an unauthorized manner. Hash functions, digital signatures and controlled access support integrity.",
        "Availability ensures that authorized users can access information and services when required. Redundancy, backups, maintenance and resilient infrastructure support availability.",
        "Authentication and authorization are also important security concepts. Authentication verifies identity, while authorization determines which resources or operations an authenticated identity is permitted to access."
      ],
      diagram: "cia",
      table: {
        headers: ["Principle", "Meaning", "Example mechanism"],
        rows: [
          ["Confidentiality", "Prevent unauthorized disclosure", "Encryption and access control"],
          ["Integrity", "Prevent or detect unauthorized modification", "Hash functions and digital signatures"],
          ["Availability", "Keep services accessible", "Redundancy and backups"],
          ["Authentication", "Verify identity", "Passwords and multi-factor authentication"],
          ["Authorization", "Control permitted actions", "Role-based access control"]
        ]
      }
    },

    {
      id: "security-threats",
      title: "10. Common Network Security Threats",
      paragraphs: [
        "A network security threat is a potential event or activity that can compromise the confidentiality, integrity or availability of network resources.",
        "Malware is malicious software designed to perform unauthorized or harmful activities. It includes viruses, worms, trojans and ransomware.",
        "Phishing uses deceptive messages or websites to trick users into revealing sensitive information or performing unsafe actions.",
        "Denial-of-Service (DoS) attacks attempt to make a service unavailable by overwhelming or exhausting its resources. Distributed Denial-of-Service (DDoS) attacks involve multiple sources.",
        "Man-in-the-Middle attacks involve an unauthorized party intercepting or potentially modifying communication between endpoints.",
        "Unauthorized access, password attacks, spoofing and unpatched vulnerabilities are other important security concerns."
      ],
      table: {
        headers: ["Threat", "Description", "General protection"],
        rows: [
          ["Malware", "Malicious software affecting systems or data", "Endpoint protection and updates"],
          ["Phishing", "Deceptive communication intended to steal information", "User awareness and message verification"],
          ["DoS / DDoS", "Disruption through excessive or distributed traffic", "Traffic filtering and service resilience"],
          ["Man-in-the-Middle", "Interception of communication", "Authenticated encryption and certificate validation"],
          ["Spoofing", "Impersonation of a trusted identity or address", "Authentication and network validation"],
          ["Password attacks", "Attempts to compromise account credentials", "Strong passwords and multi-factor authentication"],
          ["Unpatched vulnerabilities", "Exploitation of known software weaknesses", "Timely security updates"]
        ]
      }
    },

    {
      id: "firewalls",
      title: "11. Firewalls and Network Access Control",
      paragraphs: [
        "A firewall is a hardware device, software application or integrated security function that monitors and controls network traffic according to configured security rules.",
        "Firewalls commonly examine source and destination addresses, protocol information and port numbers. More advanced firewalls can inspect connection state and application-level information.",
        "A packet-filtering firewall makes decisions based on packet header information. A stateful firewall tracks active connections and evaluates packets in the context of those connections.",
        "A proxy firewall acts as an intermediary between clients and destination services. A next-generation firewall may combine traditional filtering with application awareness and additional security capabilities.",
        "Access control lists (ACLs) define rules that permit or deny selected traffic. Network segmentation can limit communication between different parts of an organization."
      ],
      diagram: "firewall",
      table: {
        headers: ["Firewall type", "Working principle"],
        rows: [
          ["Packet-filtering", "Evaluates packet header fields against rules"],
          ["Stateful inspection", "Tracks connection state and related traffic"],
          ["Proxy firewall", "Acts as an intermediary for communication"],
          ["Next-generation firewall", "Combines traffic filtering with advanced inspection features"]
        ]
      }
    },

    {
      id: "encryption",
      title: "12. Encryption and Secure Communication",
      paragraphs: [
        "Encryption converts readable information called plaintext into an unreadable form called ciphertext using a cryptographic algorithm and key.",
        "Decryption converts ciphertext back into readable information using the appropriate key.",
        "Symmetric encryption uses the same secret key for encryption and decryption. It is generally efficient for protecting large amounts of data.",
        "Asymmetric encryption uses a mathematically related public-key and private-key pair. It supports functions such as key establishment and digital signatures.",
        "Hash functions produce a fixed-length digest from input data. A cryptographic hash is designed to make it computationally difficult to recover the original input or find a different input with the same digest.",
        "HTTPS uses HTTP over a secure channel provided by TLS. TLS supports authentication and encryption to protect communication between a client and a server."
      ],
      diagram: "encryption",
      table: {
        headers: ["Technique", "Purpose", "Important property"],
        rows: [
          ["Symmetric encryption", "Protect data using a shared secret key", "Same secret key is used for encryption and decryption"],
          ["Asymmetric cryptography", "Support public-key operations", "Uses a public and private key pair"],
          ["Hash function", "Create a fixed-length digest", "Designed to be one-way"],
          ["Digital signature", "Support authenticity and integrity verification", "Uses private-key signing and public-key verification"],
          ["TLS", "Protect communication over networks", "Supports authentication and encrypted communication"]
        ]
      }
    },

    {
      id: "security-practices",
      title: "13. Network Security Best Practices",
      paragraphs: [
        "Effective network security requires preventive, detective and corrective controls. Organizations should combine technical protection with policies and user awareness.",
        "Strong authentication reduces the risk of unauthorized account access. Multi-factor authentication adds an additional verification factor.",
        "Regular updates help address known software vulnerabilities. Firewalls, network segmentation and secure configurations reduce unnecessary exposure.",
        "Backups help restore information after accidental loss, hardware failure or security incidents. Monitoring and logging support the identification and investigation of unusual activity.",
        "Security policies should define acceptable usage, access permissions, data handling, incident reporting and recovery responsibilities."
      ],
      points: [
        "Use strong, unique passwords and multi-factor authentication.",
        "Keep operating systems, applications and network devices updated.",
        "Apply least-privilege access permissions.",
        "Use secure protocols and encrypted connections.",
        "Configure firewalls and network segmentation appropriately.",
        "Maintain tested backups.",
        "Monitor network activity and investigate unusual events.",
        "Train users to recognize suspicious messages and requests."
      ]
    },

    {
      id: "routing-security-relationship",
      title: "14. Relationship Between Routing and Network Security",
      paragraphs: [
        "Routing and security work together to maintain reliable communication across networks. Routing provides connectivity, while security controls determine which communication is permitted and how information is protected.",
        "A network may use routers to divide traffic between departments, locations and external networks. Firewalls and access control policies can then restrict communication according to organizational requirements.",
        "Secure routing practices include protecting routing protocol exchanges, controlling management access, validating routing information and monitoring unexpected route changes.",
        "Network segmentation, secure management protocols, route filtering and monitoring help reduce the risk of unauthorized network access and routing disruptions."
      ],
      diagram: "integrated",
      points: [
        "Routers provide paths between networks.",
        "Firewalls enforce traffic policies.",
        "Access controls restrict unauthorized communication.",
        "Encryption protects data in transit.",
        "Monitoring helps detect unusual network behavior."
      ]
    }
  ],

  workedExamples: [
    {
      title: "Example 1: Identify the next-hop function",
      problem: "A router receives a packet with destination address 192.168.2.20. It finds a matching route in its routing table with next hop 192.168.1.1. What does the router do?",
      steps: [
        "The router reads the destination IP address.",
        "It searches the routing table for a matching destination prefix.",
        "It selects the route whose next hop is 192.168.1.1.",
        "It forwards the packet towards that next-hop router."
      ],
      answer: "The packet is forwarded to the next hop 192.168.1.1."
    },
    {
      title: "Example 2: Calculate usable host addresses",
      problem: "Calculate the traditional number of usable IPv4 host addresses in a /26 subnet.",
      steps: [
        "IPv4 address length = 32 bits.",
        "Network prefix length = 26 bits.",
        "Host bits = 32 - 26 = 6.",
        "Total addresses = 2^6 = 64.",
        "Traditional usable hosts = 64 - 2 = 62."
      ],
      answer: "A /26 subnet contains 62 traditional usable host addresses."
    },
    {
      title: "Example 3: Identify the subnet mask",
      problem: "An IPv4 network uses the prefix /24. Identify its subnet mask.",
      steps: [
        "The first 24 bits of the mask are 1.",
        "The final 8 bits are 0.",
        "In dotted-decimal notation, this becomes 255.255.255.0."
      ],
      answer: "255.255.255.0"
    },
    {
      title: "Example 4: Select a routing protocol",
      problem: "A network requires a link-state routing protocol. Which protocol among RIP, OSPF and BGP is appropriate?",
      steps: [
        "RIP is a distance-vector routing protocol.",
        "OSPF is a link-state routing protocol.",
        "BGP is a path-vector routing protocol.",
        "Therefore, OSPF satisfies the requirement."
      ],
      answer: "OSPF."
    },
    {
      title: "Example 5: Identify the security principle",
      problem: "An organization encrypts confidential files so that unauthorized people cannot read their contents. Which security principle is being supported?",
      steps: [
        "The objective is to prevent unauthorized disclosure.",
        "Preventing unauthorized disclosure is the purpose of confidentiality.",
        "Encryption is a common mechanism used to support confidentiality."
      ],
      answer: "Confidentiality."
    }
  ],

  quickRevision: [
    "Routing selects paths for forwarding packets between networks.",
    "Routers use destination IP addresses and routing tables.",
    "The longest matching prefix is normally selected.",
    "A default IPv4 route is represented as 0.0.0.0/0.",
    "Static routes are manually configured.",
    "Dynamic routing protocols exchange reachability information.",
    "RIP is a distance-vector protocol.",
    "OSPF is a link-state protocol.",
    "BGP is a path-vector protocol.",
    "IPv4 uses 32-bit addresses.",
    "IPv6 uses 128-bit addresses.",
    "Subnetting divides a larger network into smaller logical networks.",
    "A /24 IPv4 prefix corresponds to 255.255.255.0.",
    "The CIA triad consists of confidentiality, integrity and availability.",
    "Authentication verifies identity; authorization controls permitted actions.",
    "Common threats include malware, phishing, spoofing, DoS and interception.",
    "Firewalls monitor and control network traffic according to rules.",
    "Symmetric encryption uses a shared secret key.",
    "Asymmetric cryptography uses public and private keys.",
    "TLS protects communication, and HTTPS uses HTTP over TLS.",
    "Network security combines prevention, detection and recovery."
  ],

  importantQuestions: [
    "Define routing and explain its importance in computer networks.",
    "Explain the working of a router with a neat diagram.",
    "What is a routing table? Explain its important fields.",
    "Differentiate between static and dynamic routing.",
    "Explain distance-vector and link-state routing.",
    "Compare RIP, OSPF and BGP.",
    "Explain IPv4 addressing and IPv6 addressing.",
    "What is subnetting? Explain the purpose of a subnet mask.",
    "Calculate the number of usable hosts in a /26 subnet.",
    "Define network security and explain its objectives.",
    "Explain the CIA triad with suitable examples.",
    "Differentiate between authentication and authorization.",
    "Explain common network security threats.",
    "What is a firewall? Explain different types of firewalls.",
    "Differentiate between symmetric and asymmetric encryption.",
    "Explain the role of TLS and HTTPS in secure communication.",
    "Discuss important network security best practices.",
    "Explain the relationship between routing and network security."
  ]
};
