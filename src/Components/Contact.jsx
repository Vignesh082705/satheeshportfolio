
import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage("");

    emailjs.send(
      "service_d90wzqk",
      "template_afuxmh4",
      formData,
      "aA2kpBr64MW2_su36"
    )
    .then(() => {
      setStatusMessage("Message sent successfully!");
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    })
    .catch(() => {
      setStatusMessage("Message sending failed. Please try again.");
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  return (
    <section
      id="contact"
      className="bg-[#f6efe4] text-[#302016] px-6 py-24 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-amber-700 font-semibold tracking-[4px] uppercase">
            Get In Touch
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            Let's Work <span className="text-amber-700">Together</span>
          </h2>

          <p className="text-gray-600 mt-4">
            Have a carpentry or interior woodwork project?
            Feel free to contact me.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="bg-[#382318] text-white rounded-xl p-8 sm:p-10">
            <h3 className="text-3xl font-bold text-amber-400 mb-8">
              Contact Information
            </h3>

            {[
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
            ].map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.link}
                  target={item.label === "Location" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex gap-5 items-center mb-8 group"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                    <Icon size={21} />
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm">
                      {item.label}
                    </p>
                    <p className="font-semibold group-hover:text-amber-400 transition">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}

            <a
              href="https://wa.me/919940702871"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-amber-500 text-[#24140d] rounded-md font-bold hover:bg-amber-400 transition"
            >
              <FaWhatsapp size={21} />
              Chat on WhatsApp
            </a>
          </div>

          <form
            onSubmit={sendEmail}
            className="bg-white rounded-xl shadow-md p-8 sm:p-10 grid gap-5"
          >
            <h3 className="text-2xl font-bold text-[#382318] mb-2">
              Send Me a Message
            </h3>

            <input
              name="fullName"
              placeholder="Your Name"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full p-4 bg-[#f6efe4] rounded-md outline-none focus:ring-2 focus:ring-amber-500"
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-4 bg-[#f6efe4] rounded-md outline-none focus:ring-2 focus:ring-amber-500"
            />

            <input
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full p-4 bg-[#f6efe4] rounded-md outline-none focus:ring-2 focus:ring-amber-500"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-4 bg-[#f6efe4] rounded-md outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />

            <button
              type="submit"
              disabled={isSending}
              className="bg-[#382318] text-amber-400 font-bold py-4 rounded-md hover:bg-amber-700 hover:text-white transition disabled:opacity-50"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {statusMessage && (
              <p className="text-center text-sm font-semibold">
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
