import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, User, Tag } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Rise of Agentic AI in B2B Sales: A Complete Guide',
      excerpt: 'Discover how Agentic AI is revolutionizing B2B sales processes with autonomous decision-making, predictive analytics, and intelligent automation systems.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'AI Strategy',
      author: 'zzenzzei Team',
      date: '2024-12-15',
      readTime: '8 min read',
      featured: true
    },
    {
      id: 2,
      title: 'GTM Engineering: Building Scalable Revenue Systems',
      excerpt: 'Learn how to engineer your go-to-market strategy with AI-powered automation, from lead generation to conversion optimization.',
      image: 'https://images.pexels.com/photos/5473298/pexels-photo-5473298.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'GTM Strategy',
      author: 'zzenzzei Team',
      date: '2024-12-12',
      readTime: '12 min read',
      featured: true
    },
    {
      id: 3,
      title: 'Generative Engine Optimization: The Future of SEO',
      excerpt: 'Prepare your content strategy for the age of AI search engines and generative responses with advanced GEO techniques.',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'SEO & Content',
      author: 'zzenzzei Team',
      date: '2024-12-10',
      readTime: '10 min read',
      featured: false
    },
    {
      id: 4,
      title: 'AI-Powered Cold Calling: Convert More Prospects',
      excerpt: 'Master the art of cold calling with AI conversation intelligence, real-time coaching, and data-driven optimization.',
      image: 'https://images.pexels.com/photos/7688339/pexels-photo-7688339.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Sales Training',
      author: 'zzenzzei Team',
      date: '2024-12-08',
      readTime: '6 min read',
      featured: false
    },
    {
      id: 5,
      title: 'Building Autonomous Sales Pipelines with Clay & n8n',
      excerpt: 'Step-by-step guide to creating intelligent automation workflows that scale your outbound efforts exponentially.',
      image: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Automation',
      author: 'zzenzzei Team',
      date: '2024-12-05',
      readTime: '15 min read',
      featured: false
    },
    {
      id: 6,
      title: 'ROI Measurement in AI-Driven B2B Marketing',
      excerpt: 'Comprehensive framework for measuring and optimizing the return on investment of your AI marketing initiatives.',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Analytics',
      author: 'zzenzzei Team',
      date: '2024-12-03',
      readTime: '9 min read',
      featured: false
    },
    {
      id: 7,
      title: 'The Psychology of AI-Enhanced Personalization',
      excerpt: 'Understanding how AI-driven personalization affects buyer behavior and decision-making processes in B2B environments.',
      image: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Psychology',
      author: 'zzenzzei Team',
      date: '2024-12-01',
      readTime: '11 min read',
      featured: false
    },
    {
      id: 8,
      title: 'Multi-Channel Orchestration with Agentic AI',
      excerpt: 'Coordinate seamless customer experiences across email, social media, phone, and web channels using intelligent agents.',
      image: 'https://images.pexels.com/photos/7688347/pexels-photo-7688347.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Orchestration',
      author: 'zzenzzei Team',
      date: '2024-11-28',
      readTime: '13 min read',
      featured: false
    }
  ];

  const categories = [
    'All Posts',
    'AI Strategy', 
    'GTM Strategy', 
    'SEO & Content', 
    'Sales Training',
    'Automation',
    'Analytics',
    'Psychology',
    'Orchestration'
  ];

  const [selectedCategory, setSelectedCategory] = React.useState('All Posts');

  const filteredPosts = selectedCategory === 'All Posts' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Agentic Insights
            </h1>
            <h2 className="text-2xl font-semibold mb-4 text-accent animate-fade-in" style={{animationDelay: '0.1s'}}>
              AI-Driven B2B Strategies & Industry Intelligence
            </h2>
            <p className="text-xl text-secondary mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Agents for Business - Deep-dive articles, case studies, and strategic insights to help you master 
              Agentic AI and transform your B2B operations.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="section-sm bg-card border-b border-primary">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-accent text-white shadow-custom'
                    : 'bg-primary border border-primary hover:border-accent text-secondary hover:text-accent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'All Posts' && (
        <section className="section">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Articles</h2>
              <p className="text-secondary">Must-read insights on Agentic AI and B2B transformation</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {featuredPosts.map((post, index) => (
                <article 
                  key={post.id} 
                  className="card group hover:scale-105 transition-all duration-300"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="relative overflow-hidden rounded-lg mb-6">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-center text-sm text-secondary mb-2">
                      <Tag size={16} className="mr-2" />
                      <span>{post.category}</span>
                      <span className="mx-2">•</span>
                      <Calendar size={16} className="mr-1" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <span className="mx-2">•</span>
                      <Clock size={16} className="mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-secondary mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mr-3">
                        <User size={16} className="text-accent" />
                      </div>
                      <span className="text-sm font-medium">{post.author}</span>
                    </div>
                    <Link 
                      to={`/blog/${post.id}`}
                      className="text-accent hover:text-accent/80 font-medium flex items-center transition-colors"
                    >
                      Read More
                      <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts Grid */}
      <section className="section">
        <div className="container mx-auto px-4">
          {selectedCategory !== 'All Posts' && (
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">{selectedCategory} Articles</h2>
              <p className="text-secondary">
                {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} in this category
              </p>
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(selectedCategory === 'All Posts' ? regularPosts : filteredPosts).map((post, index) => (
              <article 
                key={post.id} 
                className="card group hover:scale-105 transition-all duration-300"
                style={{animationDelay: `${index * 0.05}s`}}
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-accent/90 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex items-center text-xs text-secondary mb-2">
                    <Calendar size={12} className="mr-1" />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                    <span className="mx-2">•</span>
                    <Clock size={12} className="mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-secondary text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center mr-2">
                      <User size={12} className="text-accent" />
                    </div>
                    <span className="text-xs font-medium">{post.author}</span>
                  </div>
                  <Link 
                    to={`/blog/${post.id}`}
                    className="text-accent hover:text-accent/80 text-sm font-medium flex items-center transition-colors"
                  >
                    Read
                    <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-secondary text-lg">No articles found in this category yet.</p>
              <p className="text-secondary text-sm mt-2">Check back soon for new content!</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Ahead of the AI Revolution</h2>
            <p className="text-secondary mb-8">
              Get exclusive insights, case studies, and strategic frameworks delivered to your inbox. 
              Join 10,000+ B2B leaders who rely on our AI intelligence.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your business email"
                className="form-input flex-1"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
                <ArrowRight className="ml-2" size={16} />
              </button>
            </form>
            
            <p className="text-xs text-secondary mt-4">
              🔒 No spam. Unsubscribe anytime. Powered by Agentic AI insights.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};