import React, { useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import { 
  Code, 
  Palette, 
  Database, 
  Server, 
  Layout, 
  Terminal,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Briefcase,
  Calendar,
  MapPin,
  Send,
  Sparkles
} from 'lucide-react';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    // Smooth scroll
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend only - show success message
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="portfolio-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">AS</div>
          <nav className="nav">
            <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
            <button onClick={() => scrollToSection('skills')} className="nav-link">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="nav-link">Projects</button>
            <button onClick={() => scrollToSection('experience')} className="nav-link">Experience</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <Sparkles className="sparkle-icon" />
              <span>Available for Work</span>
            </div>
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Aldi Setyawan</span>
            </h1>
            <p className="hero-subtitle">Full Stack Developer & Designer</p>
            <p className="hero-description">
              Crafting beautiful, functional, and user-centric digital experiences. 
              Specialized in building modern web applications with cutting-edge technologies.
            </p>
            <div className="hero-buttons">
              <button onClick={() => scrollToSection('projects')} className="btn-primary">
                View Projects
                <ExternalLink className="btn-icon" />
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                Contact Me
                <Mail className="btn-icon" />
              </button>
            </div>
            <div className="hero-socials">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin />
              </a>
              <a href="mailto:aldi@example.com" className="social-link">
                <Mail />
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="spline-container">
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="section-container">
          <h2 className="section-title">
            <span className="section-number">01.</span> About Me
          </h2>
          <div className="about-content">
            <div className="about-card">
              <p className="about-text">
                I'm a passionate Full Stack Developer and Designer with a keen eye for creating 
                seamless digital experiences. With expertise spanning from frontend to backend 
                development, I bring ideas to life through clean code and elegant design.
              </p>
              <p className="about-text">
                My journey in tech began with a curiosity for how things work, and has evolved 
                into a career focused on building scalable, performant applications that solve 
                real-world problems. I thrive in collaborative environments and love learning 
                new technologies.
              </p>
              <p className="about-text">
                When I'm not coding, you'll find me exploring new design trends, contributing 
                to open-source projects, or experimenting with emerging technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <div className="section-container">
          <h2 className="section-title">
            <span className="section-number">02.</span> Skills & Technologies
          </h2>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">
                <Code />
              </div>
              <h3 className="skill-title">Frontend Development</h3>
              <p className="skill-description">React, Next.js, TypeScript, Tailwind CSS</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <Server />
              </div>
              <h3 className="skill-title">Backend Development</h3>
              <p className="skill-description">Node.js, Express, FastAPI, GraphQL</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <Database />
              </div>
              <h3 className="skill-title">Database</h3>
              <p className="skill-description">MongoDB, PostgreSQL, Redis, MySQL</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <Palette />
              </div>
              <h3 className="skill-title">UI/UX Design</h3>
              <p className="skill-description">Figma, Adobe XD, Responsive Design</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <Layout />
              </div>
              <h3 className="skill-title">Frameworks</h3>
              <p className="skill-description">React, Vue.js, Angular, Svelte</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">
                <Terminal />
              </div>
              <h3 className="skill-title">DevOps & Tools</h3>
              <p className="skill-description">Docker, Git, CI/CD, AWS, Vercel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="section-container">
          <h2 className="section-title">
            <span className="section-number">03.</span> Featured Projects
          </h2>
          <div className="projects-grid">
            {[
              {
                title: 'E-Commerce Platform',
                description: 'Full-stack e-commerce solution with real-time inventory, payment integration, and admin dashboard.',
                tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                github: 'https://github.com',
                live: 'https://demo.com'
              },
              {
                title: 'AI Chat Application',
                description: 'Real-time chat application with AI-powered responses, message encryption, and user authentication.',
                tech: ['Next.js', 'OpenAI', 'Socket.io', 'PostgreSQL'],
                github: 'https://github.com',
                live: 'https://demo.com'
              },
              {
                title: 'Project Management Tool',
                description: 'Collaborative project management platform with task tracking, team collaboration, and analytics.',
                tech: ['React', 'Express', 'MongoDB', 'Redis'],
                github: 'https://github.com',
                live: 'https://demo.com'
              },
              {
                title: 'Social Media Dashboard',
                description: 'Analytics dashboard for social media management with data visualization and automated reporting.',
                tech: ['Vue.js', 'Python', 'FastAPI', 'PostgreSQL'],
                github: 'https://github.com',
                live: 'https://demo.com'
              },
              {
                title: 'Portfolio Builder',
                description: 'Drag-and-drop portfolio builder with customizable themes, SEO optimization, and hosting.',
                tech: ['React', 'Node.js', 'AWS', 'MongoDB'],
                github: 'https://github.com',
                live: 'https://demo.com'
              },
              {
                title: 'Fitness Tracker App',
                description: 'Mobile-first fitness tracking application with workout plans, nutrition tracking, and progress analytics.',
                tech: ['React Native', 'Firebase', 'Node.js', 'MongoDB'],
                github: 'https://github.com',
                live: 'https://demo.com'
              }
            ].map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <Github className="link-icon" />
                    Code
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                    <ExternalLink className="link-icon" />
                    Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section" id="experience">
        <div className="section-container">
          <h2 className="section-title">
            <span className="section-number">04.</span> Experience
          </h2>
          <div className="timeline">
            {[
              {
                company: 'TechCorp Solutions',
                position: 'Senior Full Stack Developer',
                period: 'Jan 2023 - Present',
                location: 'San Francisco, CA',
                description: 'Leading development of enterprise-level web applications, mentoring junior developers, and implementing best practices.'
              },
              {
                company: 'Digital Innovations Inc',
                position: 'Full Stack Developer',
                period: 'Jun 2021 - Dec 2022',
                location: 'New York, NY',
                description: 'Developed and maintained multiple client projects, integrated third-party APIs, and optimized application performance.'
              },
              {
                company: 'StartupHub',
                position: 'Frontend Developer',
                period: 'Jan 2020 - May 2021',
                location: 'Remote',
                description: 'Built responsive web applications, collaborated with designers, and implemented modern UI/UX patterns.'
              },
              {
                company: 'CodeAcademy Pro',
                position: 'Junior Developer',
                period: 'Jun 2019 - Dec 2019',
                location: 'Los Angeles, CA',
                description: 'Assisted in development of educational platform features, bug fixes, and code reviews.'
              }
            ].map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="experience-header">
                    <div>
                      <h3 className="experience-position">{exp.position}</h3>
                      <p className="experience-company">
                        <Briefcase className="exp-icon" />
                        {exp.company}
                      </p>
                    </div>
                    <div className="experience-meta">
                      <p className="experience-period">
                        <Calendar className="exp-icon" />
                        {exp.period}
                      </p>
                      <p className="experience-location">
                        <MapPin className="exp-icon" />
                        {exp.location}
                      </p>
                    </div>
                  </div>
                  <p className="experience-description">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="section-container">
          <h2 className="section-title">
            <span className="section-number">05.</span> Get In Touch
          </h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3 className="contact-subtitle">Let's Work Together</h3>
              <p className="contact-text">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="contact-details">
                <a href="mailto:aldi@example.com" className="contact-detail">
                  <Mail className="contact-icon" />
                  aldi@example.com
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-detail">
                  <Github className="contact-icon" />
                  github.com/aldisetyawan
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-detail">
                  <Linkedin className="contact-icon" />
                  linkedin.com/in/aldisetyawan
                </a>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn-primary form-submit">
                Send Message
                <Send className="btn-icon" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">© 2025 Aldi Setyawan. All rights reserved.</p>
          <p className="footer-text">Built with React & Tailwind CSS</p>
        </div>
      </footer>

      <Toaster />
    </div>
  );
};

export default Home;