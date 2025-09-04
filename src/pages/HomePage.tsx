import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Target, 
  Brain, 
  Zap, 
  TrendingUp,
  Users,
  MessageSquare,
  BarChart3,
  Star,
  CheckCircle,
  Sparkles,
  ClipboardList,
  Mail,
  Phone,
  Repeat,
  CalendarDays,
  Rocket,
  Search
} from 'lucide-react';
import { ParticleBackground } from '../components/ParticleBackground';

export const HomePage: React.FC = () => {
  const services = [
    {
      icon: Target,
      title: 'Outbound Campaign Engineering',
      description: 'Strategic outbound campaigns designed for predictable pipeline growth.',
      benefits: ['Automated prospect discovery', 'Multi-channel engagement', 'Real-time optimization', 'Scalable outreach systems']
    },
    {
      icon: Brain,
      title: 'Content Strategy',
      description: 'Content creation optimized for B2B buyer journeys and conversion.',
      benefits: ['Content generation', 'Buyer persona targeting', 'Performance analytics', 'Multi-format optimization']
    },
    {
      icon: Zap,
      title: 'Search & Engine Optimization',
      description: 'Optimize for search engines and generative responses to capture future traffic.',
      benefits: ['Search optimization', 'Featured snippet targeting', 'Voice search readiness', 'Future-proof visibility']
    },
    {
      icon: TrendingUp,
      title: 'Sales Training & Enablement',
      description: 'Methodology enhanced with conversation intelligence and coaching.',
      benefits: ['Conversation intelligence', 'Real-time coaching', 'Performance tracking', 'Objection handling']
    }
  ];

  const processSteps = [
    {
      title: 'Ideal Customer Profile Deep-Dive',
      description: 'We analyze your business and market to identify the most profitable customer segments for targeted outreach.',
      icon: <Search size={40} className="text-accent mb-2" />
    },
    {
      title: 'List Building & Data Sourcing',
      description: 'We build and source high-quality prospect lists using advanced data tools and manual research.',
      icon: <ClipboardList size={40} className="text-accent mb-2" />
    },
    {
      title: 'Message Crafting & Personalization',
      description: 'We create compelling, personalized messaging that resonates with your target audience.',
      icon: <Mail size={40} className="text-accent mb-2" />
    },
    {
      title: 'Multi-Channel Outreach',
      description: 'We launch outreach campaigns across email, LinkedIn, and phone for maximum engagement.',
      icon: <Phone size={40} className="text-accent mb-2" />
    },
    {
      title: 'Follow-Up & Nurturing',
      description: 'We manage timely follow-ups and nurture leads to keep your pipeline active and moving.',
      icon: <Repeat size={40} className="text-accent mb-2" />
    },
    {
      title: 'Lead Qualification & Appointment Setting',
      description: 'We qualify leads and book meetings directly on your calendar, saving you time.',
      icon: <CalendarDays size={40} className="text-accent mb-2" />
    },
    {
      title: 'Reporting & Optimization',
      description: 'We provide transparent reporting and continuously optimize campaigns for better results.',
      icon: <BarChart3 size={40} className="text-accent mb-2" />
    },
    {
      title: 'Scale & Expand',
      description: 'We help you scale successful campaigns and expand into new markets as your business grows.',
      icon: <Rocket size={40} className="text-accent mb-2" />
    }
  ];

  const testimonials = [
    {
      quote: "zzenzzei's Agentic AI transformed our pipeline. 300% increase in qualified leads within 90 days.",
      author: "Sarah Chen",
      company: "TechFlow Solutions",
      rating: 5
    },
    {
      quote: "The automation systems they built saved us 40 hours per week while improving our conversion rates.",
      author: "Michael Rodriguez",
      company: "Growth Dynamics",
      rating: 5
    },
    {
      quote: "Their GEO optimization positioned us perfectly for the AI-driven search revolution.",
      author: "Emily Watson",
      company: "Digital Innovations",
      rating: 5
    },
    {
      quote: "Yale-certified expertise combined with cutting-edge AI. Results speak for themselves.",
      author: "David Park",
      company: "Scale Ventures",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient">
        <ParticleBackground />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto animate-fade-in-up">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
              Agents for Business
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-accent animate-fade-in" style={{animationDelay: '0.2s'}}>
              Boost your sales pipeline with Agentic AI
            </h2>
            <p className="text-xl text-secondary mb-8 max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.4s'}}>
              zzenzzei is a results-driven lead generation agency powered by a team of experienced strategists, marketers, and technologists. We leverage advanced AI and proven outbound systems to help businesses scale their pipeline, optimize content, and drive predictable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{animationDelay: '0.6s'}}>
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                <Sparkles className="mr-2" size={20} />
                Schedule a Free Agentic Audit
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link to="/services" className="btn-secondary text-lg px-8 py-4">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="section bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 relative inline-block">
              Our Agentic AI Services
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-accent transition-all duration-1000 group-hover:w-full"></span>
            </h2>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              Comprehensive AI-powered solutions designed to accelerate your B2B growth and optimize every aspect of your sales pipeline.
            </p>
          </div>

          <div className="grid-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="card card-gradient group" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-accent/10 rounded-lg mr-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-secondary mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle size={16} className="text-accent mr-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/services" 
                    className="btn-secondary w-full justify-center"
                  >
                    Explore More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8-Step Process */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our Proven 8-Step Lead Generation Process
            </h2>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              A clear, systematic approach to building and scaling your B2B sales pipeline.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center justify-between card bg-card shadow-lg rounded-2xl p-8 h-full min-h-[340px]">
                <div className="flex flex-col items-center mb-4">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-center mb-2 leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-secondary text-center">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">What Our Clients Say</h2>
            <p className="text-xl text-secondary">Real results from real businesses using our Agentic AI solutions.</p>
          </div>

          <div className="grid-2">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card animate-fade-in-up" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg italic mb-4 text-secondary">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <Users size={24} className="text-accent" />
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-secondary text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Resource Signup */}
      <section id="toolkit" className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">Claim Your Free Agentic GTM Toolkit</h2>
            <p className="text-xl text-secondary mb-8 max-w-2xl mx-auto">
              Get exclusive access to our comprehensive AI-powered GTM resources, templates, and strategic frameworks 
              used by successful B2B companies to scale their pipelines.
            </p>
            
            <form className="max-w-md mx-auto space-y-4">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Business Email"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Company Name"
                  className="form-input"
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full text-lg">
                <Sparkles className="mr-2" size={20} />
                Get Free Toolkit
              </button>
            </form>
            
            <p className="text-sm text-secondary mt-4">
              🔒 No spam. Unsubscribe anytime. Powered by Agentic AI.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

// NOTE: The OpenAI API key has been removed for security. Please use an environment variable or backend proxy for API access.