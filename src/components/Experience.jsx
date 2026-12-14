import { motion } from "framer-motion";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { styles } from "../style";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#1d1836", color: "#fff", border: "1px solid rgba(145,94,255,.18)" }}
    contentArrowStyle={{ borderRight: "7px solid #1d1836" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg, boxShadow: "0 0 0 4px #915eff" }}
    icon={<div className="flex justify-center items-center w-full h-full"><img src={experience.icon} alt={experience.company_name} className="w-[70%] h-[70%] object-contain" /></div>}
  >
    <h3 className="text-white text-[22px] font-bold">{experience.title}</h3>
    <p className="text-secondary text-[14px] font-semibold mt-1">{experience.company_name}</p>
    <ul className="mt-5 list-disc ml-5 space-y-2">
      {experience.points.map((point, index) => <li key={index} className="text-white-100 text-[13px] leading-6 pl-1">{point}</li>)}
    </ul>
  </VerticalTimelineElement>
);

const Experience = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>Career journey</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>Experience.</h2>
    </motion.div>
    <div className="mt-16 flex flex-col">
      <VerticalTimeline>
        {experiences.map((experience, index) => <ExperienceCard key={index} experience={experience} />)}
      </VerticalTimeline>
    </div>
    <div className="mt-12 bg-tertiary border border-white/5 rounded-2xl p-6 max-w-3xl mx-auto">
      <h3 className="text-white font-bold text-lg">Education & certifications</h3>
      <p className="text-secondary text-sm mt-3 leading-6">PG Diploma in Advanced Computing (C-DAC certified), VITA Mumbai · Apr 2021</p>
      <p className="text-secondary text-sm mt-1 leading-6">Bachelor of Engineering, Government College of Engineering, Pune · Nov 2020</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {["AWS Certified Solutions Architect","AWS Certified Cloud Practitioner"].map((item) => <span key={item} className="rounded-full bg-[#915eff]/10 border border-[#915eff]/20 text-[#dfd9ff] px-3 py-2 text-xs">{item}</span>)}
      </div>
    </div>
  </>
);

export default SectionWrapper(Experience, "work");
