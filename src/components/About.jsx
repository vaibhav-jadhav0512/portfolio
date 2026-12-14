import { motion } from "framer-motion";
import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const focusAreas = [
  { title: "Backend & distributed systems", detail: "Java, Spring Boot, Kafka, microservices and event-driven workflows." },
  { title: "Platform engineering", detail: "Kubernetes, AWS, Terraform, CI/CD and production reliability." },
  { title: "AI for developer productivity", detail: "LLM agents, MCP integrations, NL2SQL and evidence-backed incident triage." },
];

const About = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Engineering reliable systems.</h2>
    </motion.div>
    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-5 text-secondary text-[16px] sm:text-[17px] max-w-4xl leading-[30px]">
      Software engineer with 5.5+ years of experience building Java, Spring Boot and Kafka systems. I work on high-volume client-onboarding platforms, production root-cause analysis, event-driven resiliency, platform upgrades and AI-driven developer automation. I enjoy taking ambiguous operational problems, tracing them to their root cause and shipping practical, measurable improvements.
    </motion.p>
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
      {focusAreas.map((item, index) => (
        <motion.div variants={fadeIn("up", "spring", index * 0.15, 0.65)} key={item.title} className="bg-tertiary border border-white/5 rounded-2xl p-6 hover:border-[#915eff]/60 transition">
          <div className="text-[#915eff] text-sm font-semibold mb-4">0{index + 1}</div>
          <h3 className="text-white text-xl font-bold">{item.title}</h3>
          <p className="mt-3 text-secondary text-sm leading-6">{item.detail}</p>
        </motion.div>
      ))}
    </div>
    <div className="mt-10 flex flex-wrap gap-3">
      {["Java 21","Spring Boot","Apache Kafka","Microservices","Kubernetes","AWS","Terraform","Python","React","LLM Agents","MCP"].map((tag) => <span key={tag} className="px-3 py-2 rounded-full text-xs sm:text-sm text-[#dfd9ff] bg-[#915eff]/10 border border-[#915eff]/20">{tag}</span>)}
    </div>
  </>
);

export default SectionWrapper(About, "about");
