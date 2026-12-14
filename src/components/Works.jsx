import { motion } from "framer-motion";
import { styles } from "../style";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({ index, name, description, tags, source_code_link }) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.15, 0.65)} className="w-full md:w-[calc(50%-14px)] xl:w-[calc(33.333%-19px)]">
    <div className="bg-tertiary p-5 rounded-2xl h-full border border-white/5 hover:border-[#915eff]/50 transition">
      <div className="relative w-full h-[190px] overflow-hidden rounded-xl bg-gradient-to-br from-[#292044] via-[#17152b] to-[#101b2a] flex flex-col justify-between p-5">
        <span className="text-[#bba2ff] text-xs uppercase tracking-[0.22em]">0{index + 1} / Engineering case study</span>
        <div>
          <p className="text-white/50 text-xs uppercase tracking-widest">Selected work</p>
          <h3 className="text-white text-2xl font-bold mt-2">{name}</h3>
        </div>
        <a href={source_code_link} target="_blank" rel="noreferrer" aria-label="Open Vaibhav's GitHub profile" className="absolute top-4 right-4 bg-black/60 w-10 h-10 rounded-full flex justify-center items-center">
          <img src={github} alt="" className="w-5 h-5 object-contain" />
        </a>
      </div>
      <div className="mt-5">
        <h3 className="text-white font-bold text-xl">{name}</h3>
        <p className="mt-3 text-secondary text-sm leading-6">{description}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => <span key={tag.name} className={`text-xs ${tag.color}`}>#{tag.name}</span>)}
      </div>
    </div>
  </motion.div>
);

const Works = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Selected engineering work</p>
      <h2 className={styles.sectionHeadText}>Projects & impact.</h2>
    </motion.div>
    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-4 text-secondary text-[16px] max-w-4xl leading-7">
      A snapshot of platform, reliability and AI initiatives from my engineering work. GitHub links open my public profile; proprietary project source code is not published here.
    </motion.p>
    <div className="mt-12 flex flex-wrap gap-7">
      {projects.map((project, index) => <ProjectCard key={project.name} index={index} {...project} />)}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
