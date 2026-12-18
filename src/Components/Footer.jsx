
import { FaArrowUp, FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#1b100a] text-gray-400 px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-5">

        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-bold text-amber-400">
            R. SATHISH
          </h2>
          <p className="text-sm mt-2">
            Finishing Carpenter | 18 Years of Experience
          </p>
          <p className="text-xs mt-3">
            © {new Date().getFullYear()} R. Sathish. All Rights Reserved.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://wa.me/919940702871"
            target="_blank"
            rel="noreferrer"
            className="hover:text-amber-400 transition"
          >
            <FaWhatsapp size={22} />
          </a>

          <a
            href="mailto:satheeshrajkumar7@gmail.com"
            className="hover:text-amber-400 transition"
          >
            <FaEnvelope size={22} />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="bg-amber-500 text-[#24140d] p-4 rounded-full hover:bg-amber-400 transition"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
