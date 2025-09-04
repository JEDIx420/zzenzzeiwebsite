import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  MessageCircle, 
  ArrowRight, 
  Clock,
  CheckCircle,
  Sparkles
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
    timeline: '',
    budget: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    'GTM Engineering (GTME)',
    'Content Strategy (CONT)',
    'Generative Engine Optimization (GEOO)',
    'Cold Call Training (CCTR)',
    'Custom AI Solution',
    'Full Agentic Transformation'
  ];

  const timelines = [
    'Immediate (1-2 weeks)',
    'Within 1 month',
    'Within 3 months',
    'Flexible timing'
  ];

  const budgets = [
    '$5,000 - $15,000',
    '$15,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'hello@zzenzzei.com',
      link: 'mailto:hello@zzenzzei.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Global Remote Operations',
      link: null
    },
    {
      icon: Clock,
      title: 'Response Time',
      content: 'Within 24 hours',
      link: null
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="animate-fade-in">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle size={48} className="text-green-500" />
              </div>
              <h1 className="text-4xl font-bold mb-6">Thank You!</h1>
              <p className="text-xl text-secondary mb-8">
                Your request has been submitted successfully. Our Agentic AI team will review your information 
                and get back to you within 24 hours with a customized strategy proposal.
              </p>
              <div className="bg-accent/10 rounded-lg p-6 mb-8">
                <h3 className="font-semibold mb-2">What happens next?</h3>
                <ul className="text-left text-secondary space-y-2">
                  <li>• Initial AI audit of your current systems (24 hours)</li>
                  <li>• Customized strategy proposal delivery (48 hours)</li>
                  <li>• Free consultation call scheduling</li>
                  <li>• Implementation timeline discussion</li>
                </ul>
              </div>
              <button 
                onClick={() => window.location.href = '/'}
                className="btn-primary"
              >
                Return to Homepage
                <ArrowRight className="ml-2" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Activate Your Agentic Transformation
            </h1>
            <h2 className="text-2xl font-semibold mb-4 text-accent animate-fade-in" style={{animationDelay: '0.1s'}}>
              Reach Out & Start Your AI Journey
            </h2>
            <p className="text-xl text-secondary mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Agents for Business - Ready to deploy Agentic AI solutions? Let's discuss your specific needs 
              and create a customized strategy for exponential B2B growth.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-4">Get Your Free Agentic Audit</h2>
                  <p className="text-secondary">
                    Complete this form to receive a comprehensive AI readiness assessment and 
                    customized strategy proposal for your business.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Business Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Company Name *</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="form-label">Service Interest</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Timeline</label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="">Select timeline</option>
                        {timelines.map((timeline) => (
                          <option key={timeline} value={timeline}>
                            {timeline}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Investment Range</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select budget range</option>
                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Details & Goals *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      rows={5}
                      placeholder="Tell us about your current challenges, goals, and what you hope to achieve with Agentic AI..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full text-lg relative overflow-hidden"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2" size={20} />
                        Get Free Agentic Audit
                        <ArrowRight className="ml-2" size={20} />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 p-4 bg-accent/5 rounded-lg">
                  <p className="text-sm text-secondary text-center">
                    🚀 <strong>Guaranteed Response:</strong> Every inquiry receives a detailed response within 24 hours, 
                    including a preliminary AI audit and strategic recommendations.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Contact Details */}
              <div className="card">
                <h3 className="text-xl font-bold mb-6">Get In Touch</h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <Icon size={20} className="text-accent" />
                        </div>
                        <div>
                          <h4 className="font-medium">{info.title}</h4>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="text-secondary hover:text-accent transition-colors"
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-secondary">{info.content}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Instant Chat */}
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Need Instant Answers?</h3>
                <p className="text-secondary mb-4">
                  Chat with our AI assistant for immediate responses about services, pricing, and implementation.
                </p>
                <button className="btn-secondary w-full justify-center">
                  <MessageCircle className="mr-2" size={16} />
                  Start AI Chat
                </button>
              </div>

              {/* Calendar Booking */}
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Schedule Direct Call</h3>
                <p className="text-secondary mb-4">
                  Book a 30-minute strategy session to discuss your AI transformation goals directly.
                </p>
                <a
                  href="https://calendly.com/zzenzzei"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  <Calendar className="mr-2" size={16} />
                  Book Strategy Call
                </a>
              </div>

              {/* FAQ */}
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Quick Questions?</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium">How quickly can we start?</p>
                    <p className="text-secondary">Most projects begin within 1-2 weeks of agreement.</p>
                  </div>
                  <div>
                    <p className="font-medium">Do you offer guarantees?</p>
                    <p className="text-secondary">Yes, all services include performance guarantees.</p>
                  </div>
                  <div>
                    <p className="font-medium">What's included in the audit?</p>
                    <p className="text-secondary">Complete AI readiness assessment and custom strategy.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};