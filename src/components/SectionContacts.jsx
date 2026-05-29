import { useState } from 'react';
import { motion } from 'framer-motion';
import './SectionContacts.css';

export default function SectionContacts() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacts" className="section-contacts">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="heading-accent">#</span>contacts
      </motion.h2>
      <div className="contacts-content">
        <motion.div
          className="contacts-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p>
            I&apos;m always interested in new opportunities and collaborations.
            Whether you have a project in mind or just want to say hi, feel free
            to reach out!
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-label">email</span>
              <a href="mailto:hamxali817@gmail.com" className="contact-value">
                hamxali817@gmail.com
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-label">phone</span>
              <span className="contact-value">+923046651254</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">location</span>
              <span className="contact-value">Pakistan</span>
            </div>
          </div>
        </motion.div>
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="form-field">
            <label htmlFor="name">_name:</label>
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="email">_email:</label>
            <input
              type="email"
              id="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="message">_message:</label>
            <textarea
              id="message"
              rows={4}
              placeholder="Your message here..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
          <motion.button
            type="submit"
            className="cta"
            disabled={status === 'sending'}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {status === 'sending' ? 'sending...' : 'send message'}
          </motion.button>
          {status === 'success' && (
            <p className="form-feedback success">Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="form-feedback error">Failed to send. Please try again.</p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
