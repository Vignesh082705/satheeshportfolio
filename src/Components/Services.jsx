
import { motion } from "framer-motion";
import {
  FaDoorOpen,
  FaCouch,
  FaTools,
  FaRulerCombined,
  FaHammer,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      title: "Custom Furniture",
      description:
        "Custom-designed and manufactured furniture to suit individual requirements, spaces and interior styles.",
      icon: FaCouch,
    },
    {
      title: "Kitchen Cabinets",
      description:
        "Kitchen cabinet manufacturing and installation with accurate measurements and quality finishing.",
      icon: FaTools,
    },
    {
      title: "Wardrobe Installation",
      description:
        "Wardrobe and storage cabinet installation with practical layouts and neat finishing.",
      icon: FaCouch,
    },
    {
      title: "Door & Window Fitting",
      description:
        "Professional wooden door and window fitting with proper measurements and alignment.",
      icon: FaDoorOpen,
    },
    {
      title: "Interior Woodwork",
      description:
        "Interior woodwork, wooden fixtures and custom carpentry for residential and commercial spaces.",
      icon: FaHammer,
    },
    {
      title: "Measurement & Layout",
      description:
        "Site measurements, project layouts, material estimation and planning for carpentry work.",
      icon: FaRulerCombined,
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#24140d] text-white px-6 py-24 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-amber-400 tracking-[4px] font-semibold uppercase">
            What I Do
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            Professional <span className="text-amber-400">Services</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Quality carpentry and interior woodwork solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-[#382318] border border-amber-800/40 rounded-xl p-8 hover:-translate-y-2 hover:border-amber-400 transition-all duration-300"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-amber-500/10 mb-6 group-hover:bg-amber-500 transition-all">
                  <Icon className="text-3xl text-amber-400 group-hover:text-[#24140d]" />
                </div>

                <h3 className="text-2xl font-bold text-amber-300">
                  {service.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mt-4">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
