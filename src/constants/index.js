import { cdac, idrive, mstr, backend } from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "stack", title: "Stack" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const technologies = [
  "Java", "Python", "TypeScript", "JavaScript", "SQL",
  "Spring Boot", "Spring / Jakarta EE", "Microservices", "Hibernate / JPA",
  "REST & SOAP", "Apache CXF", "jBPM", "Drools", "Apache Kafka",
  "Oracle", "PostgreSQL", "MySQL", "Elasticsearch", "Liquibase",
  "AWS", "Kubernetes", "Docker", "Terraform", "Jenkins", "Git", "Splunk",
  "React", "Redux", "Vite", "JUnit 5", "Mockito", "Cypress", "JaCoCo",
  "GitHub Copilot", "MCP", "LLM agent skills", "NL2SQL", "Machine Learning"
].map((name) => ({ name }));

const experiences = [
  {
    title: "Software Engineer III",
    company_name: "JPMorgan Chase & Co. · Mumbai, India",
    icon: backend,
    iconBg: "#ffffff",
    date: "Apr 2024 – Present",
    points: [
      "Designed and shipped a database-backed Kafka event park queue with a dead-letter queue, lease-based workers, de-duplication, backoff retries and a runtime kill switch; production go-live completed with zero retries or dead-letters.",
      "Led root-cause analysis of the platform's largest incident category (about half of support tickets): proved Kafka redelivery (~19 re-handlings after 70-minute polls broke the 10-minute limit) and a silent task-drop defect; recovered every affected request with no data loss and shipped republish tooling.",
      "Built a full-stack business-intelligence dashboard using Spring Boot, React/Vite and Kubernetes, with OAuth2/OIDC SSO, Kerberos-authenticated Oracle access and snapshot caching; achieved 99.5% unit-test coverage plus Cypress component tests.",
      "Improved event-pipeline responsiveness with millisecond Kafka acknowledgements and event-driven workers (3–4 seconds added per event); traced ~90% of submit latency to a fixed 63-second sleep, built SQL p50/p99 reporting and diagnosed log-pipeline overflow replaying events up to 46x.",
      "Built an NL2SQL chatbot and three AI-agent plugins for the firm's internal AI marketplace (two published), including evidence-backed incident triage, AI code-review sweeps across 22 repositories and sprint tagging from merged PRs.",
      "Automated release operations across 25+ repositories: a post-deploy merge watcher with ~80% fewer false positives after release-aware filtering, plus branch cuts, version-bump PRs and dependency-ordered QA deployments."
    ]
  },
  {
    title: "SDK Consultant",
    company_name: "MicroStrategy · Mumbai, India",
    icon: mstr,
    iconBg: "#ffffff",
    date: "Mar 2023 – Mar 2024",
    points: [
      "Designed and built custom visualizations for clients to support data-driven business decisions.",
      "Contributed to product-integrated endpoints, delivering robust client solutions.",
      "Worked in an Agile team, contributing to iterative releases and continuous improvement."
    ]
  },
  {
    title: "Programmer Analyst",
    company_name: "IDrive Software India Pvt. Ltd. · Bangalore, India",
    icon: idrive,
    iconBg: "#E6DEDD",
    date: "Aug 2022 – Mar 2023",
    points: [
      "Migrated IDrive Cloud Backup products from Spring MVC to React and Spring Boot microservices.",
      "Built authentication and authorization using JWT and Spring Security."
    ]
  },
  {
    title: "Project Engineer",
    company_name: "C-DAC Mumbai · Mumbai, India",
    icon: cdac,
    iconBg: "#383E56",
    date: "May 2021 – Aug 2022",
    points: [
      "Developed SMILE (System for Management of Credit Insurance & Leveraging Exports), a web application for ECGC of India.",
      "Owned design, development, debugging, unit testing and bug fixing."
    ]
  }
];

const testimonials = [];

const projects = [
  {
    name: "Kafka Event Resiliency",
    description: "Database-backed event park queue and dead-letter handling for an onboarding workflow, using leases, de-duplication, backoff retries and operational controls.",
    tags: [{ name: "Java", color: "blue-text-gradient" }, { name: "Kafka", color: "green-text-gradient" }, { name: "Oracle", color: "pink-text-gradient" }],
    source_code_link: "https://github.com/vaibhav-jadhav0512"
  },
  {
    name: "AI Incident Triage Agent",
    description: "Evidence-backed incident analysis combining ticket history, service-desk records, Splunk logs, merged pull requests and SQL checks into an RCA comment.",
    tags: [{ name: "LLM Agents", color: "blue-text-gradient" }, { name: "MCP", color: "green-text-gradient" }, { name: "Splunk", color: "pink-text-gradient" }],
    source_code_link: "https://github.com/vaibhav-jadhav0512"
  },
  {
    name: "Business Intelligence Dashboard",
    description: "Full-stack dashboard with Spring Boot, React/Vite, Kubernetes, OAuth2/OIDC, Kerberos-authenticated Oracle connectivity and precomputed snapshot caching.",
    tags: [{ name: "Spring Boot", color: "blue-text-gradient" }, { name: "React", color: "green-text-gradient" }, { name: "Kubernetes", color: "pink-text-gradient" }],
    source_code_link: "https://github.com/vaibhav-jadhav0512"
  }
];

export { technologies, experiences, projects, testimonials };
