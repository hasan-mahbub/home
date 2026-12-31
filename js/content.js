const CONTENT = {

  /* ---------- SIDEBAR: who you are ---------- */
  profile: {
    name: "Md Mahbub Hasan",
    tagline: "PhD Candidate@NMT",
    location: "Socorro, New Mexico, USA",
    // Put your photo at assets/profile.jpg (square image works best).
    // If the file is missing, your initials show instead.
    photo: "assets/profile.jpg",
    initials: "MH",

    // Your links. Delete a line to hide that icon. Use your real URLs.
    links: {
      linkedin: "https://www.linkedin.com/in/hasan-mahbub/",
      github: "https://github.com/hasan-mahbub",
      researchgate: "https://www.researchgate.net/profile/Md-Mahbub-Hasan-6",
      scholar: "https://scholar.google.com/citations?user=JBBWul8AAAAJ",
      orcid: "https://orcid.org/0009-0002-2226-6494",
      email: "mdmahbub.hasan@student.nmt.edu",
    },

    welcome: "This site collects my research, teaching, and background in AI-driven security for cyber-physical systems.",

    availability: "Summer 2027 research internship",

    // Short highlight skills for the sidebar (keep it to ~4-6).
    coreSkills: [
      "AI/ML Security",
      "Intrusion Detection",
      "Cyber-Physical Systems",
      "Deep Learning",
      "Python, C/C++, R",
      "Robotics, Automation",
    ],

    // Certifications shown in the sidebar. Add an image per cert at
    // assets/certs/ if you want the thumbnail; otherwise just the text shows.
    certifications: [
      { name: "CompTIA SecAI+ (CY0-001)", image: "assets/certs/secai.jpg" },
      { name: "Intrusion Detection Specialization (Johns Hopkins)", image: "assets/certs/ids.jpg" },
      { name: "Google AI Essentials Specialization", image: "assets/certs/googleai.jpg" },
      { name: "TinyML and On-Device Machine Learning", image: "assets/certs/on-device.png" },
      { name: "Digital Twins (University of Michigan)", image: "assets/certs/DigitalTwins.png" },
      //{ name: "AWS ML Engineer Associate (in progress)", image: "" },
    ],
  },

  /* ---------- ABOUT tab ---------- */
  about: {
    heading: "About Me",
    subtitle: "PhD Candidate - AI-Driven Security for Cyber-Physical Systems - New Mexico Tech",
    // Each string below is one paragraph.
    paragraphs: [
      "I am a PhD candidate in Electrical Engineering at New Mexico Tech, advised by Dr. Krishna Chandra Roy in the AI Vision and Security Lab. My research builds AI-driven, human-aware intrusion detection for cyber-physical systems (CPS).",
      "My dissertation centers on transferability: detection methods that carry across very different CPS domains. I validate the framework on two case studies: in-vehicle network security (CAN bus intrusion detection) and additive manufacturing (AM) security, with invariance and transferability as the connecting themes.",
    ],
    // Optional labelled sub-sections (like the demo's "philosophy" blocks).
    sections: [
      {
        title: "Research Focus",
        body: "Graph- and transformer-based intrusion detection, unsupervised anomaly detection, and vision-based analysis of manufacturing processes — with an emphasis on models that generalize beyond the domain they were trained on.",
      },
      {
        title: "Beyond the Lab",
        body: "I teach undergraduate labs as a graduate instructor, serve as a reviewer for several journals, and lead the Bangladeshi Student Association of New Mexico as its president.",
      },
    ],
  },

  /* ---------- PROJECTS tab ----------
     The projects show as a list, top to bottom. Each one has:
       title       — the project/paper name
       blurb       — a short one-liner (used if description is empty)
       description — the paragraph shown on the card
       tags        — keywords shown as pills
       image       — a figure at assets/projects/... (shows full, uncropped)
       link        — paper/GitHub URL for the "Read More" button
                     (leave "" and the button shows greyed-out)

     TO ADD A NEW PROJECT: copy one whole { ... } block below, paste it, edit
     the fields, and keep the comma after the closing }. Order top-to-bottom
     here = order on the page.                                                   */
  research: [
    {
      title: "Cross-Modal Backdoor Attacks in Additive Manufacturing",
      blurb: "Vision-based detection of backdoor attacks using layer-by-layer image analysis.",
      description: "Ongoing work on proposing new backdoor attack vectors and analyzing layer-by-layer images of printed parts to study and detect attacks in additive manufacturing, a computer-vision approach to CPS security. Submitted in Euro S&P(2026)",
      tags: ["Computer Vision", "Backdoor Attacks", "Deep Learning", "Additive Manufacturing", " Vision Language Model"],
      image: "assets/projects/am-backdoor.png",
      link: "",
    },
    {
      title: "Invariance-Regularized Discriminative Representation Learning",
      blurb: "Accepted in IEEE Transactions on Vehicular Technology.",
      description: " In this work, we propose CoCoe (Counterfactual, Contrastive, and Context Encoding), a CAN intrusion detection framework that combines a Unified Encoder Transformer (UET) with a shared multi-objective learning architecture. Accepted in IEEE Transactions on Vehicular Technology(2026).",
      tags: ["Vehicular Networks", "Intrusion Detection System (IDS)", "Multi-objective Learning", "Cyber-Physical System Security"],
      image: "assets/projects/CoCoe_arch8.jpg",
      link: "",
    },
    {
      title: "Attack Vectors & Anomaly Detection in Additive Manufacturing",
      blurb: "Man-in-the-middle G-code manipulation on FDM printers, with an unsupervised log-based IDS.",
      description: "Engineering of man-in-the-middle G-code manipulation attacks on two FDM 3D printers, paired with an unsupervised, log-based intrusion detection approach. Published, and Presented at the 3rd EAI International Conference on Security and Privacy in Cyber-Physical Systems and Smart Vehicles (2026).",
      tags: ["Additive Manufacturing", "Anomaly Detection", "Cyber-Physical Security", "Unsupervised Learning"],
      image: "assets/projects/AM_Architecture.png",
      link: "https://arxiv.org/abs/2601.00384",
    },
    {
      title: "CAN-GraphiT: A Graph-Based IDS for CAN Networks using Transformer",
      blurb: "A graph-based intrusion detection system for CAN networks using transformers.",
      description: "A graph-based IDS for Controller Area Network (CAN) traffic that combines a graph representation of messages with a transformer model to detect intrusions in in-vehicle networks. Published in IEEE Access (2025).",
      tags: ["Graph Neural Networks", "Transformers", "CAN Bus", "IDS", "Automotive Security"],
      image: "assets/projects/can-graphit.jpg",
      link: "https://ieeexplore.ieee.org/document/11083615",
    },
    
    {
      title: "DEEP Q-NAS for Brain Tumor Identification",
      blurb: "Neural architecture search for tumor identification from MRI scans.",
      description: "Co-authored work applying deep reinforcement-learning-based neural architecture search to brain tumor identification from MRI. Published in Computers in Biology and Medicine (2025).",
      tags: ["Neural Architecture Search", "Medical Imaging", "Deep Learning"],
      image: "assets/projects/DQNAS.png",
      link: "https://www.sciencedirect.com/science/article/pii/S0010482525011187",
    },
    
  ],

  
  

  projects: [
   {
      title: "Emergency-Vehicle-Aware Autonomous Driving - ROS 2, CARLA, PyTorch",
      blurb: "One-line summary.",
      description: "Currently working on a ROS 2 & CARLA driving stack that detects emergency sirens with a PANNs-based audio pipeline, localizes them through acoustic direction-of-arrival estimation, and triggers a map-aware lane-yield policy.",
      tags: ["CARLA", "ROS 2"],
      image: "assets/projects/carla-imitation-learning.jpg",
      link: "",
    },
    {
      title: "GPU Compute Server - Slurm, 2× NVIDIA RTX PRO 6000 Blackwell",
      blurb: "One-line summary.",
      description: "Built and administered a shared dual-GPU Slurm server (2× NVIDIA RTX PRO 6000 Blackwell) for the research lab; configured JupyterHub and VPN remote access, used for training of deep-learning and vision-language models.",
      tags: ["Slurm", "CUDA", "GPU computing", "Linux administration"],
      image: "assets/projects/comserver.jpg",
      link: "",
    },
    {
      title: "Prompt Injection and Command Authorization in an LLM-Assisted Drone Control",
      blurb: "One-line summary.",
      description: "This project investigates whether application-level access control can prevent an LLM-assisted drone agent from acting on instructions embedded in untrusted mission notes. We implement a prototype using Ollama, two locally hosted Llama models, and ArduPilot Software-in-the-Loop (SITL).",
      tags: ["LLM", "Drone", "Security"],
      image: "assets/projects/Simulator.png",
      link: "",
    },
    {
      title: "Route Validation Policies Against BGP Hijacking",
      blurb: "Evaluating ROV and ROV++-style defenses against BGP hijacking under partial deployment.",
      description: "Implements standard Route Origin Validation (ROV) and a stronger ROV++-inspired policy that filters suspicious subprefix and superprefix announcements, evaluating effectiveness against BGP hijacking and the impact of partial deployment across ASes.",
      tags: ["BGP Security", "Route Origin Validation", "Network Security", "Simulation"],
      image: "assets/projects/Subprefix Hijacking ROV++.jpg",
      link: "",
    },
    {
      title: "Scanning on Impulse: QR Code Scanning Behaviors in a University Setting",
      blurb: "How emotional and motivational cues influence risky QR-code scanning.",
      description: "Investigates how emotional and motivational cues — fear, incentive, curiosity, and neutral messaging — influence QR-code scanning behavior, uncovering psychological vulnerabilities behind everyday cybersecurity risks.",
      tags: ["Cybersecurity", "Social Engineering", "Human Factors", "QR Codes"],
      image: "assets/projects/curiosity.png",
      link: "",
    },
    {
      title: "Deep Learning for Acoustic Anomaly Detection in Gearbox Operations",
      blurb: "Unsupervised deep learning to detect anomalous gearbox sounds under domain shift.",
      description: "Uses unsupervised neural networks to identify anomalous sounds from gearbox operations, with domain adaptation to handle shifts in machine operating conditions and environmental noise between training and testing.",
      tags: ["Anomaly Detection", "Deep Learning", "Acoustics", "Domain Adaptation"],
      image: "assets/projects/gearbox-anomaly.jpg",
      link: "",
    },
    {
      title: "Graph-Based Anomaly Detection in Vehicular Networks",
      blurb: "Graph-based anomaly detection for in-vehicle network traffic.",
      description: "Graph-based anomaly detection applied to vehicular network traffic to flag intrusions and abnormal behavior.",
      // Add a sentence or two of detail here when you have it.
      tags: ["Graph Learning", "Anomaly Detection", "Vehicular Networks", "CAN Bus"],
      image: "assets/projects/graphvehicle.jpg",
      link: "",
    },
    {
      title: "Static Image Analysis for Object Detection and Classification",
      blurb: "CNN-based object detection and classification on the PASCAL VOC dataset.",
      description: "Applies convolutional neural networks and object-detection frameworks to detect and classify Cat, Dog, and Monkey classes within the PASCAL VOC dataset.",
      tags: ["Computer Vision", "CNN", "Object Detection", "PASCAL VOC"],
      image: "assets/projects/object-detection.jpg",
      link: "",
    },
    
    {
      title: "Encryption and Encoding Techniques in Digital Communication",
      blurb: "An end-to-end digital communication system with encryption and channel coding over a noisy channel.",
      description: "A full digital communication pipeline: structuring text into binary, encrypting the binary messages, applying advanced channel coding and modulation, then transmission, reception, decryption, and decoding over a noisy channel.",
      tags: ["Digital Communication", "Encryption", "Channel Coding", "Modulation"],
      image: "assets/projects/digital-comm.jpg",
      link: "",
    },
    {
      title: "Simulation and Analysis of Radar Signal Detection and Jamming Techniques",
      blurb: "Simulating radar signal detection alongside jamming and counter-jamming techniques.",
      description: "Simulation and analysis of radar signal detection together with jamming techniques and their effects on detection performance.",
      // Add a sentence or two of detail here when you have it.
      tags: ["Radar", "Signal Processing", "Jamming", "Simulation"],
      image: "assets/projects/radar-jamming.jpg",
      link: "",
    },
    {
      title: "Quantum Mechanical Finite Square Well: Analytical and Numerical Approaches",
      blurb: "Solving the finite square well analytically and numerically with the finite-difference method.",
      description: "Investigates the quantum finite square well two ways: analytically, by solving the Schrodinger equation across regions, and numerically, by building and solving the Hamiltonian matrix via finite differences — examining quantized energy states, wavefunctions, and tunneling.",
      tags: ["Quantum Mechanics", "Numerical Methods", "Finite-Difference Method", "Simulation"],
      image: "assets/projects/finite-square-well.jpg",
      link: "",
    },
    
    
    
    
  ],


  /* ---------- BIO tab: experience, education, skills, awards ---------- */
  experience: [
    {
      start: "Aug 2023", end: "Present", current: true,
      role: "Graduate Research Assistant",
      org: "New Mexico Tech",
      detail: "Research on distributed networks, cybersecurity, and digital-twin design for the additive manufacturing industry, funded by an EPSCoR E-RISE grant.",
    },
    {
      start: "Aug 2024", end: "Present", current: true,
      role: "Graduate Teaching Assistant",
      org: "New Mexico Tech",
      detail: "Instruct undergraduate labs including circuit analysis, mixed electronics, DSP, stochastic processes & communication, and electrodynamics.\n**Fall 2024**\nEE-3061 Mixed Electronics Lab I (TA),\nEE-4011 Stochastic Processes & Communication (TA),\nEE-4031 Electrodynamics (TA).\n**Spring 2025**\nEE-3062 Mixed Electronics Lab II (TA),\nEE-4072 Digital Signal Processing (TA).\n**Fall 2025**\nEE-4011 Stochastic Processes & Communication (Grader),\nEE-4031 Electrodynamics (TA).\n**Spring 2026**\nEE-4072 Digital Signal Processing (TA),\nEE-4072L Digital Signal Processing Lab (TA).",
    },
    {
      start: "2021", end: "2022", current: false,
      role: "Engineer",
      org: "GREE (Air Conditioner Plant), Bangladesh",
      detail: "Production engineering and industrial automation (PLC).",
    },
    {
      start: "2019", end: "2021", current: false,
      role: "Assistant Engineer",
      org: "LG (Refrigerator Plant), Bangladesh",
      detail: "Manufacturing engineering and industrial automation.",
    },
    {
      start: "2018", end: "2018", current: false,
      role: "Intern",
      org: "DESCO Substation, Bangladesh",
      detail: "Power substation operations internship.",
    },
  ],

  education: [
    {
      start: "Aug 2023", end: "Summer 2028 (expected)",
      degree: "Ph.D., Electrical Engineering",
      school: "New Mexico Institute of Mining and Technology",
    },
    {
      start: "2015", end: "2019",
      degree: "B.Sc., Electrical & Electronic Engineering",
      school: "Bangladesh Army University of Engineering & Technology (BAUET)",
    },
  ],

  // Skills grouped by category. Edit these to match your real toolset.
  skills: [
    { group: "Programming", items: ["Python", "MATLAB", "C/C++", "R", "Bash"] },
    { group: "AI / ML", items: ["Deep Learning", "Graph Neural Networks", "Transformers", "Anomaly Detection", "Computer Vision"] },
    { group: "Security", items: ["Intrusion Detection (IDS)", "Cyber-Physical Systems", "CAN Bus Security", "Additive Manufacturing Security"] },
    { group: "Tools & Systems", items: ["Linux", "Git", "Digital Twin", "Industrial Automation"] },
    { group: "Embedded & Industrial", items: ["Arduino", "Raspberry Pi", "STM32", "Jetson Nano", "PLC"] },
    { group: "CAD & Fabrication", items: ["SOLIDWORKS", "AutoCAD", "KiCad", "FDM 3D printers (Creality, Prusa, Bambu Lab)" ] },
  ],

  awards: [
    "Journal Reviewer: Computer Modeling in Engineering & Sciences, Archives of Applied Sciences (2025-2026)",
    "Judge/Evaluator, New Mexico Research Symposium (NMRS)(2026)",
    "Evaluator, New Mexico Tech Student Research Symposium poster & oral sessions (2025)",
    "President, Bangladeshi Student Association (BSA), New Mexico (2026)",
    "Executive Secretary, Automation & Robotics Club, BAUET (2018)",
    "Executive of Information and Technology, Career Club for excellent, innovative, and technological skills (2018)",
    "First Runner-Up, Intra-University Project Competition, Automation & Robotics Club, BAUET (2017)",
    "Second Runner-Up, Intra-University Programming Competition, BAUET (2016)",
    "First Runner-Up (District), Bangladesh Mathematical Olympiad (2014)"
  ],

  /* ---------- CONTACT tab ----------
     This static site can't run a server. Two options:
       1. Leave formspreeId "" and the form opens the visitor's email app to
          message you (uses profile.links.email).
       2. Make a free form at https://formspree.io, paste your form ID below,
          and messages get emailed to you automatically.                         */
  contact: {
    intro: "Reach out about research, collaborations, or opportunities.",
    formspreeId: "xdezeaoo",
  },

  /* ---------- RESUME tab ----------
     Put your PDF at assets/resume.pdf (or change the path).                     */
  resume: {
    file: "assets/resume.pdf",
  },
};
