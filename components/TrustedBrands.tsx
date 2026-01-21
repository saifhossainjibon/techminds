"use client";
import React from 'react';
import Image from 'next/image';

const TrustedBrands = () => {
  const brands = [
    { id: 1, name: 'Google', icon: '/Assets/client logo/1.png' },
    { id: 2, name: 'Microsoft', icon: '/Assets/client logo/2.png' },
    { id: 3, name: 'Apple', icon: '/Assets/client logo/3.png' },
    { id: 4, name: 'Amazon', icon: '/Assets/client logo/4.png' },
    { id: 5, name: 'Facebook', icon: '/Assets/client logo/5.png' },
    { id: 6, name: 'Netflix', icon: '/Assets/client logo/6.png' },
    { id: 7, name: 'Tesla', icon: '/Assets/client logo/7.png' },
    { id: 8, name: 'Uber', icon: '/Assets/client logo/8.png' },
    { id: 9, name: 'Airbnb', icon: '/Assets/client logo/9.png' },
  ];
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className=" ">
      <div className="container mx-auto ml-0">       
        <div className="relative w-full overflow-hidden md:flex">
          {/* <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10"></div> */}
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0b4d91]-50 to-transparent z-10"></div>
          <h2 className=" p-3 text-2xl md:text-lg text-center font-bold pr-4 text-gray-800 z-20 bg-white">
            <span className="text-[#fb923c]">★★★★★</span> <br />
          Trusted by leading <span className="text-[#0b4d91]">Brands</span>
        </h2>
        
          {/* Scrolling content - logos only without boxes */}
          <div className="flex animate-infinite-scroll">
            {duplicatedBrands.map((brand, index) => (
              <div
                key={`${brand.id}-${index}`}
                className="flex-shrink-0 mx-8 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              >
                <div className="relative w-48 h-24">
                  <Image
                    src={brand.icon}
                    alt={brand.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes infinite-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-infinite-scroll {
          display: flex;
          width: max-content;
          animation: infinite-scroll 30s linear infinite;
        }
        
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TrustedBrands;
