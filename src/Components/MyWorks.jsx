
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaExpand,
  FaArrowRight,
} from "react-icons/fa";

import work2 from "../assets/works/work2.png";
import work1 from "../assets/works/work1.png";
import work3 from "../assets/works/work3.png";
import work4 from "../assets/works/work4.png";
import work5 from "../assets/works/work5.png";
import work6 from "../assets/works/work6.png";
import work7 from "../assets/works/work7.png";
import work8 from "../assets/works/work8.png";
import work9 from "../assets/works/work9.png";
import work10 from "../assets/works/work10.png";
import work11 from "../assets/works/work11.png";
import work12 from "../assets/works/work12.png";
import work13 from "../assets/works/work13.png";
import work14 from "../assets/works/work14.png";
import work15 from "../assets/works/work15.png";
import work16 from "../assets/works/work16.png";
import work17 from "../assets/works/work17.png";
import work18 from "../assets/works/work18.png";

const projects = [
  { image: work1, title: "Modern TV Unit", category: "TV Unit Work" },
  { image: work2, title: "Pink Modular Kitchen", category: "Kitchen Work" },
  { image: work3, title: "Classic TV Unit", category: "TV Unit Work" },
  { image: work4, title: "White Storage Cabinet", category: "Cabinet Work" },
  { image: work5, title: "Luxury Bedroom Wardrobe", category: "Wardrobe Work" },
  { image: work6, title: "Premium TV Wall Unit", category: "TV Unit Work" },
  { image: work7, title: "Modern Wash Basin Vanity", category: "Vanity Work" },
  { image: work8, title: "Decorative Wooden Wardrobe", category: "Wooden Work" },
  { image: work9, title: "Modern Grey Wardrobe", category: "Wardrobe Work" },
  { image: work10, title: "Blue Modular Kitchen", category: "Kitchen Work" },
  { image: work11, title: "Designer Dressing Unit", category: "Dressing Unit" },
  { image: work12, title: "Wooden Slat TV Unit", category: "TV Unit Work" },
  { image: work13, title: "L-Shaped Modular Kitchen", category: "Kitchen Work" },
  { image: work14, title: "Contemporary Modular Kitchen", category: "Kitchen Work" },
  { image: work15, title: "Luxury Wooden TV Unit", category: "TV Unit Work" },
  { image: work16, title: "Modern Office Storage Unit", category: "Office Work" },
  { image: work17, title: "Office Cabinet", category: "Office Work" },
  { image: work18, title: "Office Interior", category: "Office Work" },
];

function MyWorks() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="works"
      className="bg-[#24140d] text-white py-24 px-6 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-amber-400 uppercase tracking-[5px] font-semibold text-sm mb-4">
            Portfolio Gallery
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold">
            My <span className="text-amber-400">Works</span>
          </h2>

          <div className="w-20 h-1 bg-amber-400 mx-auto mt-5 rounded-full" />

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            A collection of my carpentry and interior woodwork projects,
            showcasing quality craftsmanship, attention to detail
            and professional finishing.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              onClick={() => setSelectedImage(project)}
              className="group relative overflow-hidden rounded-xl border border-amber-500/20 cursor-pointer bg-[#382318]"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-90" />

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-amber-500 text-[#24140d] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <FaExpand />
                </div>

                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <p className="text-amber-400 text-xs uppercase tracking-[2px] mb-2">
                    {project.category}
                  </p>

                  <h3 className="text-xl font-bold">
                    {project.title}
                  </h3>

                  <div className="w-0 group-hover:w-16 h-[2px] bg-amber-400 mt-3 transition-all duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-14">
          <p className="text-gray-400">
            Every project reflects dedication, precision and quality.
          </p>
        </div>

      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-5"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white text-3xl hover:text-amber-400 transition"
              aria-label="Close image preview"
            >
              <FaTimes />
            </button>

            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full max-h-[75vh] object-contain rounded-lg"
              />

              <div className="text-center mt-5">
                <p className="text-amber-400 text-sm uppercase tracking-widest">
                  {selectedImage.category}
                </p>
                <h3 className="text-2xl font-bold mt-2">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default MyWorks;
