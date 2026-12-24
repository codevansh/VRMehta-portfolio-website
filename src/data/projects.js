// Web Development Project Banners
import FullStackEcomImage from '../background_image_for_projects/FullStackEcomImage.png'
import PingupImage from '../background_image_for_projects/PingUp Neon Social Network.png'
import Frigga from '../background_image_for_projects/eventBookingSystem.png'

// Data Science Project Banners
import telecomImage from "../background_image_for_projects/telecomm project.png"
import customerSegmentation from '../background_image_for_projects/customerSegmentation.png'
import MumbaiHousePricePredictor from '../background_image_for_projects/PricePredictor.png'
import DiabetesPredictor from '../background_image_for_projects/HealthChecker.png'

// Machine Learning & AI Project Banners
import NexStoreAI from '../background_image_for_projects/NexStore.png'
import ContractIntelligence from '../background_image_for_projects/ContractIntelligence.png'

// Automation Project Banners
import AutomaticMarksEntrySystem from '../background_image_for_projects/MarksEntrySystem.png'

// College Projects Banners
import GovernmentSchemeProject from '../background_image_for_projects/Scheme.png'
import AiBasedEmergencyResponder from '../background_image_for_projects/Alert.png'
import MinutesOfMeeting from '../background_image_for_projects/M-O-M.png'

export const projects = [
  // Web Development Projects
  {
    slug: "full-stack-e-commerce",
    title: "Full Stack E-Commerce Project",
    category: "Web Development",
    eyebrow: "Commerce · Full stack",
    description:
      "A complete online shopping experience with product discovery, cart management, and a smooth checkout flow.",
    tags: ["React", "Node.js", "MongoDB"],
    tone: "clay",
    icon: "↗",
    status: "Completed",
    image: FullStackEcomImage,
    overview:
      "A full stack storefront designed to make browsing and purchasing feel simple from the first click to checkout.",
    problem:
      "Online stores need a clear shopping journey that works reliably across product discovery, cart updates, and checkout.",
    objectives: [
      "Build a responsive storefront",
      "Create a dependable cart and checkout flow",
      "Connect the interface to a structured backend",
    ],
    features: [
      "Product browsing and search",
      "Cart and order flow",
      "Responsive layouts",
    ],
    contribution:
      "Designed and developed the core shopping experience across the client and server.",
  },
  {
    slug: "pingup",
    title: "PingUp — Social Media Application",
    category: "Web Development",
    eyebrow: "Community · Full stack",
    description:
      "A social platform concept for sharing updates, discovering conversations, and staying connected.",
    tags: ["React", "Express", "MongoDB"],
    tone: "olive",
    icon: "✳",
    status: "Completed",
    image: PingupImage,
    overview:
      "PingUp is a social media application focused on a clean, approachable way to share updates and connect with others.",
    problem:
      "Digital communities benefit from a focused space where people can share and discover updates without unnecessary friction.",
    objectives: [
      "Create an intuitive social feed",
      "Support account and content interactions",
      "Design for mobile and desktop",
    ],
    features: [
      "Feed and post interactions",
      "User profiles",
      "Responsive experience",
    ],
    contribution:
      "Built application features and shaped the product experience.",
  },
  {
    slug: "frigga-event-booking-system",
    title: "Event Booking System",
    category: "Web Development",
    eyebrow: "Full Stack · Frigga Technical Assessment",
    description:
      "A full-stack event booking application built for a company-assigned technical assessment.",
    tags: ["Full Stack", "Authentication", "Protected Routes"],
    tone: "sand",
    icon: "◫",
    status: "Completed",
    image: Frigga,
    featured: true,
    overview:
      "A full-stack event booking application developed as part of a company-assigned technical assessment with a 72-hour submission deadline.",
    problem:
      "Applicants needed to demonstrate an end-to-end event discovery and booking workflow within a strict 72-hour technical assessment window.",
    objectives: [
      "Implement user authentication",
      "Build application routing with protected routes",
      "Deliver the event booking workflow",
    ],
    features: [
      "User authentication",
      "Application routing",
      "Protected routes",
      "Event booking functionality",
    ],
    contribution:
      "Built the technical assessment application and implemented the available end-to-end booking and account workflows.",
    assessmentNote:
      "Technical assessment project; this is not employment or internship experience.",
  },

  // Data Science Projects
  {
    slug: "telecom-churn-prediction",
    title: "Telecom Churn Prediction",
    category: "Data Science",
    eyebrow: "Prediction · Machine learning",
    description:
      "A machine learning workflow to explore customer behavior and identify patterns linked to churn.",
    tags: ["Python", "Pandas", "Scikit-learn"],
    tone: "sand",
    icon: "⌁",
    status: "Completed",
    image: telecomImage,
    overview:
      "An exploratory machine learning project that studies telecom customer data and predicts churn risk.",
    problem:
      "Customer churn can be difficult to anticipate without examining service and account patterns together.",
    objectives: [
      "Prepare and explore customer data",
      "Compare predictive approaches",
      "Communicate useful patterns",
    ],
    features: [
      "Data cleaning and analysis",
      "Model training and evaluation",
      "Churn insight summary",
    ],
    contribution:
      "Prepared the analysis workflow and developed the predictive modeling approach.",
  },
  {
    slug: "mumbai-house-price-prediction",
    title: "Mumbai House Price Prediction",
    category: "Data Science",
    eyebrow: "Forecasting · Machine learning",
    description:
      "A data-driven estimate of Mumbai home prices using location and property characteristics.",
    tags: ["Python", "NumPy", "Scikit-learn"],
    tone: "clay",
    icon: "⌂",
    status: "Completed",
    image: MumbaiHousePricePredictor,
    overview:
      "A prediction project exploring how property characteristics and location relate to Mumbai housing prices.",
    problem:
      "Property prices vary widely across neighborhoods and features, making comparisons challenging.",
    objectives: [
      "Explore housing data",
      "Engineer useful property features",
      "Build and assess a regression model",
    ],
    features: ["Data exploration", "Feature preparation", "Price estimation"],
    contribution:
      "Developed the data preparation and model evaluation workflow.",
  },
  {
    slug: "diabetes-health-checker",
    title: "Diabetes Health Checker",
    category: "Data Science",
    eyebrow: "Health · Classification",
    description:
      "A health-focused machine learning concept that explores risk indicators in a clear interface.",
    tags: ["Python", "Pandas", "Scikit-learn"],
    tone: "olive",
    icon: "+",
    status: "Completed",
    image: DiabetesPredictor,
    overview:
      "A learning project that applies classification to health indicators and presents results in an approachable way.",
    problem:
      "Interpreting multiple health indicators together can be difficult without a clear summary.",
    objectives: [
      "Prepare health data for analysis",
      "Train a classification model",
      "Present model output clearly",
    ],
    features: [
      "Input-driven assessment",
      "Classification workflow",
      "Readable result summary",
    ],
    contribution:
      "Created the data science workflow and connected model predictions to a user-oriented concept.",
  },
  {
    slug: "customer-intelligence-segmentation",
    title: "Customer Intelligence & Segmentation System",
    category: "Data Science",
    eyebrow: "Customer analytics · RFM",
    description:
      "A customer analytics system using RFM analysis to explore purchasing behavior, customer segments, and revenue distribution.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    tone: "olive",
    icon: "◌",
    status: "Completed",
    image: customerSegmentation,
    featured: true,
    overview:
      "An analysis of the UCI Online Retail dataset using Recency, Frequency, and Monetary metrics to understand customer value and revenue contribution.",
    problem:
      "Retail transaction data can obscure purchasing patterns and the customers contributing most to revenue.",
    objectives: [
      "Clean and preprocess customer transaction data",
      "Calculate RFM metrics and define segments",
      "Analyze revenue contribution and Pareto distribution",
    ],
    features: [
      "Customer data preparation",
      "RFM analysis and segmentation",
      "Revenue contribution and behavior insights",
    ],
    contribution:
      "Project implementation details are not documented in this portfolio repository.",
    dataset: "UCI Online Retail",
  },

  // Machine Learning & AI Projects
  {
    slug: "nexstore-ai",
    title: "NexStore.AI — Retail Analytics & AI",
    category: "Machine Learning & AI",
    eyebrow: "Retail · Applied AI",
    description:
      "An AI-powered retail analytics concept for turning store data into more useful decisions.",
    tags: ["Python", "Machine Learning", "Analytics"],
    tone: "sand",
    icon: "◈",
    status: "In Progress",
    image: NexStoreAI,
    featured: true,
    overview:
      "NexStore.AI explores how analytics and AI can help retailers understand their operations and customers.",
    problem:
      "Retail teams often have to make decisions across disconnected data and changing customer patterns.",
    objectives: [
      "Unify useful retail signals",
      "Surface practical insights",
      "Explore AI-assisted decision support",
    ],
    features: [
      "Retail analytics concept",
      "AI-assisted insights",
      "Decision-oriented summaries",
    ],
    contribution:
      "Contributed to the project concept and applied analytics direction.",
  },
  {
    slug: "contract-intelligence-risk-scoring",
    title: "AI-Powered Contract Intelligence & Risk Scoring",
    category: "Machine Learning & AI",
    eyebrow: "Legal technology · NLP",
    description:
      "An AI-powered contract analysis system for extracting document text, identifying legal information, and assessing potential risks.",
    tags: [
      "Python",
      "FastAPI",
      "PyMuPDF",
      "Tesseract",
      "NLP",
      "NER",
      "Legal-RoBERTa",
      "spaCy",
    ],
    tone: "sand",
    icon: "§",
    status: "Completed",
    image: ContractIntelligence,
    featured: true,
    overview:
      "A contract intelligence project exploring document processing and language technologies to help surface key information and potential risk.",
    problem:
      "Reviewing complex agreements requires finding relevant clauses and entities across lengthy documents.",
    objectives: [
      "Extract text from digital and scanned PDFs",
      "Identify entities and classify legal clauses",
      "Analyze contract content for potential risk",
    ],
    features: [
      "PDF text extraction with PyMuPDF",
      "OCR with Tesseract",
      "Clause classification, entity recognition, semantic analysis, and risk scoring",
    ],
    contribution:
      "Contributing to the project through data science and machine learning work; implementation details remain in progress.",
  },

  // Automation Projects
  {
    slug: "automatic-marks-entry-v1",
    title: "Automatic Marks Entry System — V1",
    category: "Automation",
    eyebrow: "Education · Automation",
    description:
      "V1 of a system designed to automate the marks entry process for academic assessments.",
    tags: ["Automation", "Academic Assessments", "V1"],
    tone: "clay",
    icon: "✓",
    status: "Completed",
    image: AutomaticMarksEntrySystem,
    featured: true,
    overview:
      "A first-version system developed to automate the marks entry process for academic assessments.",
    problem:
      "Recording assessment marks can require repetitive manual entry and is prone to avoidable mistakes.",
    objectives: [
      "Automate the marks entry workflow",
      "Deliver the first usable system version",
    ],
    features: [
      "Automated academic marks entry workflow",
      "Completed first implementation version",
    ],
    contribution:
      "Developed the first version of the marks entry system. Implementation details and screenshots are awaiting source documentation.",
  },

  // College Projects
  {
    slug: "ai-government-scheme-project",
    title: "AI Government Scheme Project",
    category: "College Projects",
    eyebrow: "Civic tech · AI",
    description:
      "A student project concept for helping people discover government schemes relevant to them.",
    tags: ["Python", "NLP", "AI"],
    tone: "olive",
    icon: "⌘",
    status: "In Progress",
    image: GovernmentSchemeProject,
    overview:
      "An AI-assisted scheme discovery concept designed to make public information easier to navigate.",
    problem:
      "Finding relevant government schemes across many eligibility rules and information sources can be confusing.",
    objectives: [
      "Make scheme information easier to explore",
      "Match user context to relevant information",
      "Keep results understandable",
    ],
    features: [
      "Guided discovery concept",
      "Eligibility-aware matching",
      "Clear scheme summaries",
    ],
    contribution: "Helped shape the AI matching and user experience concept.",
  },
  {
    slug: "ai-emergency-responder",
    title: "AI-Based Emergency Responder",
    category: "College Projects",
    eyebrow: "Safety · AI systems",
    description:
      "An AI-enabled emergency response concept focused on helping people reach timely support.",
    tags: ["AI", "Python", "Full stack"],
    tone: "clay",
    icon: "↗",
    status: "Completed",
    image: AiBasedEmergencyResponder,
    featured: true,
    overview:
      "A college project exploring how AI and software can support faster emergency response coordination.",
    problem:
      "In urgent situations, people need a straightforward way to communicate essential information and find help.",
    objectives: [
      "Reduce friction in reporting an emergency",
      "Organize useful incident information",
      "Explore AI-supported prioritization",
    ],
    features: [
      "Emergency reporting concept",
      "Information organization",
      "Response coordination flow",
    ],
    contribution: "Contributed to the system concept and application workflow.",
  },
  {
    slug: "mom-generator",
    title: "Minutes of Meeting Generator",
    category: "College Projects",
    eyebrow: "Productivity · Automation",
    description:
      "A project designed to simplify the preparation of structured meeting minutes.",
    tags: ["Meeting Documentation", "Automation"],
    tone: "olive",
    icon: "≡",
    status: "Completed",
    image: MinutesOfMeeting,
    featured: true,
    overview:
      "A Minutes of Meeting generation project designed to simplify the process of preparing structured meeting documentation.",
    problem:
      "Preparing clear, structured minutes from meeting notes can require repeated formatting and manual organization.",
    objectives: [
      "Simplify meeting documentation",
      "Produce a more structured minutes workflow",
    ],
    features: [
      "Structured meeting documentation workflow",
      "Project implementation details awaiting source documentation",
    ],
    contribution:
      "Developed the project concept and implementation. Completion status, technical stack, input/output workflow, and screenshots require confirmation.",
  },
];

export const categories = [
  "All",
  "Web Development",
  "Data Science",
  "Machine Learning & AI",
  "Automation",
  "College Projects",
];
