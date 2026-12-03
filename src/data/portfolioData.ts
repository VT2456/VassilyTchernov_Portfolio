export type ProjectCategory =
  | 'Power & Signals'
  | 'Robotics & Embedded'
  | 'Hardware & PCB'
  | 'Analog & VLSI';

export interface ProjectMedia {
  src: string;
  originalUrl: string;
  caption: string;
}

export interface ProjectVideo {
  src: string;
  title: string;
  caption: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  course: string;
  date: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  paragraphs: string[];
  highlights: string[];
  images: ProjectMedia[];
  videoUrl?: string;
  videos?: ProjectVideo[];
  reportUrl?: string;
}

export const PROFILE = {
  "name": "Vassily Tchernov",
  "expectedGraduation": "April 2027",
  "heroSubtitle": "Electrical Engineering student specializing in hardware design, power systems, and embedded control. My projects span circuit design, simulation, physical prototyping, and laboratory validation.",
  "heroImage": "media/a3cc1d_229614b0346f4516926fc1ab5a086722~mv2.png",
  "heroBgImage": "media/a3cc1d_9015d139b2bd41509080e41594cfd480f000.jpg",
  "heroBgVideo": "media/hero_bg.mp4",
  "portraitImage": "media/a3cc1d_1b52f92fddab4daaa9660840ef4bedea~mv2.jpg",
  "resumeUrl": "media/VassilyTchernov_Resume.pdf",
  "email": "vassilytchernov@gmail.com",
  "emailUrl": "https://mail.google.com/mail/?view=cm&fs=1&to=vassilytchernov@gmail.com",
  "linkedin": "https://www.linkedin.com/in/vassily-tchernov",
  "linkedinLabel": "www.linkedin.com/in/vassily-tchernov",
  "location": "Toronto, Canada",
  "university": "York University",

  "aboutParagraphs": [
    "I'm an upcoming Electrical Engineering graduate at York University.",
    "I chose to pursue electrical engineering because I like to know how things work and I want to build the technology and infrastructure of the future.",
    "Throughout my degree, I have led multidisciplinary teams from theoretical modeling through to physical hardware assembly. I am passionate about applying my skills across power systems, hardware architecture, embedded electronics, and control systems.",
    "I am seeking full-time electrical engineering roles where I can apply my hands-on design, simulation, and prototyping background to solve practical engineering problems."
  ],

  "focusAreas": [
    {
      "title": "Power Systems & Energy",
      "detail": "Buck-boost converters, ETAP load flow modeling, DC motor drives, supercapacitor banks."
    },
    {
      "title": "Hardware & PCB Design",
      "detail": "4-layer RF PCBs in KiCad, impedance matching, FPGA Verilog digital systems."
    },
    {
      "title": "Analog & Semiconductor IC",
      "detail": "Cadence Virtuoso CMOS Op-Amps, Synopsys Sentaurus TCAD MOSFET optimization."
    },
    {
      "title": "Embedded & Control Systems",
      "detail": "ROS 2 kinematics, Arduino analog conditioning, MATLAB DSP & state machines."
    }
  ]
};

export const PROJECTS: Project[] = [

  // PROJECT 1: REGENERATIVE BRAKING

  {
    "id": "regen-ebike",
    "slug": "blank-1",
    "title": "Regenerative Braking System for E-bike",
    "course": "ENG 4000 - Engineering Project",
    "date": "October 2026 - Present",
    "category": "Power & Signals",
    "featured": true,

    "summary": "Designing a regenerative braking and launch-assist architecture using a hub motor, bidirectional buck-boost control, and a supercapacitor storage bank.",

    "paragraphs": [
      "In a team of 3 mechanical, 2 electrical, and 1 software, we are designing a regenerative braking system for a conventional bike. Using a hub motor, the system recovers kinetic energy during braking, stores it in a supercapacitor bank, and returns it to the rider as launch assist.",

      "I am leading the electrical architecture. I am designing the buck-boost control system to manage high-power energy capture and release, as well as engineering the power distribution network. This involves sizing high-current supercapacitor interconnects and planning the physical layout to shield the low-voltage microcontrollers from electromagnetic interference. Moving into the prototyping phase, I am managing the hardware assembly, which includes all soldering and component integration for the final build.",

      "Shown in the gallery is a conceptual design of the final product alongside a digital schematic of the component connections."
    ],

    "highlights": [
      "6-person multidisciplinary team",
      "Bidirectional buck-boost control",
      "Supercapacitor energy storage",
      "EMI shielding layout"
    ],

    "images": [
      {
        "src": "media/a3cc1d_7adb821efe234670925462bb503ec701~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_7adb821efe234670925462bb503ec701~mv2.png",
        "caption": "Conceptual mechanical and electrical integration on the bicycle frame"
      },
      {
        "src": "media/a3cc1d_971ffb2a27ca4556859f90412f5899f8~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_971ffb2a27ca4556859f90412f5899f8~mv2.png",
        "caption": "System component interconnect and power distribution diagram"
      }
    ]
  },

  // PROJECT 2: ROBOTICS

  {
    "id": "robotic-tracking",
    "slug": "blank-2",
    "title": "Robotic Visual Tracking System",
    "course": "EECS 4421 - Introduction to Robotics",
    "date": "December 2026",
    "category": "Robotics & Embedded",
    "featured": true,

    "summary": "Closed-loop ROS 2 visual servoing of a six-joint Kinova robotic arm using OpenCV ArUco tracking, damped least-squares inverse kinematics, and bounded motion control. Validated in Gazebo and on physical hardware.",

    "paragraphs": [
      "In a three-person team, we built a visual object tracking system that enables a six-joint Kinova Gen3 robotic arm to follow a selected moving target in real time. A Logitech C270 webcam held by the gripper captures 720p video at 30 fps, while OpenCV detects ArUco markers with IDs 1, 2, and 3. Instead of replaying fixed joint trajectories or relying on a depth sensor, the robot uses feedback from the camera to continuously re-center the selected marker.",

      "I led the control and arm integration, developing the image-based visual servoing (IBVS) controller, damped least-squares (DLS) inverse kinematics, and ROS 2 Kinova arm interface. The controller calculates the pixel error between the marker centroid and image center and converts it into bounded motion corrections. In Gazebo, we used DLS inverse kinematics; on the physical arm, we used velocity commands through the YorkCFR Kinova IP interface. The simulation was built on CPMR3, ros2_kortex, and ros2_robotiq_gripper.",

      "We implemented operator-controlled target selection, a paused startup, workspace and step-size limits, and a centering deadband to reduce jitter. If the selected marker leaves the camera view, the controller commands zero velocity and holds position rather than switching to another visible marker. The operator can also pause or switch between targets during tracking.",

      "We validated the system in Gazebo and on the physical Kinova arm. In the reported hardware centering test, the tracking error converged to (-1, -1) pixels and the commanded lateral and vertical velocities settled to 0.0 mm/s. The demonstrations below show the physical setup and simulated tracking behaviors, including initialization, centering, target switching, loss handling, and dynamic following."
    ],

    "highlights": [
      "Kinova Gen3 + Logitech C270 eye-in-hand camera",
      "ROS 2 / OpenCV ArUco ID tracking",
      "IBVS + DLS inverse kinematics",
      "Workspace limits and zero-velocity hold",
      "Hardware centering error: (-1, -1) px",
      "Gazebo and physical hardware validation"
    ],

    "images": [
      {
        "src": "media/robotic_tracking_hardware.png",
        "caption": "Physical Kinova Gen3 arm with the Logitech C270 webcam held in the gripper.",
        "originalUrl": "https://vt2456.github.io/VassilyTchernov_Portfolio/media/robotic_tracking_hardware.png"
      },
      {
        "src": "media/robotic_tracking_gazebo.jpg",
        "caption": "Gazebo simulation showing operator-selected ArUco target switching and live tracking error.",
        "originalUrl": "https://vt2456.github.io/VassilyTchernov_Portfolio/media/robotic_tracking_gazebo.jpg"
      },
      {
        "src": "media/a3cc1d_1144c9fe7df34698bdfae973b1075ed6~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_1144c9fe7df34698bdfae973b1075ed6~mv2.png",
        "caption": "Denavit-Hartenberg kinematic model and 6-joint arm workspace envelope"
      }
    ],

    "videoUrl": "media/EECS4421_Project_Demo.mp4",

    "videos": [
      {
        "src": "media/EECS4421_Project_Demo.mp4",
        "title": "Physical Kinova Gen3 demonstration",
        "caption": "Lab hardware demonstration with stationary and handheld ArUco markers."
      },
      {
        "src": "media/EECS4421_Project_Sim.mp4",
        "title": "Gazebo simulation demonstration",
        "caption": "Simulation of initialization, target centering, holding, switching and following."
      }
    ]
  },

  // PROJECT 3: IV MONITOR

  {
    "id": "iv-monitor",
    "slug": "blank-3",
    "title": "Automatic IV Level Monitor",
    "course": "EECS 3641 - Introduction to Medical Devices",
    "date": "December 2026",
    "category": "Robotics & Embedded",
    "featured": true,

    "summary": "Standalone bedside IV fluid monitor combining a precision load cell, LM324 analog signal conditioning, and Arduino digital filtering.",

    "paragraphs": [
      "With a partner, I built a standalone IV liquid level monitor that weighs a hanging IV bag to track remaining fluid and trigger a local bedside alert before it runs empty.",

      "Instead of relying on expensive smart pumps or complex hospital networks, the system uses a load cell to measure weight, an LM324 amplifier and low-pass filter to condition the tiny sensor signal, and an Arduino to filter the readings, calculate remaining volume, and drive an LED and buzzer warning. On the project, I focused heavily on the Arduino code, calibration, digital filtering, and hardware testing alongside our shared analog front-end work.",

      "Below are the circuit schematic, physical test bench setup, and a full demonstration video."
    ],

    "highlights": [
      "Strain-gauge load cell",
      "LM324 analog front-end & LPF",
      "Arduino calibration & DSP",
      "LED + buzzer threshold alert"
    ],

    "images": [
      {
        "src": "media/a3cc1d_bbd9fd15c08b43dd93708288d8666ecc~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_bbd9fd15c08b43dd93708288d8666ecc~mv2.png",
        "caption": "Analog front-end amplification and low-pass filter schematic"
      },
      {
        "src": "media/a3cc1d_b24dd335dbd5498c93898f55b1409a57~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_b24dd335dbd5498c93898f55b1409a57~mv2.png",
        "caption": "Physical IV bag load-cell test rig and microcontroller prototype"
      }
    ],

    "videoUrl": "https://video.wixstatic.com/video/a3cc1d_e850f006231c44efbc909ac3a9c3032c/file"
  },

  // PROJECT 4: FPGA FLAPPY BIRD

  {
    "id": "vga-flappy-bird",
    "slug": "blank-4",
    "title": "Hardware-Accelerated VGA “Flappy Bird”",
    "course": "EECS 3216 - Digital Systems Engineering",
    "date": "March 2026",
    "category": "Hardware & PCB",
    "featured": true,

    "summary": "Pure-Verilog FPGA implementation of Flappy Bird on a DE10-Lite board with a custom VGA timing controller and real-time physics engine.",

    "paragraphs": [
      "Together with a partner, we designed and implemented a hardware-accelerated version of the game \"Flappy Bird\" on a DE10-Lite FPGA board. Rather than relying on a CPU or high-level software, the entire game operates directly in hardware. I coded the system in Verilog through Intel Quartus Prime. I developed a custom VGA controller module to drive the display and programmed the real-time physics engine parameters to handle user input via button presses.",

      "The final deliverable is a fully playable game featuring stable video output, real-time scoring, and hardware-triggered visual alerts. Included are the design architecture excerpt and a video of the live VGA monitor output."
    ],

    "highlights": [
      "DE10-Lite Intel FPGA",
      "Pure Verilog HDL (no soft CPU)",
      "Custom VGA sync controller",
      "Real-time hardware physics"
    ],

    "images": [
      {
        "src": "media/a3cc1d_8bb09e4ec14443dfb8846c097452f63c~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_8bb09e4ec14443dfb8846c097452f63c~mv2.png",
        "caption": "FPGA module architecture and design implementation overview"
      }
    ],

    "videoUrl": "https://video.wixstatic.com/video/a3cc1d_5a54337ff797419dba611f17e753e77c/file"
  },

  // PROJECT 5: CUSTOM PCB

  {
    "id": "custom-pcb",
    "slug": "blank-5",
    "title": "Custom PCB Design",
    "course": "EECS 3604 - Applied Electromagnetism",
    "date": "March 2026",
    "category": "Hardware & PCB",
    "featured": true,

    "summary": "Four-layer FR4 RF amplifier and stub/quarter-wave impedance matching network designed in KiCad and characterized on a Keysight FieldFox analyzer.",

    "paragraphs": [
      "With a group, I used KiCad to design a four-layer RF amplifier and matching network PCB on FR4, set up internal power planes for high-frequency stability, and routed the stub and quarter-wave transformer traces.",

      "After assembling the physical board with surface-mount components, I tested it on a Keysight FieldFox RF analyzer. Overall, the amplifier and matching circuits worked and showed solid gain across a wide frequency range, though real-world performance shifted slightly from ideal expectations.",

      "I learned how transmission line theory and impedance matching play out in physical trace routing, and how internal power planes give high-frequency signals a stable low-impedance reference while making inner layers inaccessible if a fault occurs. I also learned how component tolerances, layout parasitics, and fabrication differences affect a real board, and why tighter part tolerances, sensitivity checks, and post-layout electromagnetic simulations are key to closing the gap between schematic and hardware."
    ],

    "highlights": [
      "4-layer FR4 KiCad layout",
      "GALI-S66 RF amplifier",
      "Stub & quarter-wave matching",
      "Keysight FieldFox VNA testing"
    ],

    "images": [
      {
        "src": "media/a3cc1d_590a6e4b796446829f1bb733352f7c7f~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_590a6e4b796446829f1bb733352f7c7f~mv2.png",
        "caption": "Assembled 4-layer RF amplifier and impedance matching PCB"
      },
      {
        "src": "media/a3cc1d_ba165c3005b042f68100f40f1ed205ec~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_ba165c3005b042f68100f40f1ed205ec~mv2.png",
        "caption": "KiCad schematic of the RF matching networks and bias network"
      }
    ]
  },

  // PROJECT 6: OPERATIONAL AMPLIFIER

  {
    "id": "op-amp-design",
    "slug": "blank-6",
    "title": "Operational Amplifier Design",
    "course": "EECS 3611 - Analog Electronics",
    "date": "March 2026",
    "category": "Analog & VLSI",
    "featured": false,

    "summary": "Two-stage 1.8V CMOS operational amplifier designed and verified in Cadence Virtuoso achieving 81.5 dB DC gain and 12.39 MHz GBW.",

    "paragraphs": [
      "I designed and simulated a two-stage CMOS operational amplifier for a 1.8V supply within Cadence.",

      "I calculated the baseline transistor sizes and compensation values by hand, then used Cadence Virtuoso to simulate the circuit across DC, AC, and transient tests. The simulated circuit met all design targets, reaching 81.5 dB gain, a 12.39 MHz gain-bandwidth product, a 75.87° phase margin, a 12.2 V/µs slew rate, and 264 µA total current draw while driving a 2 pF load.",

      "Shown are the full transistor-level schematic in Cadence Virtuoso alongside the specification verification table."
    ],

    "highlights": [
      "81.5 dB open-loop gain",
      "12.39 MHz GBW",
      "75.87° phase margin",
      "264 µA @ 1.8 V supply"
    ],

    "images": [
      {
        "src": "media/a3cc1d_0d1b85f196b84f66b647aa5a3a51031a~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_0d1b85f196b84f66b647aa5a3a51031a~mv2.png",
        "caption": "Two-stage 1.8 V CMOS operational amplifier schematic in Cadence Virtuoso"
      },
      {
        "src": "media/a3cc1d_9f860bd164114908b0ca2cb10e297007~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_9f860bd164114908b0ca2cb10e297007~mv2.png",
        "caption": "Simulated vs. target specification compliance matrix"
      }
    ]
  },

  // PROJECT 7: NMOSFET SIMULATION

  {
    "id": "nmosfet-tcad",
    "slug": "blank-7",
    "title": "Short-channel NMOSFET Simulation",
    "course": "EECS 3610 - Semiconductor Physics",
    "date": "December 2025",
    "category": "Analog & VLSI",
    "featured": false,

    "summary": "13.9 nm gate-length NMOSFET optimized to ITRS 2017 targets using Synopsys Sentaurus TCAD structure editor and transport simulation.",

    "paragraphs": [
      "I simulated and optimized a 13.9 nm gate length NMOSFET to meet ITRS 2017 targets using Synopsys Sentaurus TCAD.",

      "I built the device structure and doping profiles in Sentaurus Structure Editor, ran electrical transport simulations in Sentaurus Device, and extracted the performance metrics in Sentaurus Inspect. By tuning the source/drain extension depth, extension length, and gate work function, I reduced leakage while keeping drive current high.",

      "The final optimized design reached 727.2 µA/µm on-current and 41.6 nA/µm off-current with a 71.8 mV/dec subthreshold swing, while testing deeper junctions and higher work functions showed how punch-through and excessive threshold voltage degrade transistor behavior."
    ],

    "highlights": [
      "13.9 nm gate length",
      "727.2 µA/µm I_on",
      "41.6 nA/µm I_off",
      "71.8 mV/dec subthreshold swing"
    ],

    "images": [
      {
        "src": "media/a3cc1d_cffebccd24ef40269ea6c9f632279ac4~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_cffebccd24ef40269ea6c9f632279ac4~mv2.png",
        "caption": "Sentaurus TCAD simulated device cross-sections and parametric sweep data"
      }
    ]
  },

  // PROJECT 8: ETAP

  {
    "id": "etap-power-grid",
    "slug": "blank-8",
    "title": "ETAP Simulation and Analysis",
    "course": "EECS 3622 - Introduction to Power Systems",
    "date": "December 2025",
    "category": "Power & Signals",
    "featured": false,

    "summary": "Five-bus power transmission network load flow and N-1 line-contingency modeling in ETAP with voltage-recovery mitigation.",

    "paragraphs": [
      "I used ETAP to model and run load flow analyses on a five-bus power transmission network across normal operation and line-contingency scenarios.",

      "In ETAP, I evaluated bus voltage magnitudes against nominal limits, calculated transformer and transmission line loading percentages, and examined how taking lines out of service affected power rerouting and bus voltages. For instance, taking Line 2-1 out of service caused a severe low-voltage condition at Bus2 (87.9%) and pushed transformers and lines toward high loading, while adding parallel lines to both Line 1 and Line 3 simultaneously brought Bus2 back up to 90.07%."
    ],

    "highlights": [
      "5-bus transmission network",
      "N-1 contingency analysis",
      "Bus2 recovery: 87.9% → 90.07%",
      "Transformer & line loading"
    ],

    "images": [
      {
        "src": "media/a3cc1d_474cba2b3b80489cae9db34e85946fdd~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_474cba2b3b80489cae9db34e85946fdd~mv2.png",
        "caption": "ETAP five-bus single-line diagram and generated load flow report"
      }
    ]
  },

  // PROJECT 9: DC SHUNT MOTOR

  {
    "id": "dc-shunt-motor",
    "slug": "blank-9",
    "title": "DC Shunt Motor Design",
    "course": "EECS 3603 - Electromechanical Energy Conversion",
    "date": "December 2025",
    "category": "Power & Signals",
    "featured": false,

    "summary": "Data-center axial ventilation and quad parallel 250 V DC shunt motor drive architecture delivering 505.44 hp brake power.",

    "paragraphs": [
      "I designed an electromechanical cooling and drive system for a large-scale data center, pairing an axial fan ventilation setup with four parallel DC shunt motors.",

      "Air Handling Unit (AHU) and Fan Design: Defines the cooling requirements and operating conditions, calculates net free area, air velocity, velocity pressure, and total pressure, selects an 8-blade, 24-ft fan, and determines air and brake horsepower (505.44 hp).",

      "DC Shunt Motor Design: Splits the mechanical load across four parallel 250 V DC shunt motors to stay within armature resistance and efficiency limits, walking through power and loss breakdowns, field sizing, armature current, machine constant K_a, and no-load/full-load speed regulation (9.09%).",

      "Conclusion and Recommendations: Summarizes why the quad-motor architecture meets safety, efficiency, and redundancy goals while accounting for data center plenum and containment resistance."
    ],

    "highlights": [
      "505.44 hp brake horsepower",
      "4× parallel 250 V DC shunt motors",
      "9.09% speed regulation",
      "Full engineering report PDF"
    ],

    "images": [
      {
        "src": "media/a3cc1d_712ce2593d714d499dca0ce563af73ae~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_712ce2593d714d499dca0ce563af73ae~mv2.png",
        "caption": "Equivalent circuit diagram of the four parallel DC shunt motors"
      },
      {
        "src": "media/a3cc1d_4fb2be46568c4d4fba9d198ad187d1d1~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_4fb2be46568c4d4fba9d198ad187d1d1~mv2.png",
        "caption": "Sample electromechanical calculations from the design report"
      }
    ],

    "reportUrl": "media/DC_Shunt_Motor_Report.pdf"
  },

  // PROJECT 10: MATLAB AUDIO FILTERING

  {
    "id": "matlab-audio-filter",
    "slug": "blank-10",
    "title": "Digital Audio Filtering through MATLAB",
    "course": "EECS 3451 - Signals and Systems",
    "date": "December 2024",
    "category": "Power & Signals",
    "featured": false,

    "summary": "Spectral FFT noise identification and comparative FIR vs. IIR notch/bandstop filter implementation in MATLAB.",

    "paragraphs": [
      "I used MATLAB to design, test, and compare digital filters for signal processing and audio noise removal.",

      "First, I designed a FIR bandpass filter from given frequency and ripple specs in MATLAB and checked its magnitude and phase response. Next, I loaded a noisy music file into MATLAB and used spectrogram() and fft() to find two ringing noise frequencies in the audio. I then built and applied an FIR bandstop filter (time-domain approach) and an IIR bandstop/notch filter (frequency-domain approach), compared the before-and-after plots, and calculated that the IIR filter reduced slightly more noise (14.35 dB vs. 13.95 dB)."
    ],

    "highlights": [
      "FFT & spectrogram analysis",
      "FIR bandstop (13.95 dB reduction)",
      "IIR notch (14.35 dB reduction)",
      "Phase & magnitude response verification"
    ],

    "images": [
      {
        "src": "media/a3cc1d_b59f73ce93114f42ba7cd5313f9b2c8a~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_b59f73ce93114f42ba7cd5313f9b2c8a~mv2.png",
        "caption": "Time-domain FIR filtering spectrogram comparison"
      },
      {
        "src": "media/a3cc1d_b451e01b391a46e298add0f7af07f667~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_b451e01b391a46e298add0f7af07f667~mv2.png",
        "caption": "Frequency-domain IIR filter magnitude response"
      }
    ]
  },

  // PROJECT 11: AUTOMATED PLANT WATERING

  {
    "id": "plant-watering",
    "slug": "blank-11",
    "title": "Automated Plant Watering System",
    "course": "EECS 1021 - Object Oriented Programming from Sensors to Actuators",
    "date": "March 2024",
    "category": "Robotics & Embedded",
    "featured": false,

    "summary": "Closed-loop Arduino moisture sensing and relay-controlled pump driven by an object-oriented Java Firmata4j state machine.",

    "paragraphs": [
      "I built an automated plant watering system using MATLAB, Java, and Arduino hardware to monitor soil moisture and control a water pump.",

      "Using a moisture sensor, a relay, a water pump, a button, and an OLED display connected to an Arduino board, I wrote a Java state-machine program (using Firmata4j) to continuously read moisture levels and switch the pump on or off based on whether the soil was dry, semi-wet, or wet. I organized the code into multiple object-oriented classes, used a HashMap to log readings over time, plotted a live graph with the Princeton Standard Library, and verified the system with both JUnit tests and real-world hardware runs."
    ],

    "highlights": [
      "Java Firmata4j + Arduino",
      "OOP state-machine controller",
      "OLED telemetry & live plotting",
      "JUnit + physical hardware tests"
    ],

    "images": [
      {
        "src": "media/a3cc1d_4c3f5d3b1c4b45868c6844671b8c33e7~mv2.png",
        "originalUrl": "https://static.wixstatic.com/media/a3cc1d_4c3f5d3b1c4b45868c6844671b8c33e7~mv2.png",
        "caption": "System state flowchart and annotated moisture telemetry graph"
      }
    ],

    "videoUrl": "https://video.wixstatic.com/video/a3cc1d_a62ed6aad09744b6912ee7aedb48f2f7/file"
  }
];
