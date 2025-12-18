import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { restaurantInfo } from '../mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Mock newsletter submission
    console.log('Newsletter signup:', newsletterEmail);
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterSubmitted(false);
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ backgroundColor: '#ECEC75' }}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-black mb-4">Get in Touch</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Have questions? Want to make a reservation? We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-xl transition-shadow" style={{ backgroundColor: '#f8f8f8' }}>
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Address</h3>
              <p className="text-gray-700 text-sm">{restaurantInfo.address}</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-shadow" style={{ backgroundColor: '#f8f8f8' }}>
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Phone</h3>
              <a href={`tel:${restaurantInfo.phone}`} className="text-gray-700 text-sm hover:text-black">
                {restaurantInfo.phone}
              </a>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-shadow" style={{ backgroundColor: '#f8f8f8' }}>
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Email</h3>
              <a href={`mailto:${restaurantInfo.email}`} className="text-gray-700 text-sm hover:text-black">
                {restaurantInfo.email}
              </a>
            </Card>

            <Card className="p-6 text-center hover:shadow-xl transition-shadow" style={{ backgroundColor: '#f8f8f8' }}>
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Hours</h3>
              <p className="text-gray-700 text-sm font-semibold">{restaurantInfo.hours}</p>
              <p className="text-gray-600 text-xs mt-1">{restaurantInfo.hoursClosed}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="px-4 sm:px-6 lg:px-8 py-12" style={{ backgroundColor: '#f5f5dc' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-4xl font-bold text-black mb-6">Send Us a Message</h2>
              <Card className="p-8" style={{ backgroundColor: '#e6e67c' }}>
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-xl mb-2">Message Sent!</h3>
                    <p className="text-gray-700">We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-white"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-white"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Subject</label>
                      <Input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="bg-white"
                        placeholder="What's this about?"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message</label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={5}
                        className="bg-white"
                        placeholder="Your message..."
                      />
                    </div>
                    <Button type="submit" className="w-full bg-black hover:bg-gray-800 text-white py-6 text-lg">
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                )}
              </Card>
            </div>

            {/* Map */}
            <div>
              <h2 className="font-serif text-4xl font-bold text-black mb-6">Find Us</h2>
              <div className="rounded-2xl overflow-hidden shadow-xl h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19409.13028811597!2d13.4198313!3d52.5489692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a8530061e1573d%3A0xf30930bfbe8e39ef!2sChicken%20Coma!5e0!3m2!1sen!2sde!4v1766100610831!5m2!1sen!2sde"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Chicken Coma Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-bold text-black mb-4">Stay Updated</h2>
          <p className="text-gray-700 text-lg mb-8">
            Subscribe to our newsletter for special offers, new menu items, and events.
          </p>
          <Card className="p-8" style={{ backgroundColor: '#ECEC75' }}>
            {newsletterSubmitted ? (
              <div className="py-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-xl mb-2">Thank You!</h3>
                <p className="text-gray-700">You've been added to our newsletter.</p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="flex-1 py-6 bg-white"
                  placeholder="Enter your email"
                />
                <Button type="submit" className="bg-black hover:bg-gray-800 text-white px-8 py-6">
                  Subscribe
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Contact;