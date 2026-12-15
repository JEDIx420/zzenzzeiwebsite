import React from 'react';
import { 
  Mail, 
  MapPin, 
  Sparkles
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'jayanand.jayakumar@gmail.com',
      link: 'mailto:jayanand.jayakumar@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Global Remote Operations',
      link: null
    },
  ];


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
                    Discuss a readiness assessment and a proposal for your business.
                  </p>
                </div>

                <div className="space-y-4">
                <p>Email Jayanand J, founder of zzenzzei. A draft will open in your mail app. Leave out client names and private records.</p>
                <a href="mailto:jayanand.jayakumar@gmail.com?subject=zzenzzei%20enquiry" rel="noreferrer" className="btn-primary">Email the founder</a>
                <p><a className="underline" href="/privacy/">Privacy and site use</a></p>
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
