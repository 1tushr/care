'use client';

import { useState } from 'react';

const services = [
  {
    id: 1,
    title: 'Cockroach Control',
    description: 'Eliminate cockroaches with our advanced gel baiting and spray treatments. Safe for homes with children and pets.',
    icon: '🪳',
    features: ['Gel Baiting', 'Residual Spray', 'Crack & Crevice Treatment']
  },
  {
    id: 2,
    title: 'Termite Control',
    description: 'Protect your property from termite damage with our comprehensive pre and post-construction treatments.',
    icon: '🐜',
    features: ['Soil Treatment', 'Wood Treatment', 'Annual Maintenance']
  },
  {
    id: 3,
    title: 'Rodent Control',
    description: 'Effective rodent management using baits, traps, and exclusion techniques to keep your space rodent-free.',
    icon: '🐀',
    features: ['Bait Stations', 'Trapping', 'Exclusion Services']
  },
  {
    id: 4,
    title: 'Mosquito Control',
    description: 'Reduce mosquito populations and protect your family from mosquito-borne diseases with our fogging and larvicide treatments.',
    icon: '🦟',
    features: ['Fogging', 'Larvicide', 'Breeding Site Treatment']
  },
  {
    id: 5,
    title: 'Bed Bug Control',
    description: 'Eradicate bed bugs completely with our heat treatment and chemical solutions for a peaceful sleep.',
    icon: '🛏️',
    features: ['Heat Treatment', 'Chemical Treatment', 'Follow-up Visits']
  },
  {
    id: 6,
    title: 'General Pest Control',
    description: 'Comprehensive pest management for spiders, ants, silverfish, and other common household pests.',
    icon: '🕷️',
    features: ['Quarterly Service', 'Preventive Treatment', 'Emergency Support']
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Mumbai',
    text: 'Carex transformed our office space. The team was professional and the results were immediate. Highly recommended!',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Delhi',
    text: 'Had a severe termite problem. Carex provided excellent service with warranty. My home is now safe.',
    rating: 5
  },
  {
    id: 3,
    name: 'Amit Patel',
    location: 'Bangalore',
    text: 'Regular pest control service for our restaurant. Zero complaints from customers. Great partnership!',
    rating: 5
  }
];

const useCases = [
  {
    id: 1,
    title: 'Residential',
    description: 'Protect your family and home from harmful pests with our safe and effective treatments.',
    image: '🏠'
  },
  {
    id: 2,
    title: 'Commercial',
    description: 'Keep your business compliant and pest-free with our commercial pest management solutions.',
    image: '🏢'
  },
  {
    id: 3,
    title: 'Industrial',
    description: 'Large-scale pest control for warehouses, factories, and industrial facilities.',
    image: '🏭'
  },
  {
    id: 4,
    title: 'Healthcare',
    description: 'Specialized pest control for hospitals, clinics, and healthcare facilities.',
    image: '🏥'
  }
];

const faqs = [
  {
    question: 'Is the treatment safe for children and pets?',
    answer: 'Yes, we use eco-friendly and low-toxicity products that are safe for children and pets when applied by our trained professionals. We provide safety guidelines for each treatment.'
  },
  {
    question: 'How long does the treatment effect last?',
    answer: 'The duration varies by pest type and treatment method. Generally, our treatments provide protection for 3-6 months. We offer annual maintenance contracts for continuous protection.'
  },
  {
    question: 'Do you provide warranty on your services?',
    answer: 'Yes, we provide warranty on most of our treatments. Termite control comes with up to 5 years warranty with annual renewal. Specific warranty terms are provided after inspection.'
  },
  {
    question: 'How quickly can you respond to emergency situations?',
    answer: 'We offer same-day or next-day service for emergency pest situations. Our team is available 24/7 for urgent pest control needs.'
  }
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-1200 mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🛡️</span>
            <span className="text-2xl font-bold gradient-text">Carex</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="hover:text-sky-400 transition-colors">Services</a>
            <a href="#use-cases" className="hover:text-sky-400 transition-colors">Use Cases</a>
            <a href="#testimonials" className="hover:text-sky-400 transition-colors">Testimonials</a>
            <a href="#faq" className="hover:text-sky-400 transition-colors">FAQ</a>
          </div>
          <button className="btn-primary">
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-1200 mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 glass-card">
            <span className="text-sky-400 font-semibold">🎯 Trusted by 10,000+ Customers Across India</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Professional{' '}
            <span className="gradient-text">Pest Control</span>{' '}
            Solutions
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-3xl mx-auto">
            Protect your home and business with Carex's advanced pest management services. 
            Safe, effective, and guaranteed results for a pest-free environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Get Free Inspection
            </button>
            <button className="glass-card px-8 py-4 font-semibold hover:bg-white/10 transition-colors">
              View Our Services
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
            {[
              { number: '10K+', label: 'Happy Customers' },
              { number: '15+', label: 'Years Experience' },
              { number: '50K+', label: 'Treatments Done' },
              { number: '99%', label: 'Success Rate' }
            ].map((stat, index) => (
              <div key={index} className="glass-card p-6">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-1200 mx-auto">
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive pest control solutions tailored to your specific needs
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="glass-card p-8">
                <div className="text-5xl mb-4 float-animation">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <span className="text-sky-400">✓</span>
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="py-20 px-6">
        <div className="max-w-1200 mx-auto">
          <h2 className="section-title">
            Industries We <span className="gradient-text">Serve</span>
          </h2>
          <p className="section-subtitle">
            Specialized pest control solutions for every sector
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase) => (
              <div key={useCase.id} className="glass-card p-8 text-center">
                <div className="text-6xl mb-4">{useCase.image}</div>
                <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-slate-400">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-1200 mx-auto">
          <h2 className="section-title">
            What Our <span className="gradient-text">Customers Say</span>
          </h2>
          <p className="section-subtitle">
            Real feedback from satisfied customers across India
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="glass-card p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-slate-300 mb-6 italic">&quot;{testimonial.text}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-slate-400">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6">
        <div className="max-w-800 mx-auto">
          <h2 className="section-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle">
            Get answers to common questions about our services
          </p>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="glass-card overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between"
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <span className={`text-2xl transition-transform ${activeFaq === index ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                {activeFaq === index && (
                  <div className="px-6 pb-6 text-slate-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-1200 mx-auto">
          <div className="glass-card p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-indigo-500/10"></div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">
                Ready to Go <span className="gradient-text">Pest-Free</span>?
              </h2>
              <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                Get a free inspection and quote today. Our experts are ready to help you create a safe, pest-free environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary text-lg px-8 py-4">
                  📞 Call Now: +91 1800-XXX-XXXX
                </button>
                <button className="glass-card px-8 py-4 font-semibold hover:bg-white/10 transition-colors">
                  💬 WhatsApp Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-6">
        <div className="max-w-1200 mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">🛡️</span>
                <span className="text-2xl font-bold gradient-text">Carex</span>
              </div>
              <p className="text-slate-400">
                India's trusted pest control partner for homes and businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-sky-400 transition-colors">Cockroach Control</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Termite Control</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Rodent Control</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Mosquito Control</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-sky-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400">
                <li>📞 +91 1800-XXX-XXXX</li>
                <li>✉️ info@carexpestcontrol.com</li>
                <li>📍 Mumbai, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Carex Pest Control. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
