import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { styles } from "../style";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({ index, name, description, tags, image, source_code_link }) => (
  <motion.div variants={fadeIn("up", "spring", index * 0.15, 0.65)} className="w-full md:w-[calc(50%-14px)] xl:w-[calc(33.333%-19px)]">
    <Tilt className="bg-tertiary p-5 rounded-2xl h-full border border-white/5 hover:border-[#915eff]/50 transition">
      <div className="relative w-full h-[190px] overflow-hidden rounded-xl">
        <img src={image} alt="" className="w-full h-full object-cover opacity-80" />
        <a href={source_code_link} target="_blank" rel="noreferrer" aria-label={`Open GitHub for ${name}`} className="absolute top-3 right-3 bg-black/75 w-10 h-10 rounded-full flex justify-center items-center">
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
    </Tilt>
  </motion.div>
);

const Works = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Selected engineering work</p>
      <h2 className={styles.sectionHeadText}>Projects & impact.</h2>
    </motion.div>
    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-4 text-secondary text-[16px] max-w-4xl leading-7">
      A snapshot of platform, reliability and AI initiatives from my engineering work. These are professional work examples; source links point to my GitHub profile rather than implying that proprietary code is public.
    </motion.p>
    <div className="mt-12 flex flex-wrap gap-7" id="projects">
      {projects.map((project, index) => <ProjectCard key={project.name} index={index} {...project} />)}
    </div>
  </>
);

export default SectionWrapper(Works, "projects");
