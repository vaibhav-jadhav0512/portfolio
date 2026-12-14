import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => (
  <div>
    <div className="text-center mb-12">
      <p className="text-secondary uppercase tracking-widest text-sm">Tools of the trade</p>
      <h2 className="text-white text-3xl sm:text-4xl font-black mt-2">Technology stack.</h2>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {technologies.map((technology) => (
        <div key={technology.name} className="bg-tertiary border border-white/5 rounded-xl p-4 flex items-center gap-3 hover:border-[#915eff]/60 transition">
          <img src={technology.icon} alt="" className="w-9 h-9 object-contain" />
          <span className="text-white text-sm font-medium">{technology.name}</span>
        </div>
      ))}
    </div>
    <p className="text-secondary text-xs mt-5 text-center">Also worked with: Spring / Jakarta EE, Hibernate / JPA, REST & SOAP (Apache CXF), jBPM, Drools, Oracle, PostgreSQL, MySQL, Elasticsearch, Liquibase, Jenkins, Splunk, JUnit 5, Mockito, Cypress and JaCoCo.</p>
  </div>
);

export default SectionWrapper(Tech, "stack");
