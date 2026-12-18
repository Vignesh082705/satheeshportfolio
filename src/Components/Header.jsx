
import { useEffect, useState } from "react";

const sections = [
  "home",
  "about",
  "experience",
  "skills",
  "services",
  "works",
  "contact",
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#24140d]/95 backdrop-blur-md text-white shadow-lg border-b border-amber-700/30">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1
          onClick={() => handleNavClick("home")}
          className="text-2xl sm:text-3xl font-bold text-amber-400 cursor-pointer tracking-wide"
        >
          R. SATHISH<span className="text-white"></span>
        </h1>

        <nav className="hidden lg:flex gap-2">
          {sections.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className={`px-4 py-2 rounded-md capitalize transition-all duration-300 ${
                activeSection === item
                  ? "bg-amber-400 text-[#24140d] font-semibold"
                  : "hover:text-amber-400"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-amber-400 text-3xl"
          aria-label="Toggle menu"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <nav className="lg:hidden flex flex-col items-center py-4 gap-3 bg-[#302016]">
          {sections.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className={`capitalize py-2 ${
                activeSection === item
                  ? "text-amber-400 font-bold"
                  : "text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
