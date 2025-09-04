import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Sparkles, Target, Brain, Zap, TrendingUp } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const [selectedCode, setSelectedCode] = useState('');

  const services = [
    {
      icon: Target,
      code: 'GTME',
      service: 'GTM Engineering',
      details: 'AI-scaled outbound automation with Clay/n8n integration, multi-channel sequences, lead scoring, and performance optimization',
      pricing: '$15,000 setup + $5,000/month',
      guarantees: '3x lead increase in 90 days or full refund',
      addOns: 'Additional integrations: $2,500 each, Advanced analytics: $1,500/month'
    },
    {
      icon: Brain,
      code: 'CONT',
      service: 'Content Strategy',
      details: 'AI-powered content generation, buyer persona targeting, automated distribution, and performance tracking across all channels',
      pricing: '$8,000 setup + $3,500/month',
      guarantees: '50% engagement improvement in 60 days',
      addOns: 'Video content creation: $2,000/month, Social media management: $1,800/month'
    },
    {
      icon: Zap,
      code: 'GEOO',
      service: 'Generative Engine Optimization',
      details: 'Future-proof search optimization for AI engines, voice search, schema implementation, and AI assistant integration',
      pricing: '$10,000 setup + $4,000/month',
      guarantees: '40% increase in AI-generated traffic in 120 days',
      addOns: 'Advanced schema markup: $1,500, Voice search optimization: $2,000'
    },
    {
      icon: TrendingUp,
      code: 'CCTR',
      service: 'Cold Call Training',
      details: 'Yale-certified methodology with AI conversation intelligence, real-time coaching, objection handling, and performance tracking',
      pricing: '$12,000 setup + $4,500/month',
      guarantees: '2x call conversion improvement in 90 days',
      addOns: 'Individual coaching: $500/session, Advanced analytics: $1,200/month'
    }
  ];

  const packages = [
    {
      name: 'Starter Agentic',
      description: 'Perfect for growing B2B companies',
      price: '$8,500',
      period: '/month',
      setup: '$15,000 setup fee',
      features: [
        'Choice of 2 core services',
        'Basic automation setup',
        'Monthly strategy sessions',
        'Email support',
        'Basic analytics dashboard',
        '90-day guarantee'
      ],
      popular: false,
      cta: 'Get Started'
    },
    {
      name: 'Growth Agentic',
      description: 'Most popular for scaling businesses',
      price: '$16,500',
      period: '/month',
      setup: '$25,000 setup fee',
      features: [
        'All 4 core services included',
        'Advanced automation workflows',
        'Weekly strategy sessions',
        'Priority support',
        'Advanced analytics & AI insights',
        'Custom integrations',
        '120-day guarantee',
        'Dedicated account manager'
      ],
      popular: true,
      cta: 'Most Popular'
    },
    {
      name: 'Enterprise Agentic',
      description: 'Complete AI transformation',
      price: 'Custom',
      period: 'pricing',
      setup: 'Custom setup',
      features: [
        'Full Agentic AI ecosystem',
        'Custom AI model training',
        'White-label solutions',
        '24/7 dedicated support',
        'Real-time optimization',
        'Multi-team deployment',
        'Revenue guarantee',
        'Quarterly business reviews'
      ],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Quote request submitted for:', selectedCode);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Agentic Pricing
            </h1>
            <h2 className="text-2xl font-semibold mb-4 text-accent animate-fade-in" style={{animationDelay: '0.1s'}}>
              Transparent Paths to Pipeline Dominance
            </h2>
            <p className="text-xl text-secondary mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Agents for Business - Investment plans designed to deliver measurable ROI and transform your B2B operations with Agentic AI.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Choose Your Agentic Journey</h2>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              Comprehensive packages designed to scale with your business needs. All plans include our performance guarantees and dedicated support.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div 
                key={index} 
                className={`card relative ${pkg.popular ? 'border-2 border-accent shadow-hover scale-105' : ''} transition-all duration-300 hover:scale-105`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white px-4 py-2 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-secondary mb-4">{pkg.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-accent">{pkg.price}</span>
                    <span className="text-secondary">{pkg.period}</span>
                  </div>
                  <p className="text-sm text-secondary">{pkg.setup}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check size={20} className="text-accent mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/contact" 
                  className={`w-full justify-center ${pkg.popular ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Sparkles className="mr-2" size={16} />
                  {pkg.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Pricing Table */}
      <section className="section bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Individual Service Pricing</h2>
            <p className="text-xl text-secondary">
              À la carte pricing for specific Agentic AI services. All services include setup, training, and ongoing optimization.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-6xl mx-auto bg-primary rounded-2xl overflow-hidden shadow-custom">
              <thead className="bg-accent text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Service</th>
                  <th className="px-6 py-4 text-left">Details</th>
                  <th className="px-6 py-4 text-left">Pricing</th>
                  <th className="px-6 py-4 text-left">Code</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <tr key={index} className={`border-b border-primary ${index % 2 === 0 ? 'bg-primary/5' : ''}`}>
                      <td className="px-6 py-6">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-accent/10 rounded-lg">
                            <Icon size={20} className="text-accent" />
                          </div>
                          <span className="font-semibold">{service.service}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="max-w-md">
                          <p className="text-secondary text-sm mb-2">{service.details}</p>
                          <div className="mt-2">
                            <p className="text-xs font-medium text-accent mb-1">Guarantees:</p>
                            <p className="text-xs text-secondary">{service.guarantees}</p>
                          </div>
                          <div className="mt-2">
                            <p className="text-xs font-medium text-accent mb-1">Add-ons:</p>
                            <p className="text-xs text-secondary">{service.addOns}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <div className="font-semibold text-accent">{service.pricing}</div>
                      </td>
                      <td className="px-6 py-6">
                        <span className="px-3 py-1 bg-accent text-white rounded-full text-sm font-bold">
                          {service.code}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Pricing Cards */}
          <div className="lg:hidden space-y-6 mt-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="card">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Icon size={24} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{service.service}</h3>
                      <span className="px-2 py-1 bg-accent text-white rounded-full text-xs font-bold">
                        {service.code}
                      </span>
                    </div>
                  </div>
                  <p className="text-secondary text-sm mb-4">{service.details}</p>
                  <div className="text-xl font-semibold text-accent mb-4">{service.pricing}</div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-medium text-accent">Guarantee:</span>
                      <span className="text-secondary ml-1">{service.guarantees}</span>
                    </div>
                    <div>
                      <span className="font-medium text-accent">Add-ons:</span>
                      <span className="text-secondary ml-1">{service.addOns}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Quote Form */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Request Custom Quote</h2>
                <p className="text-secondary">
                  Get a personalized pricing proposal based on your specific business needs and goals.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input type="text" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Business Email *</label>
                    <input type="email" className="form-input" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="form-label">Company Name *</label>
                    <input type="text" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-input" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Services of Interest</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {services.map((service) => (
                      <label key={service.code} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          value={service.code}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedCode(prev => prev ? `${prev}, ${service.code}` : service.code);
                            } else {
                              setSelectedCode(prev => prev.replace(service.code, '').replace(/,\s*,/, ',').replace(/^,\s*|,\s*$/, ''));
                            }
                          }}
                          className="w-4 h-4 text-accent border-2 border-primary rounded focus:ring-accent"
                        />
                        <span className="text-sm font-medium">{service.code}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Current Monthly Revenue</label>
                  <select className="form-input">
                    <option value="">Select range</option>
                    <option value="0-100k">$0 - $100K</option>
                    <option value="100k-500k">$100K - $500K</option>
                    <option value="500k-1m">$500K - $1M</option>
                    <option value="1m-5m">$1M - $5M</option>
                    <option value="5m+">$5M+</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Project Goals & Requirements</label>
                  <textarea 
                    className="form-input form-textarea" 
                    placeholder="Describe your specific goals, current challenges, and what you hope to achieve with Agentic AI..."
                    rows={4}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label className="form-label">Preferred Start Timeline</label>
                  <select className="form-input">
                    <option value="">Select timeline</option>
                    <option value="immediate">Immediate (Within 1-2 weeks)</option>
                    <option value="month">Within 1 month</option>
                    <option value="quarter">Within 3 months</option>
                    <option value="flexible">Flexible timing</option>
                  </select>
                </div>

                <button type="submit" className="btn-primary w-full text-lg">
                  <Sparkles className="mr-2" size={20} />
                  Request Custom Proposal
                  <ArrowRight className="ml-2" size={20} />
                </button>
              </form>

              <div className="mt-6 p-4 bg-accent/5 rounded-lg">
                <p className="text-sm text-secondary text-center">
                  🚀 <strong>Free Consultation Included:</strong> Every quote request includes a complimentary 
                  45-minute strategy session to analyze your current setup and identify immediate opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};