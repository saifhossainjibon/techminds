"use client";
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does it take to build a website?",
      answer: "The timeline varies based on project complexity. A standard business website typically takes 2-4 weeks, while complex e-commerce or custom applications can take 6-12 weeks. We provide detailed timelines during our initial consultation and keep you updated throughout the process."
    },
    {
      question: "What's included in your website development service?",
      answer: "Our comprehensive service includes custom design, responsive development, SEO optimization, content management system setup, basic training, 30 days of post-launch support, and hosting setup assistance. We also provide ongoing maintenance packages for long-term success."
    },
    {
      question: "Do you work with businesses outside your listed industries?",
      answer: "Absolutely! While we specialize in creative industries like video editing, graphic design, travel, fashion, and e-commerce, we work with entrepreneurs across all sectors. Our adaptable approach allows us to create stunning websites for any business type."
    },
    {
      question: "Can you redesign my existing website?",
      answer: "Yes, we offer complete website redesigns and modernization services. We'll analyze your current site, identify improvement opportunities, and create a fresh, modern design that better serves your business goals while preserving your brand identity."
    },
    {
      question: "What platforms and technologies do you use?",
      answer: "We use modern, industry-standard technologies including React, Next.js, WordPress, Shopify, and custom solutions. Our choice depends on your specific needs, budget, and long-term goals. We always recommend the best technology stack for your project."
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes, we offer comprehensive maintenance packages including security updates, content updates, performance monitoring, backup services, and technical support. We believe in long-term partnerships and are here to help your website grow with your business."
    },
    {
      question: "How much does a website cost?",
      answer: "Our projects typically range from $2,500 for basic business websites to $15,000+ for complex e-commerce or custom applications. The final cost depends on features, complexity, and timeline. We provide detailed quotes after understanding your specific requirements."
    },
    {
      question: "Will my website be mobile-friendly and SEO optimized?",
      answer: "Absolutely! Every website we create is fully responsive and optimized for all devices. We also implement comprehensive SEO best practices including fast loading speeds, clean code, proper meta tags, and search engine-friendly structure to help you rank better."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq"
      className='bg-blue-50'
      // bg-gradient-to-br from-gray-50 to-blue-50
      style={{
        padding: '96px 0',
        // background: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div  style={{
        maxWidth: '1024px',
        margin: '0 auto',
        padding: '0 16px',
        position: 'relative',
        zIndex: '10'
        
      }}>
        <div className="text-center mb-16 sm:mb-20 lg:mb-24">
          <div
          style={{
            display: "inline-flex",
              alignItems: "center",
          }}
          className="shadow-xl inline-block bg-gradient-to-r from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] text-white  px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-bold mb-6 sm:mb-8 tracking-wider">
            <HelpCircle size={18} style={{ marginRight: "0.5rem" }} />
            FAQ
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black  mb-4 sm:mb-6 leading-tight tracking-tight">
            Frequently Asked {""}
            <span className="bg-gradient-to-r from-[#072f5f] via-[#0b4d91] to-[#1e6bb8] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{ position: 'relative' }}>
              <div style={{
                background: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '16px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
              }}>
                <button
                  onClick={() => toggleFAQ(index)}
                  style={{
                    width: '100%',
                    padding: '24px 32px',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f9fafb';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#111827',
                    paddingRight: '32px'
                  }}>
                    {faq.question}
                  </span>
                  <div style={{
                    flexShrink: '0',
                    transition: 'transform 0.3s ease',
                    transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}>
                    {openIndex === index ? (
                      <Minus style={{ width: '24px', height: '24px', color: '#0b4d91' }} />
                    ) : (
                      <Plus style={{ width: '24px', height: '24px', color: '#9ca3af' }} />
                    )}
                  </div>
                </button>
                
                {openIndex === index && (
                  <div style={{
                    overflow: 'hidden',
                    animation: 'slideDown 0.3s ease-out'
                  }}>
                    <div style={{ padding: '0 32px 24px 32px' }}>
                      <div style={{
                        width: '100%',
                        height: '1px',
                        background: 'linear-gradient(to right, #dbeafe, #fed7aa)',
                        marginBottom: '16px'
                      }} />
                      <p style={{
                        color: '#4b5563',
                        lineHeight: '1.6'
                      }}>
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes slideDown {
          from {
            height: 0;
            opacity: 0;
          }
          to {
            height: auto;
            opacity: 1;
          }
        }
        
        @media (max-width: 768px) {
          h2 {
            font-size: 32px !important;
          }
          
          .cta-container {
            padding: 32px 24px !important;
          }
          
          .cta-buttons {
            flex-direction: column !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FAQ;