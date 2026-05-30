import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Github, Instagram, Send, CheckCircle2, Copy, Check, ShieldAlert, Sparkles, Phone, MessageCircle } from "lucide-react";
import { SOCIAL_LINKS } from "../data";

// Custom Icon map matching database profiles
const iconMap: Record<string, any> = {
  Mail,
  Github,
  Instagram,
  Phone,
  MessageCircle,
};

export default function ContactSection() {
  // Form coordinates
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [receiptCode, setReceiptCode] = useState("");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const getWhatsAppUrl = () => {
    const whatsappText = `Hello Irfan! I filled out the contact form on your portfolio website:\n\n👤 *Name:* ${formData.name}\n✉️ *Email:* ${formData.email}\n📝 *Subject:* ${formData.subject || 'General Inquiry'}\n\n💬 *Message:* ${formData.message}`;
    return `https://api.whatsapp.com/send?phone=917010200933&text=${encodeURIComponent(whatsappText)}`;
  };

  const getEmailUrl = () => {
    const emailBody = `Hello Irfan,\n\nYou have received a new contact submission from your portfolio website:\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject || 'N/A'}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}`;
    return `mailto:i61054956@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Client Brief')}&body=${encodeURIComponent(emailBody)}`;
  };

  const handleCopyLink = (text: string, label: string) => {
    // Standard utility to copy mail or links
    navigator.clipboard.writeText(text);
    setCopiedLink(label);
    setTimeout(() => {
      setCopiedLink(null);
    }, 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate high-fidelity cyber handshake validation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Generate a futuristic channel receipt ID
      const hex = Math.floor(100000 + Math.random() * 900000).toString(16).toUpperCase();
      setReceiptCode(`IRF-SEC-CH_${hex}`);

      // Attempt direct pop-up redirect for WhatsApp
      const whatsappText = `Hello Irfan! I filled out the contact form on your portfolio website:\n\n👤 *Name:* ${formData.name}\n✉️ *Email:* ${formData.email}\n📝 *Subject:* ${formData.subject || 'General Inquiry'}\n\n💬 *Message:* ${formData.message}`;
      const whatsappUrl = `https://api.whatsapp.com/send?phone=917010200933&text=${encodeURIComponent(whatsappText)}`;
      window.open(whatsappUrl, "_blank");
    }, 1800);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-50 border-b border-slate-100">
      {/* Visual cyber mesh backdrops */}
      <div className="absolute top-[30%] left-[20%] w-[380px] h-[380px] rounded-full bg-indigo-100/30 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 font-header">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-100 bg-indigo-50 text-indigo-700 text-xs font-mono tracking-widest uppercase mb-4">
            <Send className="w-3.5 h-3.5 text-indigo-550" /> Communications Terminal
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Initiate <span className="text-indigo-650">Connection</span>
          </h2>
          <div className="h-1 w-20 bg-indigo-600 mt-4 rounded-full"></div>
          <p className="text-slate-500 mt-4 text-sm md:text-base max-w-xl font-sans leading-relaxed">
            Ready to collaborate on client concepts or answer questions. Reach me directly via the form or my personal number below.
          </p>
        </div>

        {/* Console Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct channels left block */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-header font-bold text-2xl text-slate-800">
              Direct Channels
            </h3>
            <p className="text-xs md:text-sm text-slate-500 font-sans leading-relaxed">
              If you prefer classic direct connection, emails, or checking my code repositories, use these active channels.
            </p>

            <div className="space-y-4 pt-4">
              {SOCIAL_LINKS.map((link) => {
                const IconComponent = iconMap[link.iconName] || Mail;
                const isCopied = copiedLink === link.label;

                return (
                  <div
                    key={link.platform}
                    className="group flex items-center justify-between p-4 rounded-xl glass-panel border border-slate-100 hover:border-indigo-200 transition-all duration-300 bg-white/95 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      {/* Stylized Icon */}
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-655 flex items-center justify-center group-hover:bg-indigo-650 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                        <IconComponent className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="font-mono text-[9px] text-slate-400 uppercase tracking-widest leading-none">
                          {link.platform}
                        </div>
                        {link.platform === "Email" || link.platform === "Phone" ? (
                           <a
                            href={link.url}
                            className="font-sans text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <a
                            href={link.url}
                            className="font-sans text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Copy/Outbound helper */}
                    <button
                      onClick={() => handleCopyLink(link.label, link.label)}
                      className="p-2.5 rounded-lg bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100 text-slate-400 transition-colors duration-200"
                      aria-label={`Copy ${link.platform} text`}
                    >
                      {isCopied ? <Check className="w-4 h-4 text-indigo-605" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Status Display Box */}
            <div className="mt-8 p-6 rounded-2xl border border-indigo-150 bg-indigo-50/20 backdrop-blur-md">
              <h4 className="font-header font-bold text-sm text-indigo-750 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" /> CURRENT ROUTING CODES
              </h4>
              <p className="text-xs text-slate-600 font-sans mt-2 leading-relaxed">
                Primary channels authenticated with direct customer access. Response latency is near-instant. Flexible pricing applies.
              </p>
              <div className="mt-4 flex gap-4 text-gradient-accent text-xs font-mono">
                <span>● CONNECT READY</span>
                <span>/0{SOCIAL_LINKS.length} COORDS</span>
              </div>
            </div>
          </div>

          {/* Form right block */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl glass-panel border border-slate-150 p-8 relative overflow-hidden bg-white/95 shadow-sm">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                          Your Identity (Name)
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alexis Carter"
                          className="w-full bg-slate-50 border border-slate-150 focus:border-indigo-550 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 font-sans"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                          Link Coordinate (Email)
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alexis@example.com"
                          className="w-full bg-slate-50 border border-slate-150 focus:border-indigo-550 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 font-sans"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                        Subject Matter
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Interactive Web Design / Consultancy"
                        className="w-full bg-slate-50 border border-slate-150 focus:border-indigo-550 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 font-sans"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                        Your Message / Brief
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your conceptual ideas, target metrics, or system request details..."
                        className="w-full bg-slate-50 border border-slate-150 focus:border-indigo-550 focus:bg-white rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 resize-none font-sans"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:from-indigo-900 disabled:to-indigo-950 text-white font-header font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.2)] disabled:pointer-events-none flex items-center justify-center gap-2 border border-indigo-400/20"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          VALIDATING TUNNEL SECURE LINK...
                        </>
                      ) : (
                        <>
                          TRANSMIT Brief <Send className="w-4 h-4 text-white" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center text-center py-8 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm animate-pulse">
                      <CheckCircle2 className="w-8 h-8 animate-bounce" />
                    </div>
                    <div>
                      <h4 className="font-header font-extrabold text-2xl text-slate-800">
                        Brief Transmission Compiled
                      </h4>
                      <p className="mt-2 text-sm text-slate-550 font-sans max-w-sm mx-auto leading-relaxed">
                        Handshake built. To complete direct transmission, your brief has been custom formatted to connect instantly with Irfan.
                      </p>
                    </div>

                    {/* Direct dispatch columns */}
                    <div className="w-full max-w-md space-y-3">
                      <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest text-center font-semibold">
                        ⚡ SELECT DIRECT MESSAGE CHANNEL
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-3 w-full">
                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-header font-bold text-xs tracking-wider text-center uppercase transition-all duration-300 hover:shadow-[0_4px_12px_rgba(37,211,102,0.25)] flex items-center justify-center gap-2 border border-emerald-500/10"
                        >
                          <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" /> WhatsApp (7010200933) ↗
                        </a>
                        <a
                          href={getEmailUrl()}
                          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-header font-bold text-xs tracking-wider text-center uppercase transition-all duration-300 hover:shadow-[0_4px_12px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2"
                        >
                          <Mail className="w-4 h-4" /> Email Gmail ↗
                        </a>
                      </div>
                      <p className="text-[10px] text-slate-400 font-sans leading-relaxed text-center italic mt-1">
                        * The system opened WhatsApp in a new tab. If it did not launch, please click the secure button above.
                      </p>
                    </div>

                    {/* Receipt segment */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-2 w-full max-w-sm">
                      <div className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                        SECURE RECEIPT REFERENCE
                      </div>
                      <div className="font-mono text-sm text-indigo-700 font-semibold select-all">
                        {receiptCode}
                      </div>
                      <span className="font-mono text-[8.5px] text-slate-400 uppercase block">
                        AUTHENTICATED VIA SECURE KEY
                      </span>
                    </div>

                    <button
                      onClick={resetForm}
                      className="px-6 py-2 border border-slate-200 hover:border-indigo-300 rounded-xl bg-slate-50 hover:bg-indigo-50/50 text-xs font-mono text-slate-500 hover:text-indigo-650 transition-all duration-300"
                    >
                      SEND NEW BRIEF
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
