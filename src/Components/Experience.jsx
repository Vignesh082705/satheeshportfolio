
import { motion } from "framer-motion";
import { FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";

function Experience() {
  const experience = [
    {
      company: "RSM Interior Works",
      location: "Karaikal, India",
      role: "Owner / Finishing Carpenter",
      period: "2018 – 2026",
      points: [
        "Managed a carpentry workshop specializing in custom furniture and interior woodwork.",
        "Designed, manufactured and installed doors, windows, wardrobes, modular kitchens, cabinets and office furniture.",
        "Measured project sites, interpreted customer requirements and prepared accurate layouts and material estimates.",
        "Performed cutting, shaping, assembling, polishing and installation work.",
        "Supervised daily workshop operations and project activities.",
        "Managed material purchasing and controlled project expenses.",
        "Ensured high-quality workmanship and customer satisfaction.",
        "Guided and supervised carpenters and helpers during projects.",
        "Maintained workplace safety and proper handling of tools and equipment.",
        "Delivered projects on time while maintaining quality and customer relationships.",
      ],
    },
    {
      company: "Airmech Oman LLC",
      location: "Oman",
      role: "Finishing Carpenter",
      period: "2016 – 2018",
      points: [
        "Inspected completed work to ensure quality and accuracy.",
        "Maintained quality standards as per customer requirements.",
        "Reduced material wastage through proper planning and usage.",
        "Assisted in site measurements and material estimation.",
        "Coordinated material preparation and installation activities.",
        "Completed projects on time while ensuring customer satisfaction.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="bg-[#24140d] text-white px-6 py-24 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-amber-400 tracking-[4px] font-semibold uppercase">
            Career Journey
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            Work <span className="text-amber-400">Experience</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Professional experience across Oman and India.
          </p>
        </div>

        <div className="relative border-l-2 border-amber-600 ml-3 sm:ml-8 space-y-14">
          {experience.map((item, index) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative pl-8 sm:pl-12"
            >
              <div className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-amber-500 border-4 border-[#24140d]" />

              <div className="bg-[#382318] border border-amber-700/40 rounded-xl p-6 sm:p-8 hover:border-amber-400 transition duration-300">

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-amber-400">
                      {item.company}
                    </h3>

                    <p className="text-white text-lg font-semibold mt-2">
                      {item.role}
                    </p>

                    <p className="text-gray-400 mt-2 flex items-center gap-2">
                      <FaMapMarkerAlt className="text-amber-400" />
                      {item.location}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 w-fit bg-amber-500 text-[#24140d] px-4 py-2 rounded-md font-bold text-sm">
                    <FaBriefcase />
                    {item.period}
                  </span>
                </div>

                <div className="border-t border-amber-700/40 my-6" />

                <ul className="space-y-3">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-gray-300 leading-relaxed"
                    >
                      <span className="text-amber-400 mt-1">◆</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
