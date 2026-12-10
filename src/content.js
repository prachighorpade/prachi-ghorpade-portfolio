export const portfolio = {
  name: "Prachi Ghorpade",
  role: "Systems Engineer | Java Spring Boot Developer | Microservices",
  phone: "+917058622075",
  phoneDisplay: "+91 70586 22075",
  email: "prachighorpade1996@gmail.com",
  github: "https://github.com/prachighorpade",
  linkedin: "https://www.linkedin.com/in/prachi-ghorpade-8a5206145/",
  skills: [
    "Java 17",
    "Spring Boot",
    "Microservices",
    "Apache Kafka",
    "PostgreSQL",
    "AWS S3",
    "Docker",
    "REST APIs",
    "JUnit / Mockito",
    "Jenkins / Maven",
    "Production Support",
  ],
};

export const experienceSignals = [
  { value: 4, suffix: "+", label: "years engineering", detail: "Backend systems" },
  { value: 3, suffix: "", label: "client contexts", detail: "UK · US · Europe" },
  { value: 17, suffix: "", label: "Java runtime", detail: "Modernization to Java 17" },
  { value: 2, suffix: "", label: "Kafka recovery paths", detail: "Retry · DLT patterns" },
];

export const projects = [
  {
    number: "01",
    name: "BFSI insurance platform",
    type: "JAVA MICROSERVICES",
    summary: "Quote generation and policy processing built for reliable asynchronous workflows.",
    problem: "Insurance quote and policy workflows need services that can communicate reliably while handling failures without losing messages.",
    architecture: "Spring Boot services · REST APIs · Apache Kafka · AWS S3",
    solution: "Developed and maintained microservices, connected asynchronous Kafka flows, and integrated S3 storage with retention policies.",
    impact: "Improved fault tolerance and message recovery with Kafka retry and dead-letter mechanisms.",
    stack: ["Java 17", "Spring Boot", "Kafka", "AWS S3"],
    visual: "network",
  },
  {
    number: "02",
    name: "Java & WebSphere migration",
    type: "APPLICATION MODERNIZATION",
    summary: "A legacy platform migration from Java 1.7 / WebSphere 7 to Java 8 / WAS 9.",
    problem: "An established enterprise application depended on aging Java and application-server versions.",
    architecture: "Core Java application · SQL · WebSphere Application Server",
    solution: "Led the migration, optimized SQL changes, and added JUnit validation and Checkmarx security checks.",
    impact: "Improved system performance and compatibility while reducing security vulnerabilities.",
    stack: ["Java 8", "WebSphere 9", "SQL", "JUnit", "Checkmarx"],
    visual: "migration",
  },
  {
    number: "03",
    name: "Event recovery patterns",
    type: "KAFKA PLATFORM INTEGRATION",
    summary: "Retry and dead-letter topic patterns for resilient event-driven services.",
    problem: "Transient and persistent processing failures need distinct handling so one bad event doesn't block downstream work.",
    architecture: "Kafka topics · Retry topics · Dead-letter topics · Spring Boot consumers",
    solution: "Implemented retry and DLT mechanisms and traced messages across distributed services.",
    impact: "Improved fault tolerance and message recovery for distributed workflows.",
    stack: ["Apache Kafka", "Spring Boot", "Kafdrop", "Microservices"],
    visual: "stream",
  },
  {
    number: "04",
    name: "Production operations",
    type: "INCIDENT RESPONSE & SUPPORT",
    summary: "L2/L3 support and release validation for enterprise applications.",
    problem: "Production issues require fast diagnosis across application logs, message flows, and infrastructure signals.",
    architecture: "Application logs · Dynatrace · Kafdrop · Release pipeline",
    solution: "Investigated incidents, supported smoke tests and release validation, and collaborated on root-cause analysis.",
    impact: "Resolved application issues, delivered features, and supported smoke testing and release validation.",
    stack: ["Dynatrace", "Splunk", "JUnit", "Agile", "CI/CD"],
    visual: "ops",
  },
];

export const timeline = [
  { period: "SEP 2025 — NOW", role: "Systems Engineer · UK client", focus: "Insurance microservices · Java 17 · Kafka · AWS S3" },
  { period: "JAN 2025 — AUG 2025", role: "Systems Engineer · US client", focus: "Java / WebSphere modernization · secure coding" },
  { period: "NOV 2022 — DEC 2024", role: "Systems Engineer · Europe client", focus: "L2/L3 application support · feature delivery · JUnit" },
  { period: "APR 2021 — OCT 2022", role: "Associate Systems Engineer", focus: "Automation · monitoring · application support" },
];

export const eventTopics = [
  { name: "Quote Events", color: "orange" },
  { name: "Policy Events", color: "cyan" },
  { name: "Retry Topics", color: "violet" },
  { name: "Dead Letter Topics", color: "green" },
];
