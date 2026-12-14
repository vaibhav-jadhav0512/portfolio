import { motion } from "framer-motion";
import { styles } from "../style";

const Hero = () => (
  <section className="relative w-full min-h-[760px] mx-auto flex items-center">
    <div className={`${styles.paddingX} w-full max-w-7xl mx-auto flex flex-row items-start gap-5 pt-24 pb-28`}>
      <div className="flex flex-col justify-center items-center mt-5">
        <div className="w-4 h-4 rounded-full bg-[#915eff]" />
        <div className="w-1 h-64 violet-gradient" />
      </div>
      <div className="max-w-4xl">
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-secondary uppercase tracking-[0.28em] text-xs sm:text-sm mb-5">
          Software Engineer III · Mumbai, India
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className={`${styles.heroHeadText} text-white`}>
          Hi, I'm <span className="text-[#915eff]">Vaibhav Jadhav</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className={`${styles.heroSubText} mt-5 text-white-100 max-w-3xl`}>
          I build resilient backend platforms, event-driven systems and AI-powered developer tools.
        </motion.p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#projects" className="bg-[#915eff] hover:bg-[#7b4de0] transition text-white font-semibold px-6 py-3 rounded-xl">Explore my work</a>
          <a href="mailto:vaibhav.jadhav0596@gmail.com" className="border border-white/25 hover:border-[#915eff] transition text-white font-semibold px-6 py-3 rounded-xl">Get in touch</a>
          <a href="https://github.com/vaibhav-jadhav0512" target="_blank" rel="noreferrer" className="border border-white/25 hover:border-[#915eff] transition text-white font-semibold px-6 py-3 rounded-xl">GitHub ↗</a>
        </div>
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl">
          {[["5.5+","Years building software"],["25+","Repositories automated"],["99.5%","Unit test coverage"]].map(([value,label]) => (
            <div key={label} className="border-l-2 border-[#915eff] pl-4">
              <p className="text-white text-2xl sm:text-3xl font-bold">{value}</p>
              <p className="text-secondary text-xs sm:text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-secondary text-xs tracking-widest uppercase">Scroll to explore ↓</div>
  </section>
);

export default Hero;
