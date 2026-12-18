
import { motion } from "framer-motion";
import profileImg from "../assets/photo.jpg";
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowDown,
} from "react-icons/fa";

function Intro() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-[#24140d] text-white px-6 lg:px-20 pt-28 pb-16 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-orange-800/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-14 items-center relative z-10">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1"
        >
          <p className="text-amber-400 font-semibold tracking-[4px] uppercase mb-5">
            Professional Craftsmanship
          </p>

          <h2 className="text-3xl sm:text-4xl text-gray-200">
            Hello, I'm
          </h2>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mt-3 text-amber-400">
            R. Sathish
          </h1>

          <h3 className="text-2xl sm:text-3xl font-semibold mt-5">
            Finishing Carpenter
          </h3>

          <div className="flex items-center gap-3 mt-5">
            <span className="h-[2px] w-12 bg-amber-400" />
            <p className="text-amber-300 font-semibold tracking-wider">
              18 YEARS OF EXPERIENCE
            </p>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mt-7 max-w-xl">
            Experienced finishing carpenter specializing in
            residential and commercial carpentry, custom furniture,
            interior woodwork, kitchen cabinets and wardrobe
            installations. Committed to precision, quality and
            professional workmanship.
          </p>

          {/* Location */}
          <div className="flex items-center gap-2 text-gray-400 mt-6">
            <FaMapMarkerAlt className="text-amber-400" />
            Karaikal, Puducherry, India
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#contact"
              className="px-7 py-3 bg-amber-500 text-[#24140d] rounded-md font-bold hover:bg-amber-400 transition-all hover:-translate-y-1"
            >
              Hire Me
            </a>

            <a
              href="https://wa.me/919940702871"
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3 border border-amber-400 text-amber-400 rounded-md font-semibold hover:bg-amber-400 hover:text-[#24140d] transition-all"
            >
              <FaWhatsapp className="inline mr-2" />
              WhatsApp
            </a>

            <a
              href="mailto:satheeshrajkumar7@gmail.com"
              className="px-7 py-3 border border-amber-400 text-amber-400 rounded-md font-semibold hover:bg-amber-400 hover:text-[#24140d] transition-all"
            >
              <FaEnvelope className="inline mr-2" />
              Email Me
            </a>

            <a
              href="https://drive.google.com/file/d/178SUtsibw3XvjM3mhks0vqaJTxiYoVvs/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 border border-amber-400 text-amber-400 rounded-md font-semibold hover:bg-amber-400 hover:text-[#24140d] transition-all"
            >
              View Resume
            </a>

          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          className="order-1 lg:order-2 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="relative p-3 border border-amber-500/50 rounded-2xl">

            <div className="absolute -top-5 -right-5 w-28 h-28 border-t-4 border-r-4 border-amber-400 rounded-tr-2xl" />

            <img
              src={profileImg}
              alt="R Sathish - Finishing Carpenter"
              className="w-72 h-80 sm:w-[400px] sm:h-[480px] object-cover object-top rounded-xl shadow-2xl"
            />

            {/* Experience Badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#382318] border border-amber-500/50 px-6 py-4 rounded-lg shadow-xl">
              <p className="text-3xl font-bold text-amber-400">
                18+
              </p>
              <p className="text-sm text-gray-300">
                Years Experience
              </p>
            </div>

          </div>
        </motion.div>

      </div>

      {/* Scroll Down */}
      <a
        href="#about"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-amber-400 animate-bounce"
      >
        <FaArrowDown size={22} />
      </a>

    </section>
  );
}

export default Intro;
