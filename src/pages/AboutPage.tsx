import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Award, 
  Brain, 
  Target, 
  TrendingUp, 
  Users,
  Linkedin,
  Mail,
  Calendar
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const skills = [
    'Agentic AI Systems',
    'GTM Strategy',
    'Sales Automation',
    'Content Generation',
    'Machine Learning',
    'B2B Growth',
    'Revenue Optimization',
    'AI Integration',
    'Data Analytics',
    'Process Automation'
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Yale Certification',
      description: 'Certified in Advanced GTM Strategies and Revenue Operations from Yale School of Management',
      year: '2023'
    },
    {
      icon: Brain,
      title: 'AI Pioneer',
      description: 'Early adopter of Agentic AI systems with 5+ years of experience in AI-powered business automation',
      year: '2019'
    },
    {
      icon: Target,
      title: '500+ Projects',
      description: 'Successfully deployed AI solutions across diverse B2B industries with measurable ROI',
      year: '2024'
    },
    {
      icon: TrendingUp,
      title: '$50M+ Revenue',
      description: 'Generated over $50 million in additional revenue for clients through AI optimization',
      year: '2024'
    }
  ];

  const timeline = [
    {
      year: '2018',
      title: 'Founded First AI Consultancy',
      description: 'Started helping B2B companies leverage early AI tools for competitive advantage'
    },
    {
      year: '2019',
      title: 'Pioneered Agentic Systems',
      description: 'Developed first autonomous sales pipeline systems using AI agents'
    },
    {
      year: '2021',
      title: 'Scaled to Enterprise',
      description: 'Expanded services to Fortune 500 companies, focusing on large-scale AI implementations'
    },
    {
      year: '2023',
      title: 'Yale Certification',
      description: 'Completed advanced GTM certification to combine academic rigor with practical AI expertise'
    },
    {
      year: '2024',
      title: 'Launched zzenzzei',
      description: 'Created comprehensive Agentic AI platform for B2B transformation'
    }
  ];

  const values = [
    {
      title: 'AI-First Approach',
      description: 'Every solution is built with Agentic AI at its core, ensuring maximum automation and scalability.'
    },
    {
      title: 'Measurable Results',
      description: 'All implementations include performance guarantees and transparent ROI tracking.'
    },
    {
      title: 'Continuous Innovation',
      description: 'Stay ahead of the curve with cutting-edge AI technologies and methodologies.'
    },
    {
      title: 'Client Partnership',
      description: 'Long-term partnerships focused on sustainable growth and competitive advantage.'
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in-up">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  The Agentic Force Behind zzenzzei
                </h1>
                <p className="text-xl text-secondary mb-8 leading-relaxed">
                  Agents for Business - Led by a Yale-certified GTM expert with deep expertise in Agentic AI systems, 
                  machine learning, and B2B revenue optimization. Transforming businesses through intelligent automation 
                  and data-driven strategies.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact" className="btn-primary text-lg">
                    <Calendar className="mr-2" size={20} />
                    Schedule Consultation
                  </Link>
                  <a 
                    href="https://linkedin.com/in/zzenzzei" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-secondary text-lg"
                  >
                    <Linkedin className="mr-2" size={20} />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>

              <div className="relative animate-fade-in" style={{animationDelay: '0.2s'}}>
                <div className="relative">
                  <div className="w-80 h-80 mx-auto bg-gradient-to-br from-accent/20 to-accent/5 rounded-full flex items-center justify-center border-4 border-accent/20 shadow-hover">
                    <div className="w-72 h-72 bg-card rounded-full flex items-center justify-center shadow-custom">
                      <div className="text-center">
                        <div className="w-32 h-32 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Brain size={64} className="text-accent" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">AI Expert</h3>
                        <p className="text-secondary">Yale Certified</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating skill badges */}
                  <div className="absolute top-4 -left-4 animate-float">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      GTM Strategy
                    </span>
                  </div>
                  <div className="absolute top-16 -right-8 animate-float" style={{animationDelay: '1s'}}>
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      Agentic AI
                    </span>
                  </div>
                  <div className="absolute bottom-16 -left-8 animate-float" style={{animationDelay: '2s'}}>
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      Revenue Ops
                    </span>
                  </div>
                  <div className="absolute bottom-4 -right-4 animate-float" style={{animationDelay: '0.5s'}}>
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      B2B Growth
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Core Expertise</h2>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              Comprehensive skill set spanning AI technology, business strategy, and revenue optimization.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-card border border-accent/20 rounded-full text-sm font-medium hover:bg-accent hover:text-white transition-all duration-300 cursor-default"
                  style={{
                    fontSize: `${Math.random() * 0.5 + 1}rem`,
                    animationDelay: `${index * 0.1}s`
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Key Achievements</h2>
            <p className="text-xl text-secondary">
              Proven track record of delivering exceptional results through AI innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div 
                  key={index} 
                  className="text-center card hover:scale-105 transition-all duration-300"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="p-4 bg-accent/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-accent" />
                  </div>
                  <div className="text-sm font-bold text-accent mb-2">{achievement.year}</div>
                  <h3 className="text-xl font-bold mb-3">{achievement.title}</h3>
                  <p className="text-secondary text-sm">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Professional Journey</h2>
            <p className="text-xl text-secondary">
              Evolution from early AI adoption to industry leadership in Agentic systems.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-accent/20"></div>
              
              {timeline.map((item, index) => (
                <div 
                  key={index} 
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-primary z-10"></div>
                  
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 max-w-lg ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}>
                    <div className="card">
                      <div className="flex items-center mb-3">
                        <span className="text-2xl font-bold text-accent mr-3">{item.year}</span>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                      </div>
                      <p className="text-secondary">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Core Values</h2>
            <p className="text-xl text-secondary">
              Principles that guide every Agentic AI implementation and client partnership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="card hover:scale-105 transition-all duration-300"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <h3 className="text-xl font-bold mb-3 text-accent">{value.title}</h3>
                <p className="text-secondary">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 lg:p-12">
              <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
              <p className="text-xl text-secondary mb-8 max-w-2xl mx-auto">
                Let's discuss how Agentic AI can revolutionize your B2B operations and accelerate your growth trajectory.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary text-lg">
                  <Calendar className="mr-2" size={20} />
                  Schedule Strategy Session
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <a 
                  href="mailto:hello@zzenzzei.com" 
                  className="btn-secondary text-lg"
                >
                  <Mail className="mr-2" size={20} />
                  Send Direct Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};