'use client';
import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from 'react';
import { Lightbulb, FileText, Video, Edit, Image, Share2, CheckCircle } from 'lucide-react';
import { Metadata } from "next";
export const metadata :Metadata ={
  title: "OUR PROVEN SYSTEM - DOPECUT MEDIA | Video Editing Agency",
}
const steps = [
  {
    step: '01',
    title: 'IDEATION',
    desc: 'We take your ideas and analyze them to align with the market trends and audience expectations.',
    icon: Lightbulb,
    color: 'from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]'
  },
  {
    step: '02',
    title: 'SCRIPTING',
    desc: "We write compelling scripts for you with engaging hooks with our proven AI-integrated framework.",
    icon: FileText,
    color: 'from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]'
  },
  {
    step: '03',
    title: 'FILMING GUIDANCE',
    desc: 'We\'ll walk you through the filming so all you need to do is hit record. You won\'t need to hire a videographer.',
    icon: Video,
    color: 'from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]'
  },
  {
    step: '04',
    title: 'VIDEO EDITING',
    desc: 'We use our proven storytelling expertise combined with high level skills of our editors to make \'DopeCut\'s from your footage.',
    icon: Edit,
    color: 'from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]'
  },
  {
    step: '05',
    title: 'THUMBNAIL DESIGN',
    desc: 'We study top-performing designs in your niche and make scroll stopper designs for you.',
    icon: Image,
    color: 'from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]'
  },
  {
    step: '06',
    title: 'DISTRIBUTION WITH SEO',
    desc: 'We SEO optimize your content titles and descriptions and distribute them across platforms on your behalf.',
    icon: Share2,
    color: 'from-[#072f5f] via-[#0b4d91] to-[#1e6bb8]'
  },
];

export default function TimelineComponent() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
            entry.target.classList.add('opacity-100');
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id='process'
     className="relative py-16 sm:py-20 lg:py-24 bg-blue-50 overflow-hidden  ">
      {/* Background Effects */}


      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-[#0b4d91]/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-64 lg:w-80 h-48 sm:h-64 lg:h-80 bg-[#00B348]/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 sm:mb-20 lg:mb-24">
          <div className="shadow-xl inline-block bg-gradient-to-r from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] text-white  px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-bold mb-6 sm:mb-8 tracking-wider">
            OUR PROVEN SYSTEM
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black  mb-4 sm:mb-6 leading-tight tracking-tight">
            Our Strategy To Get <br />
            <span className="bg-gradient-to-r from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] bg-clip-text text-transparent">
              You Leads With Content
            </span>
          </h2>
        </div>

        {/* Timeline Container */}
        
        
        <div className="relative" ref={timelineRef}>
                  {/* <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
        )}
      />
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-blue-50 [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black)]"></div> */}
          {/* Central Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#072f5f]/20 via-[#0b4d91]/40 to-[#1e6bb8]/20 rounded-full shadow-lg shadow-[#0b4d91]/20"></div>
          
          {/* Timeline Items */}
          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            {steps.map((item, index) => (
              <div
                key={item.step}
                ref={(el) => {
                  if (el) itemsRef.current[index] = el;
                }}
                className={`relative flex flex-col lg:flex-row items-center opacity-0 transition-all duration-700 ${
                  index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Number Badge */}
                <div className="relative lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2 z-20 mb-6 lg:mb-0">
                  <div className="relative">
                    <div className="absolute inset-0 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] rounded-full blur-lg animate-pulse"></div>
                    <div className={`relative w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-2xl shadow-[#0b4d91]/20 group-hover:scale-110 transition-transform duration-500`}>
                      <span className="text-white font-black text-base sm:text-lg tracking-wider">{item.step}</span>
                    </div>
                    <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <CheckCircle className="w-5 sm:w-6 h-5 sm:h-6 text-[#0b4d91] bg-black rounded-full" />
                    </div>
                  </div>
                </div>
                

                {/* Content Card */}
                <div className={`group relative w-full max-w-lg ${
                  index % 2 === 0 ? 'lg:mr-auto lg:pr-12' : 'lg:ml-auto lg:pl-12'
                }`}>
                  <div className="relative bg-white backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-[#0b4d91]/40 hover:border-[#0b4d91]/70 transition-all duration-700 hover:transform hover:scale-105 shadow-2xl shadow-[#0b4d91]/20 hover:shadow-[#0b4d91]/40">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0b4d91]/5 to-transparent rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    <div className="relative mb-4 sm:mb-6">
                      <div className={`inline-flex p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.color} group-hover:shadow-[#0b4d91]/40 transition-all duration-500 group-hover:scale-110`}>
                        <item.icon className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                      </div>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-[#0b4d91]  mb-3 sm:mb-4 tracking-wider group-hover:text-[#0b4d91] transition-colors duration-300">
                      {item.title}
                    </h3>

                    <p className="text-gray-900 leading-relaxed text-base sm:text-lg font-medium">
                      {item.desc}
                    </p>
                    <div className={`hidden lg:block absolute top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 ${
                      index % 2 === 0 ? '-right-4 rotate-0' : '-left-4 rotate-180'
                    }`}>
                      <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-t-transparent border-b-transparent border-l-[#0b4d91]"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Completion Badge */}
          <div className="relative mt-12 sm:mt-16 lg:mt-20 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 w-20 sm:w-24 h-20 sm:h-24 bg-gradient-to-br from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] rounded-full blur-xl animate-pulse"></div>
              <div className="relative w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] rounded-full flex items-center justify-center shadow-2xl shadow-[#0b4d91]/50">
                <CheckCircle className="w-8 sm:w-10 h-8 sm:h-10 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(0, 255, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 94, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }

        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }
      `}</style>
    </section>
  );
}