export type LearningConcept = {
  id: string;
  title: string;
  description: string;
  objectives: string[];
};

export type CurriculumUnit = {
  id: string;
  title: string;
  description: string;
  concepts: LearningConcept[];
};

export type EceSubject = {
  id: string;
  code: string;
  title: string;
  description: string;
  units: CurriculumUnit[];
};

export const eceCurriculum: EceSubject[] = [
  {
    id: "communication-systems",
    code: "01",
    title: "Communication Systems & Networks",
    description: "Study analog and digital communication, wireless systems, antennas, satellite links, networking, radar and information theory.",
    units: [
      {
        id: "csn-u1",
        title: "Fundamentals of Analog and Digital Communication",
        description: "Understand communication systems, signals and modulation techniques.",
        concepts: [
          { id: "csn-1-1", title: "Introduction to Communication Systems", description: "Communication system models, elements, signals and applications.", objectives: ["Identify the elements of a communication system.", "Explain transmitter, channel and receiver functions.", "Differentiate analog and digital communication."] },
          { id: "csn-1-2", title: "Amplitude Modulation (AM)", description: "AM principles, modulation index, waveforms, bandwidth and power.", objectives: ["Explain amplitude modulation.", "Understand modulation index.", "Solve basic AM numerical problems."] },
          { id: "csn-1-3", title: "Frequency Modulation (FM)", description: "FM generation, frequency deviation, modulation index and bandwidth.", objectives: ["Explain frequency modulation.", "Compare AM and FM.", "Understand FM bandwidth."] },
          { id: "csn-1-4", title: "Digital Modulation: PSK and QAM", description: "Digital modulation principles, phase shift keying and quadrature amplitude modulation.", objectives: ["Explain digital modulation.", "Describe PSK and QAM.", "Compare digital modulation schemes."] }
        ]
      },
      {
        id: "csn-u2",
        title: "Wireless and Mobile Communication",
        description: "Explore cellular networks and generations of mobile communication.",
        concepts: [
          { id: "csn-2-1", title: "Cellular Communication Fundamentals", description: "Cellular architecture, frequency reuse, handoff and cell structure.", objectives: ["Explain cellular architecture.", "Understand frequency reuse.", "Describe handoff."] },
          { id: "csn-2-2", title: "4G LTE Architecture", description: "LTE architecture, radio access network and packet-based services.", objectives: ["Describe 4G architecture.", "Identify major network components.", "Explain LTE services."] },
          { id: "csn-2-3", title: "5G Network Architecture", description: "5G core, New Radio, network slicing and major use cases.", objectives: ["Explain 5G architecture.", "Understand network slicing.", "Identify 5G applications."] },
          { id: "csn-2-4", title: "Introduction to 6G Networks", description: "Emerging 6G concepts, research directions and anticipated capabilities.", objectives: ["Describe proposed 6G concepts.", "Identify emerging technologies.", "Compare 5G and 6G research directions."] }
        ]
      },
      {
        id: "csn-u3",
        title: "Antennas and Wave Propagation",
        description: "Study electromagnetic radiation, antenna characteristics and radio-frequency design.",
        concepts: [
          { id: "csn-3-1", title: "Electromagnetic Wave Propagation", description: "Electromagnetic waves, propagation mechanisms and radio-wave behavior.", objectives: ["Explain electromagnetic wave propagation.", "Identify propagation mechanisms.", "Understand frequency and wavelength."] },
          { id: "csn-3-2", title: "Antenna Fundamentals and Parameters", description: "Radiation pattern, gain, directivity, efficiency, polarization and bandwidth.", objectives: ["Explain antenna parameters.", "Interpret radiation patterns.", "Compare antenna characteristics."] },
          { id: "csn-3-3", title: "Antenna Types and Applications", description: "Common antenna structures, operating principles and applications.", objectives: ["Identify common antenna types.", "Explain their basic operation.", "Relate antennas to communication applications."] },
          { id: "csn-3-4", title: "Introduction to RF Design", description: "RF fundamentals, impedance matching and practical design considerations.", objectives: ["Understand RF design requirements.", "Explain impedance matching.", "Identify practical RF constraints."] }
        ]
      },
      {
        id: "csn-u4",
        title: "Satellite and Optical Fiber Communication",
        description: "Understand satellite links and optical communication systems.",
        concepts: [
          { id: "csn-4-1", title: "Satellite Communication Fundamentals", description: "Satellite communication models, components and frequency bands.", objectives: ["Explain satellite communication.", "Identify satellite link components.", "Describe communication frequency bands."] },
          { id: "csn-4-2", title: "Satellite Orbits and Link Systems", description: "LEO, MEO and GEO orbits, uplink, downlink and link characteristics.", objectives: ["Compare satellite orbits.", "Explain uplink and downlink.", "Understand satellite link behavior."] },
          { id: "csn-4-3", title: "Optical Fiber Fundamentals", description: "Fiber structure, light propagation, total internal reflection and fiber types.", objectives: ["Describe optical fiber construction.", "Explain light propagation.", "Differentiate fiber types."] },
          { id: "csn-4-4", title: "Optical Fiber Communication Systems", description: "Optical transmitters, receivers, attenuation, dispersion and applications.", objectives: ["Identify system components.", "Explain attenuation and dispersion.", "Describe fiber communication applications."] }
        ]
      },
      {
        id: "csn-u5",
        title: "Computer Networks, Radar and Information Theory",
        description: "Explore network protocols, navigation technologies and information coding.",
        concepts: [
          { id: "csn-5-1", title: "Computer Communication Networks", description: "Network models, OSI and TCP/IP layers, protocols and network devices.", objectives: ["Explain network architectures.", "Describe OSI and TCP/IP layers.", "Identify common network devices."] },
          { id: "csn-5-2", title: "Routing and Network Security", description: "Routing fundamentals, addressing, common security principles and threats.", objectives: ["Explain routing concepts.", "Understand network addressing.", "Identify basic security principles."] },
          { id: "csn-5-3", title: "Radar and Navigation Systems", description: "Radar fundamentals, tracking, sonar principles and GPS navigation.", objectives: ["Explain basic radar operation.", "Describe tracking and sonar applications.", "Understand GPS positioning."] },
          { id: "csn-5-4", title: "Information Theory and Error Control Coding", description: "Information measures, entropy, channel capacity, compression and error correction.", objectives: ["Understand information and entropy.", "Explain channel capacity.", "Describe error detection and correction."] }
        ]
      }
    ]
  },
  {
    id: "electronics-circuit-design",
    code: "02",
    title: "Electronics & Circuit Design",
    description: "Learn semiconductor devices, analog and digital circuits, network analysis and microwave engineering.",
    units: [
      {
        id: "ecd-u1",
        title: "Semiconductor Devices and Electronic Circuits",
        description: "Build a foundation in semiconductor physics and electronic devices.",
        concepts: [
          { id: "ecd-1-1", title: "Semiconductor Physics", description: "Energy bands, intrinsic and extrinsic semiconductors, carriers and doping.", objectives: ["Explain semiconductor properties.", "Differentiate intrinsic and extrinsic materials.", "Understand charge carriers."] },
          { id: "ecd-1-2", title: "PN Junction Diodes", description: "PN junction formation, biasing, V-I characteristics and diode applications.", objectives: ["Explain PN junction operation.", "Interpret diode characteristics.", "Identify diode applications."] },
          { id: "ecd-1-3", title: "Bipolar Junction Transistors", description: "BJT structure, operating regions, configurations and characteristics.", objectives: ["Explain BJT operation.", "Identify transistor regions.", "Compare BJT configurations."] },
          { id: "ecd-1-4", title: "MOSFET Devices", description: "MOS structure, enhancement and depletion modes and MOSFET characteristics.", objectives: ["Explain MOSFET operation.", "Differentiate MOSFET types.", "Interpret device characteristics."] }
        ]
      },
      {
        id: "ecd-u2",
        title: "Analog Circuits and Operational Amplifiers",
        description: "Study linear integrated circuits and analog signal-processing circuits.",
        concepts: [
          { id: "ecd-2-1", title: "Linear Integrated Circuits", description: "Integrated circuit fundamentals, ideal characteristics and applications.", objectives: ["Explain linear ICs.", "Identify ideal circuit characteristics.", "Describe common applications."] },
          { id: "ecd-2-2", title: "Operational Amplifier Fundamentals", description: "Op-amp characteristics, terminals, open-loop and closed-loop operation.", objectives: ["Explain an operational amplifier.", "Understand ideal op-amp assumptions.", "Describe feedback operation."] },
          { id: "ecd-2-3", title: "Op-Amp Applications", description: "Inverting, non-inverting, summing and difference amplifier circuits.", objectives: ["Analyze common op-amp circuits.", "Calculate circuit gain.", "Understand practical applications."] },
          { id: "ecd-2-4", title: "Active Filters and Oscillators", description: "Active filter responses, filter types and oscillator fundamentals.", objectives: ["Classify active filters.", "Understand frequency response.", "Explain oscillator operation."] }
        ]
      },
      {
        id: "ecd-u3",
        title: "Digital Electronics and Logic Design",
        description: "Understand Boolean logic and the design of digital circuits.",
        concepts: [
          { id: "ecd-3-1", title: "Number Systems and Logic Gates", description: "Binary, octal and hexadecimal systems, logic gates and truth tables.", objectives: ["Convert between number systems.", "Identify logic gates.", "Construct truth tables."] },
          { id: "ecd-3-2", title: "Boolean Algebra and Logic Simplification", description: "Boolean laws, De Morgan's theorems and logic minimization.", objectives: ["Apply Boolean laws.", "Use De Morgan's theorems.", "Simplify logic expressions."] },
          { id: "ecd-3-3", title: "Combinational Logic Circuits", description: "Adders, subtractors, multiplexers, demultiplexers, encoders and decoders.", objectives: ["Explain combinational circuits.", "Analyze common circuit blocks.", "Design basic logic functions."] },
          { id: "ecd-3-4", title: "Sequential Circuits and Flip-Flops", description: "Latches, flip-flops, registers, counters and sequential behavior.", objectives: ["Differentiate combinational and sequential circuits.", "Explain flip-flop operation.", "Understand registers and counters."] }
        ]
      },
      {
        id: "ecd-u4",
        title: "Network Theory and Circuit Analysis",
        description: "Develop methods for analyzing electrical networks and circuit responses.",
        concepts: [
          { id: "ecd-4-1", title: "Basic Electrical Quantities and Circuit Laws", description: "Voltage, current, resistance, power, Kirchhoff's laws and circuit elements.", objectives: ["Identify basic electrical quantities.", "Apply KVL and KCL.", "Analyze simple circuits."] },
          { id: "ecd-4-2", title: "Network Theorems", description: "Thevenin, Norton, superposition and maximum power transfer theorems.", objectives: ["Explain network theorems.", "Find equivalent circuits.", "Solve circuit problems."] },
          { id: "ecd-4-3", title: "DC Transient Analysis", description: "First-order RC and RL circuit responses and time constants.", objectives: ["Explain transient response.", "Calculate time constants.", "Analyze basic RC and RL circuits."] },
          { id: "ecd-4-4", title: "AC Circuit Analysis", description: "Sinusoidal steady state, phasors, impedance and AC power.", objectives: ["Use phasor representation.", "Calculate impedance.", "Analyze AC circuits."] }
        ]
      },
      {
        id: "ecd-u5",
        title: "Microwave Engineering",
        description: "Explore high-frequency circuit components and microwave network analysis.",
        concepts: [
          { id: "ecd-5-1", title: "Microwave Engineering Fundamentals", description: "Microwave frequency ranges, applications and high-frequency effects.", objectives: ["Define microwave frequency ranges.", "Identify applications.", "Understand high-frequency behavior."] },
          { id: "ecd-5-2", title: "Microwave Components", description: "High-frequency passive components and microwave devices.", objectives: ["Identify microwave components.", "Explain their functions.", "Relate components to system applications."] },
          { id: "ecd-5-3", title: "Waveguides", description: "Waveguide structure, modes, propagation and characteristics.", objectives: ["Explain waveguide operation.", "Understand propagation modes.", "Describe waveguide characteristics."] },
          { id: "ecd-5-4", title: "Scattering Parameters (S-Parameters)", description: "Incident and reflected waves, S-parameter definitions and network interpretation.", objectives: ["Explain S-parameters.", "Interpret basic S-parameter terms.", "Understand microwave network measurements."] }
        ]
      }
    ]
  },
  {
    id: "embedded-iot",
    code: "03",
    title: "Embedded Systems & Internet of Things",
    description: "Study microprocessors, embedded software, connected devices, sensors, robotics and automation.",
    units: [
      {
        id: "iot-u1",
        title: "Microprocessors and Microcontrollers",
        description: "Understand processor architecture and microcontroller programming.",
        concepts: [
          { id: "iot-1-1", title: "Microprocessor Fundamentals", description: "Processor organization, buses, registers, memory and instruction execution.", objectives: ["Explain microprocessor architecture.", "Identify processor components.", "Describe instruction execution."] },
          { id: "iot-1-2", title: "8085 Microprocessor Architecture", description: "8085 architecture, registers, pins, buses and instruction set overview.", objectives: ["Identify 8085 components.", "Explain its architecture.", "Understand instruction categories."] },
          { id: "iot-1-3", title: "8051 Microcontroller Architecture", description: "8051 CPU, memory organization, ports, timers and serial interface.", objectives: ["Explain 8051 architecture.", "Identify internal peripherals.", "Understand memory organization."] },
          { id: "iot-1-4", title: "ARM Processor Fundamentals", description: "ARM architecture, processor modes, registers and instruction concepts.", objectives: ["Describe ARM architecture.", "Identify register organization.", "Understand ARM applications."] }
        ]
      },
      {
        id: "iot-u2",
        title: "Embedded Systems and Real-Time Operating Systems",
        description: "Explore embedded hardware, firmware and real-time software.",
        concepts: [
          { id: "iot-2-1", title: "Embedded System Fundamentals", description: "Embedded system characteristics, components, constraints and applications.", objectives: ["Define embedded systems.", "Identify hardware and software components.", "Describe application areas."] },
          { id: "iot-2-2", title: "Embedded C and Firmware Development", description: "Firmware structure, peripheral programming and hardware interaction.", objectives: ["Explain firmware.", "Understand embedded programming.", "Relate code to hardware behavior."] },
          { id: "iot-2-3", title: "Real-Time Operating Systems", description: "Tasks, scheduling, priorities, interrupts and real-time constraints.", objectives: ["Explain RTOS concepts.", "Understand task scheduling.", "Describe interrupt handling."] },
          { id: "iot-2-4", title: "Hardware-Software Integration", description: "Device drivers, interfaces, debugging and embedded system integration.", objectives: ["Explain hardware-software interaction.", "Understand device drivers.", "Identify integration and debugging methods."] }
        ]
      },
      {
        id: "iot-u3",
        title: "Internet of Things and Connected Devices",
        description: "Understand sensing, connectivity, communication protocols and cloud integration.",
        concepts: [
          { id: "iot-3-1", title: "IoT Architecture and Fundamentals", description: "IoT layers, connected devices, gateways, services and application models.", objectives: ["Explain IoT architecture.", "Identify IoT components.", "Describe IoT use cases."] },
          { id: "iot-3-2", title: "Sensors and Actuators in IoT", description: "Sensor principles, actuator types, interfacing and data acquisition.", objectives: ["Classify sensors.", "Explain actuator operation.", "Understand device interfacing."] },
          { id: "iot-3-3", title: "Wireless IoT Communication", description: "Bluetooth, Zigbee and wireless connectivity concepts.", objectives: ["Explain wireless IoT links.", "Compare Bluetooth and Zigbee.", "Select connectivity for basic use cases."] },
          { id: "iot-3-4", title: "IoT Cloud Connectivity", description: "Device-to-cloud communication, data collection, dashboards and IoT services.", objectives: ["Explain cloud connectivity.", "Understand data flow.", "Describe IoT monitoring applications."] }
        ]
      },
      {
        id: "iot-u4",
        title: "Robotics and Automation",
        description: "Study basic robotic systems, motion components and control.",
        concepts: [
          { id: "iot-4-1", title: "Introduction to Robotics", description: "Robot components, configurations, degrees of freedom and applications.", objectives: ["Identify robot components.", "Explain degrees of freedom.", "Classify basic robot configurations."] },
          { id: "iot-4-2", title: "Actuators and Motor Drivers", description: "DC motors, servo motors, stepper motors and driver circuits.", objectives: ["Compare motor types.", "Explain motor driver functions.", "Understand actuator interfacing."] },
          { id: "iot-4-3", title: "Microcontroller-Based Robotic Systems", description: "Microcontroller control, sensor feedback and basic robotic integration.", objectives: ["Explain robotic control architecture.", "Understand sensor feedback.", "Describe controller integration."] },
          { id: "iot-4-4", title: "Basic Robot Kinematics", description: "Coordinate systems, position, orientation and introductory kinematic concepts.", objectives: ["Understand robot coordinate frames.", "Describe position and orientation.", "Interpret basic kinematic relationships."] }
        ]
      },
      {
        id: "iot-u5",
        title: "Embedded and IoT System Integration",
        description: "Bring processors, sensors, communication and software together in integrated systems.",
        concepts: [
          { id: "iot-5-1", title: "Embedded Communication Interfaces", description: "Serial communication concepts and common device interfaces.", objectives: ["Identify common interfaces.", "Explain serial communication.", "Understand device communication."] },
          { id: "iot-5-2", title: "IoT Data Flow and System Integration", description: "Sensor-to-device, gateway and cloud data paths.", objectives: ["Trace an IoT data path.", "Identify integration components.", "Explain end-to-end operation."] },
          { id: "iot-5-3", title: "Embedded System Testing and Debugging", description: "Testing methods, debugging tools and system validation.", objectives: ["Identify testing methods.", "Explain debugging workflows.", "Understand validation."] },
          { id: "iot-5-4", title: "Embedded and IoT Applications", description: "Representative applications in smart environments, industry and automation.", objectives: ["Identify application areas.", "Relate architecture to requirements.", "Evaluate basic design choices."] }
        ]
      }
    ]
  },
  {
    id: "vlsi-chip-design",
    code: "04",
    title: "VLSI & Chip Design",
    description: "Learn CMOS design, hardware description languages, low-power design, SoC architecture and FPGA prototyping.",
    units: [
      {
        id: "vlsi-u1",
        title: "VLSI Fundamentals and CMOS Design",
        description: "Understand integrated circuits, CMOS technology and basic chip design.",
        concepts: [
          { id: "vlsi-1-1", title: "Introduction to VLSI Design", description: "VLSI evolution, design levels, design flow and applications.", objectives: ["Define VLSI.", "Explain the design flow.", "Identify VLSI applications."] },
          { id: "vlsi-1-2", title: "MOS Transistor Fundamentals", description: "MOS transistor structure, operation and electrical characteristics.", objectives: ["Explain MOS operation.", "Identify transistor terminals.", "Understand device characteristics."] },
          { id: "vlsi-1-3", title: "CMOS Logic Gates", description: "CMOS inverter, NAND, NOR and complementary logic networks.", objectives: ["Explain CMOS logic.", "Analyze basic CMOS gates.", "Understand pull-up and pull-down networks."] },
          { id: "vlsi-1-4", title: "CMOS Circuit Characteristics", description: "Switching behavior, delay, loading and basic power considerations.", objectives: ["Understand switching behavior.", "Identify delay factors.", "Describe basic power components."] }
        ]
      },
      {
        id: "vlsi-u2",
        title: "VLSI Design Flow and Physical Layout",
        description: "Explore the stages that transform a circuit design into a physical chip layout.",
        concepts: [
          { id: "vlsi-2-1", title: "VLSI Design Methodology", description: "Specification, architecture, logic design and implementation stages.", objectives: ["Describe the design methodology.", "Identify design stages.", "Understand design deliverables."] },
          { id: "vlsi-2-2", title: "Combinational and Sequential CMOS Design", description: "CMOS implementation of combinational and sequential logic.", objectives: ["Understand logic implementation.", "Explain sequential structures.", "Relate logic to CMOS networks."] },
          { id: "vlsi-2-3", title: "Physical Layout Design", description: "Layout geometry, design rules, layers and layout verification concepts.", objectives: ["Explain layout design.", "Identify physical layers.", "Understand design-rule checking."] },
          { id: "vlsi-2-4", title: "IC Fabrication Fundamentals", description: "Overview of semiconductor wafer processing and integrated circuit fabrication.", objectives: ["Describe fabrication stages.", "Identify major process steps.", "Understand the relationship between layout and fabrication."] }
        ]
      },
      {
        id: "vlsi-u3",
        title: "Hardware Description Languages",
        description: "Represent, simulate and verify digital hardware using Verilog and VHDL.",
        concepts: [
          { id: "vlsi-3-1", title: "Introduction to HDL-Based Design", description: "Hardware description concepts, abstraction levels and digital design workflow.", objectives: ["Explain HDL design.", "Identify abstraction levels.", "Understand simulation-based design."] },
          { id: "vlsi-3-2", title: "Verilog Fundamentals", description: "Modules, ports, data types, operators and structural modeling.", objectives: ["Understand Verilog syntax.", "Create basic modules.", "Describe digital logic in Verilog."] },
          { id: "vlsi-3-3", title: "Verilog Behavioral and Sequential Modeling", description: "Procedural blocks, assignments, combinational and sequential descriptions.", objectives: ["Write behavioral descriptions.", "Model combinational logic.", "Model sequential logic."] },
          { id: "vlsi-3-4", title: "VHDL Fundamentals", description: "Entities, architectures, signals, processes and basic modeling.", objectives: ["Explain VHDL structure.", "Create basic entity and architecture blocks.", "Understand process-based modeling."] }
        ]
      },
      {
        id: "vlsi-u4",
        title: "Low-Power VLSI Design",
        description: "Understand power consumption and techniques used to reduce chip energy usage.",
        concepts: [
          { id: "vlsi-4-1", title: "Power Dissipation in CMOS Circuits", description: "Dynamic, short-circuit and static power components.", objectives: ["Identify power components.", "Explain switching power.", "Understand leakage power."] },
          { id: "vlsi-4-2", title: "Low-Power Design Techniques", description: "Voltage scaling, clock gating and architectural approaches to power reduction.", objectives: ["Explain low-power techniques.", "Compare power-saving approaches.", "Understand design trade-offs."] },
          { id: "vlsi-4-3", title: "Low-Power Architecture", description: "Power-aware architectural choices for battery-dependent and mobile devices.", objectives: ["Explain power-aware architecture.", "Identify design constraints.", "Relate architecture to energy use."] },
          { id: "vlsi-4-4", title: "Power, Performance and Area Trade-offs", description: "Evaluate design choices using power, performance and area considerations.", objectives: ["Explain PPA metrics.", "Understand trade-offs.", "Compare design alternatives."] }
        ]
      },
      {
        id: "vlsi-u5",
        title: "System-on-Chip and FPGA Design",
        description: "Understand integrated computing systems and programmable hardware prototyping.",
        concepts: [
          { id: "vlsi-5-1", title: "System-on-Chip Fundamentals", description: "SoC architecture, processors, memory, peripherals and interconnects.", objectives: ["Explain SoC architecture.", "Identify major components.", "Understand on-chip integration."] },
          { id: "vlsi-5-2", title: "SoC Interconnects and Peripherals", description: "Communication between on-chip components and peripheral integration.", objectives: ["Explain on-chip communication.", "Identify peripheral interfaces.", "Understand system integration."] },
          { id: "vlsi-5-3", title: "FPGA Architecture and Design", description: "Configurable logic blocks, routing resources and FPGA design concepts.", objectives: ["Explain FPGA architecture.", "Identify configurable resources.", "Understand programmable hardware."] },
          { id: "vlsi-5-4", title: "FPGA Prototyping and Verification", description: "HDL implementation, synthesis, simulation, testing and verification workflows.", objectives: ["Describe FPGA design workflow.", "Understand synthesis and simulation.", "Explain hardware verification."] }
        ]
      }
    ]
  },
  {
    id: "signals-systems",
    code: "05",
    title: "Signals, Systems & Emerging Tech",
    description: "Explore signal transforms, digital signal processing, control systems, image processing and biomedical instrumentation.",
    units: [
      {
        id: "sst-u1",
        title: "Signals and Systems Fundamentals",
        description: "Develop mathematical understanding of continuous-time and discrete-time signals and systems.",
        concepts: [
          { id: "sst-1-1", title: "Introduction to Signals and Systems", description: "Signal classification, system properties and continuous and discrete-time representations.", objectives: ["Classify signals.", "Explain system properties.", "Differentiate continuous and discrete-time signals."] },
          { id: "sst-1-2", title: "Fourier Series and Fourier Transform", description: "Frequency-domain representation, Fourier series and Fourier transform concepts.", objectives: ["Explain frequency-domain analysis.", "Understand Fourier series.", "Interpret Fourier transforms."] },
          { id: "sst-1-3", title: "Laplace Transform", description: "Laplace transform, region of convergence and system analysis applications.", objectives: ["Define the Laplace transform.", "Understand its properties.", "Apply it to basic system analysis."] },
          { id: "sst-1-4", title: "Z-Transform", description: "Z-transform, region of convergence and discrete-time system analysis.", objectives: ["Define the Z-transform.", "Understand its properties.", "Apply it to discrete-time systems."] }
        ]
      },
      {
        id: "sst-u2",
        title: "Digital Signal Processing",
        description: "Study digital signal representation, transforms and digital filter design.",
        concepts: [
          { id: "sst-2-1", title: "DSP Fundamentals and Signal Sampling", description: "Digital signal representation, sampling, quantization and reconstruction concepts.", objectives: ["Explain digital signal processing.", "Understand sampling.", "Describe quantization."] },
          { id: "sst-2-2", title: "Discrete Fourier Transform and FFT", description: "DFT fundamentals, FFT computation concepts and frequency analysis.", objectives: ["Explain the DFT.", "Understand FFT principles.", "Relate transforms to spectrum analysis."] },
          { id: "sst-2-3", title: "Finite Impulse Response Filters", description: "FIR filter structures, design characteristics and implementation concepts.", objectives: ["Explain FIR filters.", "Understand filter characteristics.", "Describe basic FIR design approaches."] },
          { id: "sst-2-4", title: "Infinite Impulse Response Filters", description: "IIR filter structures, design characteristics and comparison with FIR filters.", objectives: ["Explain IIR filters.", "Understand feedback structures.", "Compare FIR and IIR filters."] }
        ]
      },
      {
        id: "sst-u3",
        title: "Control Systems",
        description: "Understand feedback systems, stability and frequency and time-domain analysis.",
        concepts: [
          { id: "sst-3-1", title: "Control System Fundamentals", description: "Open-loop and closed-loop systems, feedback and mathematical models.", objectives: ["Explain control systems.", "Compare open-loop and closed-loop control.", "Understand feedback."] },
          { id: "sst-3-2", title: "Transfer Functions and Block Diagrams", description: "Transfer function representation, block diagram components and reduction concepts.", objectives: ["Define transfer functions.", "Interpret block diagrams.", "Understand basic block reduction."] },
          { id: "sst-3-3", title: "Stability Analysis", description: "System stability concepts and introductory stability criteria.", objectives: ["Explain stability.", "Identify stable and unstable behavior.", "Understand stability criteria."] },
          { id: "sst-3-4", title: "Bode Plots and Root Locus", description: "Frequency response, Bode diagrams and root locus analysis.", objectives: ["Interpret Bode plots.", "Understand root locus.", "Relate plots to system behavior."] }
        ]
      },
      {
        id: "sst-u4",
        title: "Digital Image and Video Processing",
        description: "Explore digital images, image enhancement, processing algorithms and compression.",
        concepts: [
          { id: "sst-4-1", title: "Digital Image Fundamentals", description: "Image representation, pixels, resolution, sampling and quantization.", objectives: ["Explain digital image representation.", "Understand pixels and resolution.", "Describe image sampling."] },
          { id: "sst-4-2", title: "Image Enhancement and Filtering", description: "Intensity transformations, spatial filtering and basic enhancement methods.", objectives: ["Explain image enhancement.", "Understand spatial filters.", "Identify common filtering operations."] },
          { id: "sst-4-3", title: "Image Processing and Computer Vision Basics", description: "Image features, segmentation concepts and introductory computer vision workflows.", objectives: ["Identify image features.", "Explain segmentation concepts.", "Understand computer vision applications."] },
          { id: "sst-4-4", title: "Video Processing and Compression", description: "Video representation, frames, motion concepts and media compression fundamentals.", objectives: ["Explain digital video.", "Understand frame-based representation.", "Describe compression principles."] }
        ]
      },
      {
        id: "sst-u5",
        title: "Biomedical Instrumentation",
        description: "Understand electronic measurement systems and instrumentation used in healthcare.",
        concepts: [
          { id: "sst-5-1", title: "Biomedical Instrumentation Fundamentals", description: "Biomedical measurement systems, sensors, transducers and safety considerations.", objectives: ["Explain biomedical instrumentation.", "Identify sensors and transducers.", "Understand measurement requirements."] },
          { id: "sst-5-2", title: "Electrocardiography (ECG)", description: "ECG signal fundamentals, electrode concepts and measurement system overview.", objectives: ["Explain ECG measurement.", "Understand basic ECG signals.", "Identify major system components."] },
          { id: "sst-5-3", title: "Electroencephalography (EEG)", description: "EEG signal fundamentals, electrode placement concepts and recording systems.", objectives: ["Explain EEG measurement.", "Understand EEG signals.", "Describe recording system components."] },
          { id: "sst-5-4", title: "Pacemakers and Biomedical Applications", description: "Pacemaker fundamentals and examples of electronic systems used in healthcare.", objectives: ["Explain pacemaker purpose.", "Understand basic system blocks.", "Identify biomedical electronics applications."] }
        ]
      }
    ]
  }
];
