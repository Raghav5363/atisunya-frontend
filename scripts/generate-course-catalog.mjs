import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const coursesPath = path.join(__dirname, "..", "app", "data", "courses.json");

const featuredCodes = new Set([
  "AB-100",
  "AB-900",
  "AI-102",
  "AI-300",
  "AZ-104",
  "AZ-305",
  "AZ-500",
  "AZ-700",
  "DP-600",
  "DP-700",
  "GH-300",
  "MB-700",
  "MS-102",
  "PL-300",
  "SC-100",
  "SC-200",
]);

const advancedCodes = new Set([
  "AB-100",
  "AB-620",
  "AB-731",
  "AI-300",
  "AZ-120",
  "AZ-305",
  "AZ-400",
  "AZ-500",
  "AZ-800",
  "AZ-801",
  "DP-800",
  "GH-500",
  "MB-335",
  "MB-700",
  "MS-102",
  "PL-600",
  "SC-100",
  "SC-500",
]);

const securityCodes = new Set([
  "AZ-500",
  "GH-500",
  "SC-100",
  "SC-200",
  "SC-300",
  "SC-401",
  "SC-500",
  "SC-900",
]);

const slugOverrides = {
  "AI-102": "azure-ai-engineer-ai102",
  "AZ-104": "azure-administrator-az104",
  "AZ-204": "azure-developer-az204",
  "AZ-305": "azure-solutions-architect-az305",
  "AZ-400": "devops-engineer-az400",
  "AZ-500": "azure-security-technologies-az500",
  "AZ-700": "azure-network-engineer-az700",
  "AZ-900": "azure-fundamentals-az900",
  "DP-203": "azure-data-engineering-dp203",
  "DP-600": "fabric-analytics-engineer-dp600",
  "DP-900": "azure-data-fundamentals-dp900",
  "MS-102": "microsoft-365-administrator-ms102",
  "MS-900": "microsoft-365-fundamentals-ms900",
  "PL-300": "power-bi-data-analyst-pl300",
  "PL-400": "power-platform-developer-pl400",
  "PL-900": "power-platform-fundamentals-pl900",
  "SC-200": "security-operations-analyst-sc200",
  "SC-900": "security-compliance-identity-fundamentals-sc900",
};

const statusNotes = {
  "AI-102": "Microsoft Learn notes that AI-102 retires on June 30, 2026.",
  "AZ-204": "Microsoft Learn notes that AZ-204 retires on July 31, 2026.",
  "AZ-500": "Microsoft Learn notes that AZ-500 retires on August 31, 2026.",
  "AZ-800": "Microsoft Learn notes that AZ-800 retires on September 30, 2026.",
  "AZ-801": "Microsoft Learn notes that AZ-801 retires on September 30, 2026.",
  "DP-100": "Microsoft Learn notes that DP-100 retires on June 1, 2026.",
  "DP-203": "Microsoft Learn notes that DP-203 was retired on March 31, 2025.",
  "MB-210": "Microsoft Learn notes that MB-210 retired on November 30, 2024.",
  "MB-220": "Microsoft Learn notes that MB-220 retired on November 30, 2024.",
  "MB-240": "Microsoft Learn notes that MB-240 retires on June 30, 2026.",
  "MB-260": "Microsoft Learn notes that MB-260 retired on November 30, 2024.",
  "MB-280": "Microsoft Learn notes that MB-280 retires on July 31, 2026.",
  "MB-700": "Microsoft Learn notes that MB-700 retires on June 30, 2026.",
  "MS-900": "Microsoft Learn notes that MS-900 was retired on March 31, 2026.",
  "PL-200": "Microsoft Learn notes that PL-200 retires on August 31, 2026.",
  "PL-500": "Microsoft Learn notes that PL-500 retires on June 30, 2026.",
  "PL-600": "Microsoft Learn notes that PL-600 retires on June 30, 2026.",
};

const toolMap = {
  AB: [
    "Microsoft 365 Copilot",
    "Copilot Studio",
    "Power Platform",
    "Dynamics 365",
    "Microsoft Entra ID",
  ],
  AI: [
    "Azure AI Foundry",
    "Azure OpenAI",
    "Azure AI Search",
    "Prompt Flow",
    "Azure AI Services",
  ],
  AZ: [
    "Azure Portal",
    "Azure CLI",
    "Bicep",
    "Azure Monitor",
    "Microsoft Entra ID",
  ],
  DP: [
    "Microsoft Fabric",
    "Azure Data Factory",
    "Azure SQL",
    "Azure Cosmos DB",
    "Azure Databricks",
  ],
  GH: [
    "GitHub Enterprise",
    "GitHub Actions",
    "GitHub Copilot",
    "GitHub Advanced Security",
    "Codespaces",
  ],
  MB: [
    "Dynamics 365",
    "Dataverse",
    "Power Platform",
    "Lifecycle Services",
    "Power BI",
  ],
  MD: [
    "Microsoft Intune",
    "Windows Autopilot",
    "Microsoft Entra ID",
    "Defender for Endpoint",
    "Configuration Profiles",
  ],
  MS: [
    "Microsoft 365 Admin Center",
    "Microsoft Teams",
    "Microsoft Entra ID",
    "Microsoft Defender XDR",
    "Microsoft Purview",
  ],
  PL: [
    "Power Apps",
    "Power Automate",
    "Dataverse",
    "Power BI",
    "Copilot Studio",
  ],
  SC: [
    "Microsoft Sentinel",
    "Microsoft Defender",
    "Microsoft Entra ID",
    "Microsoft Purview",
    "Security Copilot",
  ],
};

const courseSeeds = [
  { examCode: "AB-100", title: "Agentic AI Business Solutions Architect" },
  { examCode: "AB-620", title: "Designing and Building Integrated AI Solutions in Copilot Studio" },
  { examCode: "AB-730", title: "AI Business Professional" },
  { examCode: "AB-731", title: "AI Transformation Leader" },
  { examCode: "AB-900", title: "Microsoft 365 Copilot and Agent Administration Fundamentals" },
  { examCode: "AI-102", title: "Designing and Implementing a Microsoft Azure AI Solution" },
  { examCode: "AI-103", title: "Developing AI Apps and Agents on Azure" },
  { examCode: "AI-300", title: "Operationalizing Machine Learning and Generative AI Solutions" },
  { examCode: "AI-900", title: "Microsoft Azure AI Fundamentals" },
  { examCode: "AI-901", title: "Microsoft Azure AI Fundamentals" },
  { examCode: "AZ-104", title: "Microsoft Azure Administrator" },
  { examCode: "AZ-120", title: "Planning and Administering Azure for SAP Workloads" },
  { examCode: "AZ-140", title: "Configuring and Operating Microsoft Azure Virtual Desktop" },
  { examCode: "AZ-204", title: "Developing Solutions for Microsoft Azure" },
  { examCode: "AZ-305", title: "Designing Microsoft Azure Infrastructure Solutions" },
  { examCode: "AZ-400", title: "Designing and Implementing Microsoft DevOps Solutions" },
  { examCode: "AZ-500", title: "Microsoft Azure Security Technologies" },
  { examCode: "AZ-700", title: "Designing and Implementing Microsoft Azure Networking Solutions" },
  { examCode: "AZ-800", title: "Administering Windows Server Hybrid Core Infrastructure" },
  { examCode: "AZ-801", title: "Configuring Windows Server Hybrid Advanced Services" },
  { examCode: "AZ-900", title: "Microsoft Azure Fundamentals" },
  { examCode: "DP-100", title: "Designing and Implementing a Data Science Solution on Azure" },
  { examCode: "DP-203", title: "Data Engineering on Microsoft Azure" },
  { examCode: "DP-300", title: "Administering Microsoft Azure SQL Solutions" },
  { examCode: "DP-420", title: "Designing and Implementing Cloud-Native Applications Using Microsoft Azure Cosmos DB" },
  { examCode: "DP-600", title: "Implementing Analytics Solutions Using Microsoft Fabric" },
  { examCode: "DP-700", title: "Implementing Data Engineering Solutions Using Microsoft Fabric" },
  { examCode: "DP-750", title: "Implementing Data Engineering Solutions Using Azure Databricks" },
  { examCode: "DP-800", title: "Developing AI-Enabled Database Solutions" },
  { examCode: "DP-900", title: "Microsoft Azure Data Fundamentals" },
  { examCode: "GH-100", title: "GitHub Enterprise Administrator" },
  { examCode: "GH-200", title: "GitHub Actions" },
  { examCode: "GH-300", title: "GitHub Copilot" },
  { examCode: "GH-500", title: "GitHub Advanced Security" },
  { examCode: "GH-900", title: "GitHub Foundations" },
  { examCode: "MB-210", title: "Microsoft Dynamics 365 Sales Functional Consultant" },
  { examCode: "MB-220", title: "Microsoft Dynamics 365 Customer Insights (Journeys) Functional Consultant" },
  { examCode: "MB-230", title: "Microsoft Dynamics 365 Customer Service Functional Consultant" },
  { examCode: "MB-240", title: "Microsoft Dynamics 365 Field Service Functional Consultant" },
  { examCode: "MB-260", title: "Microsoft Dynamics 365 Customer Insights (Data) Specialist" },
  { examCode: "MB-280", title: "Microsoft Dynamics 365 Customer Experience Analyst" },
  { examCode: "MB-310", title: "Microsoft Dynamics 365 Finance Functional Consultant" },
  { examCode: "MB-330", title: "Microsoft Dynamics 365 Supply Chain Management Functional Consultant" },
  { examCode: "MB-335", title: "Microsoft Dynamics 365 Supply Chain Management Functional Consultant Expert" },
  { examCode: "MB-500", title: "Microsoft Dynamics 365: Finance and Operations Apps Developer" },
  { examCode: "MB-700", title: "Microsoft Dynamics 365: Finance and Operations Apps Solution Architect" },
  { examCode: "MB-800", title: "Microsoft Dynamics 365 Business Central Functional Consultant" },
  { examCode: "MB-820", title: "Microsoft Dynamics 365 Business Central Developer" },
  { examCode: "MD-102", title: "Endpoint Administrator" },
  { examCode: "MS-102", title: "Microsoft 365 Administrator" },
  { examCode: "MS-700", title: "Managing Microsoft Teams" },
  { examCode: "MS-721", title: "Collaboration Communications Systems Engineer" },
  { examCode: "MS-900", title: "Microsoft 365 Fundamentals" },
  { examCode: "PL-200", title: "Microsoft Power Platform Functional Consultant" },
  { examCode: "PL-300", title: "Microsoft Power BI Data Analyst" },
  { examCode: "PL-400", title: "Microsoft Power Platform Developer" },
  { examCode: "PL-500", title: "Microsoft Power Automate RPA Developer" },
  { examCode: "PL-600", title: "Microsoft Power Platform Solution Architect" },
  { examCode: "PL-900", title: "Microsoft Power Platform Fundamentals" },
  { examCode: "SC-100", title: "Microsoft Cybersecurity Architect" },
  { examCode: "SC-200", title: "Microsoft Security Operations Analyst" },
  { examCode: "SC-300", title: "Microsoft Identity and Access Administrator" },
  { examCode: "SC-401", title: "Administering Information Security in Microsoft 365" },
  { examCode: "SC-500", title: "Implementing End-to-End Security Controls for Cloud and AI Workloads" },
  { examCode: "SC-900", title: "Microsoft Security, Compliance, and Identity Fundamentals" },
];

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getPrefix(examCode) {
  return examCode.split("-")[0];
}

function deriveCategory(examCode, title) {
  const prefix = getPrefix(examCode);

  switch (prefix) {
    case "AB":
      return "Agentic AI & Copilot Business Apps";
    case "AI":
      return "Azure AI & Foundry";
    case "AZ":
      return title.includes("Windows Server Hybrid")
        ? "Azure Infrastructure & Hybrid"
        : title.includes("Security") || title.includes("DevOps")
          ? "Azure Security & DevOps"
          : "Azure Infrastructure";
    case "DP":
      return "Data, Fabric & Databases";
    case "GH":
      return title.includes("Security")
        ? "GitHub, DevOps & Security"
        : "GitHub, DevOps & Automation";
    case "MB":
      return "Dynamics 365 & Business Applications";
    case "MD":
      return "Endpoint & Device Management";
    case "MS":
      return "Modern Work & Collaboration";
    case "PL":
      return "Power Platform";
    case "SC":
      return "Security & Compliance";
    default:
      return "Microsoft Credentials";
  }
}

function deriveSubcategory(examCode, title) {
  if (/AI Solution/i.test(title)) {
    return "AI Engineering";
  }

  if (/AI Apps and Agents/i.test(title)) {
    return "AI App Development";
  }

  if (/Machine Learning and Generative AI/i.test(title)) {
    return "MLOps & GenAI";
  }

  if (/Copilot Studio/i.test(title)) {
    return "Copilot Engineering";
  }

  if (/Business Professional/i.test(title)) {
    return "Business Readiness";
  }

  if (/Transformation Leader/i.test(title)) {
    return "Leadership";
  }

  if (/GitHub Actions/i.test(title) || /Power Automate RPA/i.test(title)) {
    return "Automation";
  }

  if (/GitHub Copilot/i.test(title)) {
    return "AI Assisted Development";
  }

  if (/Customer Insights \(Journeys\)/i.test(title)) {
    return "Customer Journeys";
  }

  if (/Customer Insights \(Data\)/i.test(title)) {
    return "Customer Data";
  }

  if (/Customer Experience Analyst/i.test(title)) {
    return "Customer Experience";
  }

  if (/Data Science/i.test(title)) {
    return "Data Science";
  }

  if (/Data Engineering|Databricks/i.test(title)) {
    return "Data Engineering";
  }

  if (/Azure SQL/i.test(title)) {
    return "Database Administration";
  }

  if (/Cloud-Native Applications/i.test(title)) {
    return "Cloud-Native Development";
  }

  if (/Identity and Access/i.test(title)) {
    return "Identity";
  }

  if (/Information Security/i.test(title)) {
    return "Information Protection";
  }

  if (/Business Central/i.test(title)) {
    return "Business Central";
  }

  if (/Power BI Data Analyst|Analytics Solutions Using Microsoft Fabric/i.test(title)) {
    return "Analytics";
  }

  if (/Virtual Desktop/i.test(title)) {
    return "Virtual Desktop";
  }

  if (/SAP/i.test(title)) {
    return "SAP on Azure";
  }

  if (/Sales Functional Consultant/i.test(title)) {
    return "Sales";
  }

  if (/Customer Service/i.test(title)) {
    return "Customer Service";
  }

  if (/Field Service/i.test(title)) {
    return "Field Service";
  }

  if (/Supply Chain/i.test(title)) {
    return "Supply Chain";
  }

  if (/Finance/i.test(title)) {
    return "Finance";
  }

  if (/Fundamentals|Foundations/i.test(title)) {
    return "Fundamentals";
  }

  if (/Copilot/i.test(title) && /^AB-/.test(examCode)) {
    return "Copilot";
  }

  if (/Architect|Architecture/i.test(title)) {
    return "Architecture";
  }

  if (/Administrator|Administering|Administration/i.test(title)) {
    return "Administration";
  }

  if (/Security|Cybersecurity|Identity/i.test(title)) {
    return "Security";
  }

  if (/Developer|Developing/i.test(title)) {
    return "Development";
  }

  if (/Engineer|Engineering/i.test(title)) {
    return "Engineering";
  }

  if (/Analyst|Analytics/i.test(title)) {
    return "Analytics";
  }

  if (/Functional Consultant/i.test(title)) {
    return "Functional Consulting";
  }

  if (/Business Central/i.test(title)) {
    return "Business Central";
  }

  if (/Dynamics 365 Sales/i.test(title)) {
    return "Sales";
  }

  if (/Customer Service/i.test(title)) {
    return "Customer Service";
  }

  if (/Field Service/i.test(title)) {
    return "Field Service";
  }

  if (/Supply Chain/i.test(title)) {
    return "Supply Chain";
  }

  if (/Finance/i.test(title)) {
    return "Finance";
  }

  if (/Teams|Communications/i.test(title)) {
    return "Collaboration";
  }

  if (/Virtual Desktop/i.test(title)) {
    return "Virtual Desktop";
  }

  if (/SAP/i.test(title)) {
    return "SAP on Azure";
  }

  return "Professional Track";
}

function deriveRole(examCode, title) {
  if (/Cybersecurity Architect/i.test(title)) {
    return "Cybersecurity Architect";
  }

  if (/Azure AI Solution/i.test(title)) {
    return "AI Engineer";
  }

  if (/AI Apps and Agents/i.test(title)) {
    return "AI App Developer";
  }

  if (/Machine Learning and Generative AI/i.test(title)) {
    return "ML & GenAI Engineer";
  }

  if (/Business Professional/i.test(title)) {
    return "Business Professional";
  }

  if (/Transformation Leader/i.test(title)) {
    return "Transformation Leader";
  }

  if (/DevOps Solutions/i.test(title)) {
    return "DevOps Engineer";
  }

  if (/Windows Server Hybrid Core Infrastructure/i.test(title)) {
    return "Hybrid Administrator";
  }

  if (/Windows Server Hybrid Advanced Services/i.test(title)) {
    return "Hybrid Specialist";
  }

  if (/Solution Architect|Architect/i.test(title)) {
    return "Solutions Architect";
  }

  if (/Functional Consultant/i.test(title)) {
    return "Functional Consultant";
  }

  if (/GitHub Actions/i.test(title)) {
    return "DevOps Engineer";
  }

  if (/GitHub Copilot/i.test(title)) {
    return "Copilot Practitioner";
  }

  if (/GitHub Advanced Security/i.test(title)) {
    return "Security Engineer";
  }

  if (/Data Science/i.test(title)) {
    return "Data Scientist";
  }

  if (/Data Engineering|Databricks/i.test(title)) {
    return "Data Engineer";
  }

  if (/Azure SQL/i.test(title)) {
    return "SQL Administrator";
  }

  if (/Cosmos DB/i.test(title)) {
    return "Cosmos DB Developer";
  }

  if (/Power BI Data Analyst/i.test(title)) {
    return "Data Analyst";
  }

  if (/Power Automate RPA/i.test(title)) {
    return "Automation Developer";
  }

  if (/Identity and Access/i.test(title)) {
    return "Identity Administrator";
  }

  if (/Security Operations Analyst/i.test(title)) {
    return "Security Analyst";
  }

  if (/Information Security in Microsoft 365/i.test(title)) {
    return "Information Security Administrator";
  }

  if (/End-to-End Security Controls/i.test(title)) {
    return "Security Engineer";
  }

  if (/Endpoint Administrator/i.test(title)) {
    return "Endpoint Administrator";
  }

  if (/Managing Microsoft Teams/i.test(title)) {
    return "Teams Administrator";
  }

  if (/Collaboration Communications Systems Engineer/i.test(title)) {
    return "Communications Engineer";
  }

  if (/SAP Workloads/i.test(title)) {
    return "SAP on Azure Specialist";
  }

  if (/Virtual Desktop/i.test(title)) {
    return "Virtual Desktop Engineer";
  }

  if (/Networking Solutions/i.test(title)) {
    return "Network Engineer";
  }

  if (/Security Technologies/i.test(title)) {
    return "Security Engineer";
  }

  if (/Data Engineering Solutions Using Microsoft Fabric/i.test(title)) {
    return "Fabric Data Engineer";
  }

  if (/Analytics Solutions Using Microsoft Fabric/i.test(title)) {
    return "Analytics Engineer";
  }

  if (/Business Central Developer/i.test(title)) {
    return "Business Central Developer";
  }

  if (/Business Central Functional Consultant/i.test(title)) {
    return "Business Central Consultant";
  }

  if (/Administrator/i.test(title)) {
    return "Administrator";
  }

  if (/Developer|Developing/i.test(title)) {
    return "Developer";
  }

  if (/Engineer/i.test(title)) {
    return "Engineer";
  }

  if (/Analyst/i.test(title)) {
    return "Analyst";
  }

  if (/Specialist/i.test(title)) {
    return "Specialist";
  }

  if (/Foundations|Fundamentals/i.test(title)) {
    return "Fundamentals";
  }

  if (/Copilot/i.test(title)) {
    return "Copilot Specialist";
  }

  if (/Security/i.test(title)) {
    return "Security Practitioner";
  }

  return `${getPrefix(examCode)} Credential Track`;
}

function deriveLevel(examCode, title) {
  if (/Fundamentals|Foundations|Business Professional/i.test(title) || /-90\d$/.test(examCode)) {
    return "Beginner";
  }

  if (advancedCodes.has(examCode) || /Architect|Leader|Expert/i.test(title)) {
    return "Advanced";
  }

  return "Intermediate";
}

function derivePrice(examCode, level, category) {
  if (level === "Beginner") {
    return 25000;
  }

  if (level === "Advanced" || securityCodes.has(examCode) || category.includes("Security")) {
    return 40000;
  }

  return 35000;
}

function deriveRating(level, examCode) {
  if (level === "Beginner") {
    return 4.7;
  }

  if (securityCodes.has(examCode) || level === "Advanced") {
    return 4.9;
  }

  return 4.8;
}

function deriveDuration(level) {
  if (level === "Beginner") {
    return "2 days";
  }

  if (level === "Advanced") {
    return "5 days";
  }

  return "4 days";
}

function deriveFormat(level, category) {
  if (level === "Beginner") {
    return "Foundation workshop, live online batch, and corporate starter program";
  }

  if (category.includes("Security")) {
    return "Lab-first cohort, private security workshop, and enterprise capability program";
  }

  if (level === "Advanced") {
    return "Architect-led cohort, hands-on labs, and private enterprise delivery";
  }

  return "Instructor-led cohort, hands-on labs, and public or private delivery batch";
}

function deriveAudience(examCode, category) {
  const prefix = getPrefix(examCode);

  switch (prefix) {
    case "AB":
      return "Business application architects, Copilot Studio builders, transformation leads, and consultants integrating agentic AI into Microsoft business solutions.";
    case "AI":
      return "AI engineers, app developers, solution designers, and innovation teams building Azure AI and Foundry workloads.";
    case "AZ":
      return "Cloud administrators, platform engineers, infrastructure teams, and architects responsible for Azure delivery.";
    case "DP":
      return "Data engineers, analytics teams, platform developers, and database professionals building modern Microsoft data estates.";
    case "GH":
      return "Developers, DevOps teams, platform engineers, and security practitioners standardizing GitHub workflows.";
    case "MB":
      return "Dynamics 365 consultants, business analysts, implementation partners, and delivery teams driving business applications.";
    case "MD":
      return "Endpoint administrators, workplace IT teams, and device-management specialists operating modern desktop estates.";
    case "MS":
      return "Microsoft 365 administrators, Teams engineers, collaboration teams, and workplace transformation practitioners.";
    case "PL":
      return "Power Platform makers, analysts, developers, consultants, and automation teams scaling low-code delivery.";
    case "SC":
      return "Security architects, identity teams, SOC analysts, compliance leaders, and cloud security practitioners.";
    default:
      return `Professionals building capability in ${category.toLowerCase()} workloads.`;
  }
}

function deriveSummary(examCode, category, title) {
  return `Build professional capability in ${title} with official Microsoft Learn ${examCode} study-guide alignment, hands-on delivery scenarios, and structured certification readiness support.`;
}

function deriveOutcomes(examCode, title) {
  return [
    `Understand the official ${examCode} skills measured for ${title} and the decision areas that matter most in delivery.`,
    "Build practical delivery confidence with guided labs, architecture reviews, and scenario-based walkthroughs.",
    "Move toward certification readiness with a clearer plan for projects, interviews, and role progression.",
  ];
}

function deriveModules(examCode, subcategory) {
  return [
    `Official ${examCode} study guide walkthrough and role expectations`,
    `Core ${subcategory.toLowerCase()} workflows, platform services, and implementation patterns`,
    "Hands-on labs, troubleshooting patterns, governance checkpoints, and delivery reviews",
    "Practice assessment strategy, revision plan, and certification readiness sprint",
  ];
}

function deriveSkillsMeasured(examCode, category, subcategory) {
  return [
    `Map business and technical requirements to ${examCode} objectives`,
    `Implement core ${subcategory.toLowerCase()} scenarios across ${category.toLowerCase()}`,
    "Secure, monitor, troubleshoot, and optimize production-oriented workflows",
    `Prepare confidently for the official ${examCode} Microsoft Learn assessment`,
  ];
}

function derivePrerequisites(level) {
  if (level === "Beginner") {
    return [
      "No prior certification is required; basic digital or IT awareness is enough to get started.",
      "Useful for students, freshers, and teams building structured Microsoft platform familiarity.",
    ];
  }

  if (level === "Advanced") {
    return [
      "Prior hands-on delivery experience in the related Microsoft stack is strongly recommended.",
      "Best suited for architects, leads, consultants, or specialist engineers handling production scenarios.",
    ];
  }

  return [
    "Working familiarity with the related Microsoft platform or business process is recommended.",
    "Comfort with administration, development, analytics, or functional delivery workflows will help you move faster.",
  ];
}

function deriveLearningModes(level) {
  if (level === "Beginner") {
    return [
      "Weekend foundation batch",
      "Corporate awareness session",
      "College-to-career bridge program",
    ];
  }

  if (level === "Advanced") {
    return [
      "Architect-led bootcamp",
      "Private enterprise immersion",
      "Fast-track expert cohort",
    ];
  }

  return [
    "Weekday lab cohort",
    "Weekend certification batch",
    "Private team delivery",
  ];
}

function buildCourse(seed) {
  const examCode = seed.examCode;
  const title = seed.title;
  const category = deriveCategory(examCode, title);
  const subcategory = deriveSubcategory(examCode, title);
  const role = deriveRole(examCode, title);
  const level = deriveLevel(examCode, title);
  const price = derivePrice(examCode, level, category);
  const prefix = getPrefix(examCode);
  const slug = slugOverrides[examCode] ?? `${slugify(title)}-${examCode.toLowerCase()}`;

  return {
    slug,
    title,
    examCode,
    category,
    subcategory,
    price,
    rating: deriveRating(level, examCode),
    audience: deriveAudience(examCode, category),
    duration: deriveDuration(level),
    format: deriveFormat(level, category),
    level,
    role,
    certifications: [`${examCode} exam readiness`, "Microsoft Learn study guide"],
    officialUrl: `https://learn.microsoft.com/en-us/credentials/certifications/exams/${examCode.toLowerCase()}/`,
    studyGuideUrl: `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/${examCode.toLowerCase()}`,
    isFeatured: featuredCodes.has(examCode),
    ...(statusNotes[examCode] ? { statusNote: statusNotes[examCode] } : {}),
    summary: deriveSummary(examCode, category, title),
    outcomes: deriveOutcomes(examCode, title),
    modules: deriveModules(examCode, subcategory),
    skillsMeasured: deriveSkillsMeasured(examCode, category, subcategory),
    prerequisites: derivePrerequisites(level),
    tools: toolMap[prefix],
    learningModes: deriveLearningModes(level),
  };
}

const courses = courseSeeds.map(buildCourse);
fs.writeFileSync(coursesPath, `${JSON.stringify(courses, null, 2)}\n`);

console.log(`Generated ${courses.length} Microsoft course entries at ${coursesPath}`);
