
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaAward,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa";

function About() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative bg-[#f6efe4] text-[#302016] px-6 py-24 lg:px-20"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-amber-700 font-bold tracking-[3px] uppercase">
            About Me
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-4 leading-tight">
            Crafting Quality.
            <span className="text-amber-700 block">
              Building Better Spaces.
            </span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mt-7">
            I am an experienced and skilled Finishing Carpenter
            with 18 years of experience in residential and
            commercial carpentry work. I specialize in furniture
            manufacturing, interior finishing, cabinet installation,
            door and window fitting, and custom woodwork.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mt-4">
            My approach focuses on understanding customer
            requirements, accurate measurements, quality materials
            and detailed finishing to deliver reliable results.
          </p>

          <button
            onClick={() => setIsOpen(true)}
            className="mt-8 px-7 py-3 bg-[#382318] text-amber-400 font-semibold rounded-md hover:bg-amber-700 hover:text-white transition"
          >
            Read More
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-5"
        >
          {[
            ["18+", "Years Experience"],
            ["2", "Work Locations"],
            ["100%", "Quality Focus"],
            ["11+", "Core Skills"],
          ].map(([number, label]) => (
            <div
              key={label}
              className="bg-white p-7 rounded-xl shadow-md border-b-4 border-amber-600 text-center"
            >
              <h3 className="text-4xl font-bold text-amber-700">
                {number}
              </h3>
              <p className="text-gray-600 mt-2 font-medium">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto bg-[#f6efe4] p-8 rounded-xl"
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute right-5 top-5 text-amber-800"
                aria-label="Close"
              >
                <FaTimes size={24} />
              </button>

              <h2 className="text-3xl font-bold text-amber-800 mb-6">
                More About Me
              </h2>

              {[
                "Experienced in residential and commercial carpentry, furniture manufacturing and interior finishing.",
                "Skilled in cutting, shaping, assembling, polishing and installing wooden furniture and fixtures.",
                "Able to interpret customer requirements, prepare accurate layouts and estimate materials.",
                "Experienced in supervising workshop activities and coordinating carpenters and helpers.",
                "Committed to workplace safety, quality standards, timely delivery and customer satisfaction.",
              ].map((item, index) => (
                <p key={index} className="flex gap-3 mb-5 text-gray-700 leading-relaxed">
                  <FaCheckCircle className="text-amber-700 mt-1 shrink-0" />
                  {item}
                </p>
              ))}

              <div className="flex gap-3 items-center mt-6 text-amber-800">
                <FaAward size={28} />
                <span className="font-bold">18 Years of Professional Experience</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default About;
