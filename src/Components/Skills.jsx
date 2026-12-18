
import { motion } from "framer-motion";
import {
  FaHammer,
  FaRulerCombined,
  FaTools,
  FaDraftingCompass,
  FaCouch,
  FaDoorOpen,
  FaCheckCircle,
  FaClock,
  FaLayerGroup,
  FaHardHat,
  FaDrawPolygon,
} from "react-icons/fa";

function Skills() {
  const skills = [
    { name: "Finishing Carpentry", icon: FaHammer },
    { name: "Furniture Manufacturing", icon: FaCouch },
    { name: "Door & Window Installation", icon: FaDoorOpen },
    { name: "Kitchen & Wardrobe Installation", icon: FaLayerGroup },
    { name: "Interior Woodwork", icon: FaTools },
    { name: "Wood Cutting & Assembly", icon: FaHardHat },
    { name: "Measuring & Layout", icon: FaRulerCombined },
    { name: "Hand & Power Tools", icon: FaTools },
    { name: "Blueprint Reading", icon: FaDraftingCompass },
    { name: "Quality Control", icon: FaCheckCircle },
    { name: "Time Management", icon: FaClock },
  ];

  return (
    <section
      id="skills"
      className="bg-[#f6efe4] text-[#302016] px-6 py-24 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-amber-700 font-semibold tracking-[4px] uppercase">
            Professional Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            My <span className="text-amber-700">Skills</span>
          </h2>
          <p className="text-gray-600 mt-4">
            Skills developed through years of practical experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                className="flex items-center gap-4 bg-white p-5 rounded-lg shadow-sm border border-amber-100 hover:shadow-lg hover:border-amber-500 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-[#382318] flex items-center justify-center shrink-0">
                  <Icon className="text-amber-400 text-xl" />
                </div>

                <h3 className="font-semibold text-[#382318]">
                  {skill.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
