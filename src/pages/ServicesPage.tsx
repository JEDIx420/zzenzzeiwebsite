import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight, Target, Brain, Zap, TrendingUp, ArrowRight } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [openService, setOpenService] = useState<number | null>(0);

  const services = [
    {
      icon: Target,
      code: 'GTME',
      title: 'GTM Engineering',
      subtitle: 'AI-Scaled Outbound Automation',
      description: 'Transform your go-to-market strategy with intelligent automation systems that scale your outbound efforts while maintaining personalization at every touchpoint.',
      details: `Our GTM Engineering service leverages cutting-edge AI automation platforms like Clay and n8n to create sophisticated outbound systems that operate 24/7. We build custom workflows that identify, qualify, and engage prospects across multiple channels, ensuring your sales team focuses on high-value conversations while AI handles the heavy lifting.

      Key components include intelligent prospect discovery using advanced data enrichment, automated sequence orchestration across email, LinkedIn, and phone channels, real-time lead scoring and qualification, and dynamic personalization at scale using AI-generated insights.`,
      tools: ['Clay.com', 'n8n.io', 'Apollo.io', 'Outreach.io', 'HubSpot', 'Salesforce'],
      benefits: [
        '10x increase in qualified leads',
        '80% reduction in manual outbound tasks',
        'Multi-channel engagement automation',
        'Real-time prospect intelligence',
        'Scalable personalization systems'
      ],
      deliverables: [
        'Custom automation workflows',
        'Lead scoring algorithms',
        'Multi-channel sequences',
        'Performance dashboards',
        'Team training & documentation'
      ]
    },
    {
      icon: Brain,
      code: 'CONT',
      title: 'Content Strategy',
      subtitle: 'AI-Powered B2B Content Generation',
      description: 'Deploy sophisticated AI content systems that create compelling, conversion-focused content tailored to your buyer personas and optimized for every stage of the customer journey.',
      details: `Our Content Strategy service harnesses the power of large language models and advanced AI tools to create comprehensive content ecosystems that drive engagement, nurture prospects, and accelerate conversions. We develop content frameworks that scale across all channels while maintaining brand voice and message consistency.

      The system includes AI-powered content generation for blogs, social media, email sequences, and sales collateral, buyer persona-specific messaging frameworks, content performance optimization using AI analytics, and automated content distribution across multiple platforms.`,
      tools: ['GPT-4', 'Claude', 'Jasper.ai', 'Copy.ai', 'Surfer SEO', 'BuzzSumo'],
      benefits: [
        '5x faster content creation',
        'Improved engagement rates',
        'Consistent brand messaging',
        'Data-driven content optimization',
        'Automated content distribution'
      ],
      deliverables: [
        'Content strategy framework',
        'AI content generation systems',
        'Editorial calendar automation',
        'Performance tracking setup',
        'Brand voice guidelines'
      ]
    },
    {
      icon: Zap,
      code: 'GEOO',
      title: 'Generative Engine Optimization',
      subtitle: 'Future-Proof Your Search Visibility',
      description: 'Position your business for the AI-driven search revolution with optimization strategies designed for generative AI engines and conversational search experiences.',
      details: `Generative Engine Optimization (GEO) is the evolution of SEO for the age of AI. As search engines integrate generative AI and users increasingly rely on AI assistants for information, traditional SEO strategies are becoming obsolete. Our GEO service ensures your content is optimized for AI-generated responses and voice search queries.

      We optimize your content structure for AI comprehension, create answer-focused content that appears in generative responses, implement schema markup for enhanced AI understanding, and develop voice search optimization strategies for smart assistants and AI chatbots.`,
      tools: ['OpenAI GPT', 'Google BERT', 'Schema.org', 'AnswerThePublic', 'SEMrush', 'Ahrefs'],
      benefits: [
        'Future-proof search strategy',
        'Increased AI-generated traffic',
        'Enhanced voice search visibility',
        'Improved featured snippet capture',
        'Better AI assistant integration'
      ],
      deliverables: [
        'GEO audit & strategy',
        'AI-optimized content frameworks',
        'Schema markup implementation',
        'Voice search optimization',
        'Performance monitoring setup'
      ]
    },
    {
      icon: TrendingUp,
      code: 'CCTR',
      title: 'Cold Call Training',
      subtitle: 'Yale-Certified AI-Enhanced Sales Coaching',
      description: 'Elevate your sales team with Yale-certified methodology enhanced by AI conversation intelligence, real-time coaching, and performance optimization systems.',
      details: `Our Cold Call Training program combines proven Yale-certified sales methodologies with cutting-edge AI conversation intelligence to create a comprehensive training system that dramatically improves cold calling success rates. The program includes personalized coaching based on real conversation data and AI-driven insights.

      Core components include AI-powered conversation analysis for real-time feedback, objection handling frameworks with AI-generated responses, performance tracking and optimization using advanced analytics, and customized training modules based on individual and team performance data.`,
      tools: ['Gong.io', 'Chorus.ai', 'Otter.ai', 'SalesLoft', 'Dialpad', 'ZoomInfo'],
      benefits: [
        '3x improvement in call conversion',
        'Real-time coaching capabilities',
        'Objection handling mastery',
        'Performance tracking systems',
        'Scalable training programs'
      ],
      deliverables: [
        'Custom training curriculum',
        'AI coaching platform setup',
        'Call analysis dashboards',
        'Performance optimization plans',
        'Ongoing coaching sessions'
      ]
    }
  ];

  const toggleService = (index: number) => {
    setOpenService(openService === index ? null : index);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Deploy Agentic AI for B2B Mastery
            </h1>
            <p className="text-xl text-secondary mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Agents for Business - Comprehensive AI-powered solutions to transform your sales pipeline and accelerate growth.
            </p>
            <Link to="/contact" className="btn-primary text-lg animate-fade-in" style={{animationDelay: '0.4s'}}>
              Schedule Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Our Agentic AI Services</h2>
            <p className="text-xl text-secondary max-w-3xl mx-auto">
              Comprehensive solutions designed to leverage Agentic AI for maximum B2B impact. 
              Each service is engineered for scalability, automation, and measurable results.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isOpen = openService === index;
              
              return (
                <div key={index} className="card border-2 border-transparent hover:border-accent/20 transition-all duration-300">
                  <button
                    onClick={() => toggleService(index)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between p-6">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-accent/10 rounded-lg">
                          <Icon size={28} className="text-accent" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-3 mb-1">
                            <h3 className="text-2xl font-bold">{service.title}</h3>
                            <span className="text-sm font-bold px-3 py-1 bg-accent text-white rounded-full">
                              {service.code}
                            </span>
                          </div>
                          <p className="text-accent font-medium">{service.subtitle}</p>
                          <p className="text-secondary mt-2">{service.description}</p>
                        </div>
                      </div>
                      <div className="flex-shrink-0 ml-4">
                        {isOpen ? (
                          <ChevronDown size={24} className="text-accent transition-transform duration-300" />
                        ) : (
                          <ChevronRight size={24} className="text-secondary transition-transform duration-300" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 animate-fade-in">
                      <div className="border-t border-primary pt-6">
                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="text-lg font-semibold mb-4">Service Details</h4>
                            <div className="prose prose-sm text-secondary">
                              {service.details.split('\n\n').map((paragraph, idx) => (
                                <p key={idx} className="mb-4">{paragraph.trim()}</p>
                              ))}
                            </div>

                            <h4 className="text-lg font-semibold mb-3 mt-6">Tools & Platforms</h4>
                            <div className="flex flex-wrap gap-2">
                              {service.tools.map((tool, idx) => (
                                <span 
                                  key={idx} 
                                  className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-lg font-semibold mb-4">Key Benefits</h4>
                            <ul className="space-y-2 mb-6">
                              {service.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start">
                                  <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                  <span className="text-secondary">{benefit}</span>
                                </li>
                              ))}
                            </ul>

                            <h4 className="text-lg font-semibold mb-4">Deliverables</h4>
                            <ul className="space-y-2 mb-6">
                              {service.deliverables.map((deliverable, idx) => (
                                <li key={idx} className="flex items-start">
                                  <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                  <span className="text-secondary">{deliverable}</span>
                                </li>
                              ))}
                            </ul>

                            <Link 
                              to="/pricing" 
                              className="btn-primary w-full justify-center"
                            >
                              Get Quote - {service.code}
                              <ArrowRight size={16} className="ml-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8">
              <h3 className="text-3xl font-bold mb-4">Ready to Deploy Agentic AI?</h3>
              <p className="text-xl text-secondary mb-6 max-w-2xl mx-auto">
                Transform your B2B operations with our comprehensive Agentic AI solutions. 
                Schedule a free consultation to discover your growth potential.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary text-lg">
                  Schedule Free Audit
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/pricing" className="btn-secondary text-lg">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};