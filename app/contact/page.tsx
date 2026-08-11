'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiFacebook, FiYoutube, FiInstagram } from 'react-icons/fi';
import { FaWhatsapp, FaTiktok } from 'react-icons/fa';
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
              <p className="text-foreground/80 mb-8">
                We're here to help you start your journey in tech. Reach out to us via any of these channels.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <FiMail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold mb-1">Email</h3>
                  <p className="text-foreground/60">contact@arqamacademy.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-cyber rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <FaWhatsapp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold mb-1">WhatsApp</h3>
                  <p className="text-foreground/60" dir="ltr">+20 10 08465861</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-cyber to-primary rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <FiMapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-foreground font-semibold mb-1">Address</h3>
                  <a href="https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.bing.com%2Fmaps%2Fdefault.aspx%3Fv%3D2%26pc%3DFACEBK%26mid%3D8100%26where1%3D%25D8%25A8%25D9%2586%25D9%258A%2520%25D8%25B3%25D9%2588%25D9%258A%25D9%2581%2520-%2520%25D8%25A7%25D8%25B1%25D8%25B6%2520%25D8%25A7%25D9%2584%25D8%25AD%25D8%25B1%25D9%258A%25D9%2587%2520%25D8%25AE%25D9%2584%25D9%2581%2520%25D8%25B3%25D9%2588%25D8%25B1%2520%25D8%25A7%25D9%2584%25D8%25AC%25D8%25A7%25D9%2585%25D8%25B9%25D9%2587%2520%25D8%25A8%25D8%25AC%25D9%2588%25D8%25A7%25D8%25B1%2520%25D9%2585%25D8%25B3%25D8%25AA%25D8%25B4%25D9%2581%25D9%258A%2520%25D8%25AF%25D8%25A7%25D8%25B1%2520%25D8%25A7%25D9%2584%25D8%25B9%25D9%258A%25D9%2588%25D9%2586%252C%2520Beni%2520Suef%252C%2520Egypt%252C%252062621%26FORM%3DFBKPL1%26mkt%3Den-US%26fbclid%3DIwcGRvZgFleHRuA2FlbQIxMABicmlkETFpbkh6T3gyaVB1SEZEUjZGc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHgBdrcwGo-iAymEp_SnP0JCsJaUHMXcR567WJb_FnC723k7nt_uyuzcAO8_I_aem_9j2mH4Y7HEfXZcM33o3kdA&h=AUAm_lZOgglAHR3uhzYpWJUc7SiShQO5WlsjhM3w4k_qMmcQR0h9b-7prkNtBLkZB1e4N-qUW_VDTAUNqUOP2-jWmgbiYZOgaejvmqxMq6H7urtc4SLQDkGclCCno6ifjvDa" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary transition-colors block mt-1" dir="rtl">
                    بني سويف - ارض الحريه خلف سور الجامعه بجوار مستشفي دار العيون
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-border/50">
              <a href={process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://facebook.com'} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-foreground/60 hover:text-[#1877F2] hover:bg-[#1877F2]/10 transition-all hover:scale-110 shadow-sm border border-border/50">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com'} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-foreground/60 hover:text-[#E4405F] hover:bg-[#E4405F]/10 transition-all hover:scale-110 shadow-sm border border-border/50">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href={process.env.NEXT_PUBLIC_TIKTOK_URL || 'https://tiktok.com'} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-foreground/60 hover:text-[#000000] hover:bg-[#000000]/10 transition-all hover:scale-110 shadow-sm border border-border/50">
                <FaTiktok className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-white mb-6">Send Message</h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <FiSend className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-foreground/60">We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-foreground/80 mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground/80 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground/80 mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground/80 mb-2">Message</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-semibold hover:shadow-lg transition-all hover:scale-105"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
