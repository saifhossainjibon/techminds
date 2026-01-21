import React from "react";
// import { Spotlight } from "@/components/ui/spotlight-new";
import { AnimatedTooltip } from "./ui/animated-tooltip";
// import { ArrowRight, Users, CheckCircle, Calendar, Star } from "lucide-react";
import { ArrowRight} from "lucide-react";
import TrustedBrands from "./TrustedBrands";
// const stats = [
//   { number: "5", label: "Years of Experience", icon: Calendar },
//   { number: "10+", label: "Creative Talents", icon: Users },
//   { number: "100+", label: "Projects Delivered", icon: CheckCircle },
//   { number: "100%", label: "Client Satisfaction", icon: Star },
// ];
const people = [
  {
    id: 1,
    name: "Quazy Akif Ahmad",
    designation: "Founder, Producer | DopeCut Media",
    image: "https://dopecutmedia.com/asset/akif.webp",
  },
  {
    id: 2,
    name: "Asif Hossain Rafi",
    designation: "Managing Director | AR Travel",
    image:
      "https://artravelagency.com/wp-content/uploads/2025/03/asif-hossain-rafi-scaled.jpg",
  },
  {
    id: 3,
    name: "Jane Smith",
    designation: "Data Scientist",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Emily Davis",
    designation: "UX Designer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
  },
];

export const Hero = () => {
  // const heroBackgroundUrl = "/Assets/bg-hero.png";
  return (
      <div
       className="pt-35 bg-blue-50">
           {/* <Spotlight />  */}
        <section className="px-2">
          <h1 className="poppins-heading text-6xl md:text-7xl lg:text-8xl font-bold  mx-auto mt-4 max-w-7xl  text-center bg-clip-text  text-gray-900 tracking-tight leading-[1.1]">
            Bringing Entrepreneurs
            <br />
            Visions to Life
            <br />
            Through Web Excellence
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-700  text-center">
            We&apos;re a digital agency specializing in web & software
            development, design, and digital marketing. <br /> We craft smart,
            modern solutions to help businesses grow online.
          </p>
          <div className="flex flex-row items-center justify-center w-full mt-5">
            <AnimatedTooltip items={people} />
            <p className=" text-base text-gray-700 font-bold pl-5 ">
              +100 people trust on us
            </p>
          </div>
        </section>
        <div className="flex flex-row items-center justify-center gap-2 md:gap-6 mt-5 pb-8">
          <button className="bg-gradient-to-r from-[#0b4d91] to-[#005aad] text-white px-4 py-3 md:px-8 md:py-4 rounded-full font-bold tracking-wider transition-all duration-300 shadow-lg shadow-[#0b4d91]/25 hover:shadow-[#0b4d91]/40 hover:scale-105 flex items-center justify-center space-x-2">
            <a href="" target="_blank" className="flex items-center">
              <span>Get Free Quote</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300 hidden md:block" />
            </a>
          </button>
          <button className="bg-white border-1 border-[#0b4d91] text-[#0b4d91] px-4 py-3 md:px-8 md:py-4 rounded-full font-bold tracking-wider transition-all duration-300 shadow-lg shadow-[#0b4d91]/25 hover:shadow-[#0b4d91]/40 hover:scale-105 flex items-center justify-center space-x-2 ">
            <a href="" target="_blank" className="flex items-center">
              <span>View Our Work</span>
            </a>
          </button>
        </div>
        <TrustedBrands></TrustedBrands>
        {/* <section className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 p-8 max-w-4xl mx-auto animate-slide-up">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group glass-card backdrop-blur-sm rounded-xl md:rounded-2xl p-4 border border-[#0b4d91]/30 hover:border-[#0b4d91]/50 transition-all duration-500 hover:scale-[1.03] text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-[#0b4d91]/20 p-3 md:p-4 rounded-lg md:rounded-xl mb-3 md:mb-4 mx-auto w-fit group-hover:bg-[#0b4d91]/30 transition-all duration-300 border border-[#0b4d91]/30">
                <stat.icon className="h-5 w-5 md:h-6 md:w-6 text-[#0b4d91]" />
              </div>

              <dd className="text-2xl md:text-3xl font-bold text-[#0b4d91] mb-1 md:mb-2">
                {stat.number}
              </dd>
              <dt className="text-xs md:text-sm tracking-wider text-gray-700">
                {stat.label}
              </dt>
            </div>
          ))}
        </section> */}
        

      </div>

  );
};
