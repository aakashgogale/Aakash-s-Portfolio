import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', project: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on input change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.project.trim()) {
      newErrors.project = 'Please tell us a bit about your project';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setStatus('sending');
      // Simulate form submission API call
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', project: '' });
        // Reset status after a delay
        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      }, 2000);
    }
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/aakashgogale',
      icon: (
        <svg viewBox="0 0 24 24" className="social-svg-icon" fill="currentColor">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/aakash-gogale-14a480377/',
      icon: (
        <svg viewBox="0 0 24 24" className="social-svg-icon" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/aakashh.gogale/',
      icon: (
        <svg viewBox="0 0 24 24" className="social-svg-icon" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* Left Column: Copy & Socials */}
        <div className="contact-info-col">
          <h2 className="contact-heading">Let's talk.</h2>
          <p className="contact-subtext">
            Have a project or need help? Fill out the form, and we'll get back to you soon.
          </p>
          
          <div className="social-row">
            {socialLinks.map((social) => (
              <motion.a 
                key={social.name}
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-btn"
                aria-label={`Visit our ${social.name}`}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Column: Contact Card */}
        <div className="contact-form-col">
          <div className="contact-card">
            
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  className="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="success-icon">✓</div>
                  <h3 className="success-heading">Message Sent!</h3>
                  <p className="success-msg">
                    Thank you for reaching out, Aakash will get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleSubmit}
                  className="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Field: Name */}
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name" 
                      className={`form-input ${errors.name ? 'has-error' : ''}`}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  {/* Field: Email */}
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email" 
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  {/* Field: Project */}
                  <div className="form-group">
                    <label htmlFor="project" className="form-label">Your Project</label>
                    <textarea 
                      id="project"
                      name="project"
                      rows="4"
                      value={formData.project}
                      onChange={handleChange}
                      placeholder="Tell us about your project" 
                      className={`form-textarea ${errors.project ? 'has-error' : ''}`}
                    />
                    {errors.project && <span className="error-text">{errors.project}</span>}
                  </div>

                  {/* Submit Button */}
                  <motion.button 
                    type="submit" 
                    className="form-submit-btn"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'sending' ? (
                      <span className="loader-container">
                        <span className="spinner"></span>
                        Sending...
                      </span>
                    ) : 'Submit'}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
