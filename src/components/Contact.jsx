import { motion } from "framer-motion";
import { styles } from "../style";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Contact = () => (
  <div className="mt-10">
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Let's connect</p>
      <h2 className={styles.sectionHeadText}>Get in touch.</h2>
    </motion.div>
    <motion.div variants={fadeIn("", "", 0.15, 0.8)} className="mt-8 bg-tertiary border border-white/5 rounded-2xl p-7 sm:p-10">
      <p className="text-secondary leading-7 max-w-2xl">Interested in backend engineering, platform reliability, distributed systems or practical AI developer tooling? Reach out through email or connect with me on LinkedIn and GitHub.</p>
      <div className="mt-7 flex flex-wrap gap-4">
        <a href="mailto:vaibhav.jadhav0596@gmail.com" className="bg-[#915eff] hover:bg-[#7b4de0] transition text-white font-semibold px-6 py-3 rounded-xl">vaibhav.jadhav0596@gmail.com</a>
        <a href="https://www.linkedin.com/in/vaibhavjadhav0512/" target="_blank" rel="noreferrer" className="border border-white/20 hover:border-[#915eff] text-white px-6 py-3 rounded-xl transition">LinkedIn ↗</a>
        <a href="https://github.com/vaibhav-jadhav0512" target="_blank" rel="noreferrer" className="border border-white/20 hover:border-[#915eff] text-white px-6 py-3 rounded-xl transition">GitHub ↗</a>
      </div>
      <p className="text-secondary text-xs mt-8">Mumbai, Maharashtra, India · +91 8888541887</p>
    </motion.div>
  </div>
);

export default SectionWrapper(Contact, "contact");
