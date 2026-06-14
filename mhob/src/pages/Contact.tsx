import { useState } from 'react';
import { Mail, Clock, Check, Instagram, Linkedin, Twitter, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: 'General',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await api.leads.create({
      name: form.name,
      email: form.email,
      type: form.type,
      message: form.message,
    });
    setLoading(false);
    setSubmitted(true);
    setForm({ name: '', email: '', type: 'General', message: '' });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gradient-to-br from-[#0F2F2A] to-[#1A4A40]">
        <div className="text-center px-6">
          <h1 className="font-display text-5xl md:text-[48px] text-white mb-4">Let&apos;s Connect</h1>
          <p className="text-white/70 text-lg max-w-[600px] mx-auto font-body">
            Have a project in mind? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-[#F5F1E8]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="bg-white rounded-2xl p-10 text-center shadow-md border border-black/[0.06]">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D6A4F]/10 mb-4">
                    <Check size={32} color="#2D6A4F" />
                  </div>
                  <h2 className="font-display text-2xl text-[#1A1A1A] mb-2">Message Sent Successfully!</h2>
                  <p className="text-[#1A1A1A]/60 text-sm font-body mb-6">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-md border border-black/[0.06]">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-medium text-[#666] mb-1.5 font-body">Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full h-11 px-4 rounded-[10px] border-[1.5px] border-black/12 text-sm font-body focus:border-[#C8A96A] focus:ring-[3px] focus:ring-[#C8A96A]/15 outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#666] mb-1.5 font-body">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full h-11 px-4 rounded-[10px] border-[1.5px] border-black/12 text-sm font-body focus:border-[#C8A96A] focus:ring-[3px] focus:ring-[#C8A96A]/15 outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#666] mb-1.5 font-body">Inquiry Type</label>
                      <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-full h-11 px-4 rounded-[10px] border-[1.5px] border-black/12 text-sm font-body focus:border-[#C8A96A] focus:ring-[3px] focus:ring-[#C8A96A]/15 outline-none transition-all bg-white"
                      >
                        <option>General</option>
                        <option>Services</option>
                        <option>Training</option>
                        <option>Partnership</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#666] mb-1.5 font-body">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-[10px] border-[1.5px] border-black/12 text-sm font-body focus:border-[#C8A96A] focus:ring-[3px] focus:ring-[#C8A96A]/15 outline-none transition-all resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-11 bg-[#0F2F2A] text-white text-sm font-medium rounded-[10px] hover:bg-[#1A4A40] transition-colors font-body disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                      {loading ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl text-[#1A1A1A] mb-6">Get in Touch</h2>
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#C8A96A]/10 flex items-center justify-center">
                      <Mail size={18} color="#C8A96A" />
                    </div>
                    <div>
                      <p className="text-xs text-[#666] font-body">Email</p>
                      <p className="text-sm text-[#1A1A1A] font-body">hello@mazeedahandco.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#A6788C]/10 flex items-center justify-center">
                      <Clock size={18} color="#A6788C" />
                    </div>
                    <div>
                      <p className="text-xs text-[#666] font-body">Office Hours</p>
                      <p className="text-sm text-[#1A1A1A] font-body">Mon - Fri, 9AM - 6PM WAT</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg text-[#1A1A1A] mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Linkedin, label: 'LinkedIn' },
                    { icon: Twitter, label: 'Twitter' },
                  ].map(({ icon: Icon, label }) => (
                    <button
                      key={label}
                      className="w-10 h-10 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center hover:bg-[#0F2F2A] hover:text-white transition-colors text-[#1A1A1A]"
                      title={label}
                    >
                      <Icon size={18} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
