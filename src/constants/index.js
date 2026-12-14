import { cdac, idrive, mstr, web, backend, creator, mobile, javascript, typescript, html, css, reactjs, redux, tailwind, git, docker, figma, threejs, mongodb, nodejs, carrent, jobit, tripguide } from "../assets";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "stack", title: "Stack" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Backend & distributed systems", icon: backend },
  { title: "Platform & cloud engineering", icon: creator },
  { title: "Full-stack product development", icon: web },
  { title: "AI developer automation", icon: mobile },
];

const technologies = [
  { name: "Java", icon: backend },
  { name: "Python", icon: creator },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React", icon: reactjs },
  { name: "Redux", icon: redux },
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "Spring Boot", icon: backend },
  { name: "Kafka", icon: mobile },
  { name: "Docker", icon: docker },
  { name: "Git", icon: git },
  { name: "Terraform", icon: threejs },
  { name: "Kubernetes", icon: nodejs },
  { name: "SQL", icon: mongodb },
  { name: "Tailwind", icon: tailwind },
  { name: "Figma", icon: figma },
];

const experiences = [
  {
    title: "Software Engineer III",
    company_name: "JPMorgan Chase & Co. · Mumbai, India",
    icon: backend,
    iconBg: "#ffffff",
    date: "Apr 2024 – Present",
    points: [
      "Designed and shipped a database-backed Kafka event park queue with a dead-letter queue, lease-based workers, de-duplication, backoff retries and a runtime kill switch; production go-live completed with zero retries or dead-letters.",
      "Led root-cause analysis of a major incident category, identifying Kafka redelivery (~19 re-handlings after long polls exceeded the 10-minute limit) and a silent task-drop defect; recovered every affected request without data loss and delivered republish tooling.",
      "Built a full-stack business-intelligence dashboard using Spring Boot, React/Vite and Kubernetes, with OAuth2/OIDC SSO, Kerberos-authenticated Oracle access and snapshot caching; achieved 99.5% unit-test coverage plus Cypress component tests.",
      "Improved event-pipeline responsiveness with millisecond Kafka acknowledgements and event-driven workers; built p50/p99 SQL latency reporting and diagnosed fixed-delay and log-replay contributors to latency.",
      "Built an NL2SQL chatbot and three AI-agent plugins for an internal AI marketplace, including evidence-backed incident triage, AI code-review sweeps across 22 repositories and sprint tagging from merged PRs.",
      "Automated release operations across 25+ repositories: release-aware merge watcher, branch cuts, version-bump PRs and dependency-ordered QA deployments."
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
    image: carrent,
    source_code_link: "https://github.com/vaibhav-jadhav0512"
  },
  {
    name: "AI Incident Triage Agent",
    description: "Evidence-backed incident analysis combining ticket history, service-desk records, Splunk logs, merged pull requests and SQL checks into an RCA comment.",
    tags: [{ name: "LLM Agents", color: "blue-text-gradient" }, { name: "MCP", color: "green-text-gradient" }, { name: "Splunk", color: "pink-text-gradient" }],
    image: jobit,
    source_code_link: "https://github.com/vaibhav-jadhav0512"
  },
  {
    name: "Business Intelligence Dashboard",
    description: "Full-stack dashboard with Spring Boot, React/Vite, Kubernetes, OAuth2/OIDC, Kerberos-authenticated Oracle connectivity and precomputed snapshot caching.",
    tags: [{ name: "Spring Boot", color: "blue-text-gradient" }, { name: "React", color: "green-text-gradient" }, { name: "Kubernetes", color: "pink-text-gradient" }],
    image: tripguide,
    source_code_link: "https://github.com/vaibhav-jadhav0512"
  }
];

export { services, technologies, experiences, testimonials, projects };
