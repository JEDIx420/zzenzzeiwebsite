import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Services',
      links: [
        { name: 'GTM Engineering', path: '/services#gtm' },
        { name: 'Content Strategy', path: '/services#content' },
        { name: 'GEO Optimization', path: '/services#geo' },
        { name: 'Cold Call Training', path: '/services#training' },
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Contact', path: '/contact' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Free Toolkit', path: '/#toolkit' },
        { name: 'Case Studies', path: '/blog' },
        { name: 'AI Insights', path: '/blog' },
        { name: 'Documentation', path: '/contact' },
      ]
    }
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/company/zzenzzei' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/zzenzzei' },
    { name: 'Email', icon: Mail, url: 'mailto:hello@zzenzzei.com' },
    { name: 'Phone', icon: Phone, url: 'tel:+1234567890' },
  ];

  return (
    <footer className="bg-card border-t border-primary mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-2xl font-bold text-primary hover:text-accent transition-colors">
              zzenzzei
            </Link>
            <p className="mt-4 text-secondary max-w-md">
              Agents for Business - Boost your sales pipeline with Agentic AI. 
              Professional AI-powered solutions for B2B growth and optimization.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-primary hover:bg-accent hover:text-white transition-all duration-300 hover:rotate-12 hover:scale-110"
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-primary mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.path} 
                      className="text-secondary hover:text-accent transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary flex flex-col md:flex-row justify-between items-center">
          <p className="text-secondary text-sm">
            © {currentYear} zzenzzei - All Rights Reserved. Powered by Agentic AI.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-secondary">
            <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="hover:text-accent transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};