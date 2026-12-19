
import { motion } from "framer-motion";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const contactDetails = [
    {
      icon: FaPhone,
      label: "Phone Number",
      value: "+91 9940702871",
      link: "tel:+919940702871",
    },
    {
      icon: FaEnvelope,
      label: "Email Address",
      value: "satheeshrajkumar7@gmail.com",
      link: "mailto:satheeshrajkumar7@gmail.com",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Location",
      value: "Karaikal, Puducherry, India",
      link: "https://www.google.com/maps/search/?api=1&query=Karaikal+Puducherry",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[#f6efe4] text-[#302016] px-6 py-24 lg:px-20"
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
          <p className="text-amber-700 font-semibold tracking-[4px] uppercase">
            Get In Touch
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            Let's Work{" "}
            <span className="text-amber-700">Together</span>
          </h2>

          <p className="text-gray-600 mt-4">
            Have a carpentry or interior woodwork project?
            Feel free to contact me.
          </p>
        </motion.div>

        {/* Contact Information */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-2xl bg-[#382318] text-white rounded-xl p-8 sm:p-10 shadow-xl"
          >
            <h3 className="text-3xl font-bold text-amber-400 mb-8">
              Contact Information
            </h3>

            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.link}
                  target={
                    item.label === "Location" ? "_blank" : undefined
                  }
                  rel="noreferrer"
                  className="flex gap-5 items-center mb-8 group"
                >
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-lg bg-amber-500/15 text-amber-400 group-hover:bg-amber-500 group-hover:text-[#382318] transition duration-300">
                    <Icon size={21} />
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      {item.label}
                    </p>

                    <p className="font-semibold group-hover:text-amber-400 transition break-all">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919940702871"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-amber-500 text-[#24140d] rounded-md font-bold hover:bg-amber-400 hover:-translate-y-1 transition duration-300"
            >
              <FaWhatsapp size={21} />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
