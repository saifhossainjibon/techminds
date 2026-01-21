"use client";
import { Code, Cpu, Palette, Wrench, Sparkles,CheckCircle } from "lucide-react";
const Services = () => {
  const services = [
    {
      id: 1,
      name: "Website Development",
      description:
        "We build fast, secure, and responsive websites tailored to your business needs, ensuring a strong online presence and seamless user experience.",
      services: [
        "Responsive Websites",
        "E-commerce Solutions",
        "Personal Portfolio",
        "Agency Porfolio",
        "Company Website",
        "Website Maintenance",
      ],
      color: "from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]",
      icon: Code,
    },
    {
      id: 2,
      name: "Software Development",
      description:
        "Custom software solutions designed to streamline operations, enhance productivity, and scale with your business growth.",
      services: [
        "Custom Software",
        "Enterprise Solutions",
        "SaaS Development",
        "API Integration",
        "Maintenance & Support",
      ],
      color: "from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]",
      icon: Cpu,
    },
    {
      id: 3,
      name: "Website Design",
      description:
        "Creative and user-focused designs that bring your brand to life with modern layouts, UI/UX best practices, and engaging visuals.",
      services: [
        "UI/UX Design",
        "Brand Identity",
        "Prototyping",
        "Graphic Design",
        "Mobile-First Design",
      ],
      color: "from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]",
      icon: Palette,
    },
    {
      id: 4,
      name: "Custom Solutions",
      description:
        "Tailor-made digital solutions built to solve unique business challenges and help you achieve measurable results.",
      services: [
        "Business Automation",
        "Custom Integrations",
        "Workflow Optimization",
        "Scalable Platforms",
        "Consulting",
      ],
      color: "from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]",
      icon: Wrench,
    },
  ];

  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}

        {/* Companies Section */}
        <div className="text-center mb-16">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.75rem 1.5rem",
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 250, 252, 0.9))",
              border: "1px solid rgba(11, 77, 145, 0.2)",
              borderRadius: "50px",
              color: "#0b4d91",
              fontWeight: "600",
              fontSize: "0.875rem",
              marginBottom: "2rem",
              backdropFilter: "blur(10px)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            }}
          >
            <Sparkles size={18} style={{ marginRight: "0.5rem" }} />
            Our Specialized Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            TRS Group comprises multiple specialized companies, each delivering
            excellence in their respective domains to serve our diverse
            clientele with comprehensive business solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#0b4d91] transition-colors">
                    {service.name}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-1">
                  <CheckCircle size={20} color="#0b4d91" />
                    Key Services:
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.services.map((serv, serviceIndex) => (
                      <span
                        key={serviceIndex}
                        className=" px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-[#0b4d91] transition-colors cursor-default"
                      >
                        {serv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

// Company statistics data
// const stats = [
//   { number: "5", label: "Years of Experience", icon: Calendar },
//   { number: "10+", label: "Creative Talents", icon: Users },
//   { number: "100+", label: "Projects Delivered", icon: CheckCircle },
//   { number: "100%", label: "Client Satisfaction", icon: Star },
// ];

{
  /* <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{stat.number}</h3>
              <p className="text-gray-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div> */
}
