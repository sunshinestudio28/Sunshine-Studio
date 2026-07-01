import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, Phone, Mail, Calendar, MapPin, CheckCircle, 
  Sparkles, ShieldAlert, ArrowUpRight, HelpCircle 
} from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export const ContactSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'luxury_web',
    budget: 'mid',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', service: 'luxury_web', budget: 'mid', message: '' });
      setSelectedDate(null);
      setSelectedTime(null);
    }, 4000);
  };

  const dates = [
    { day: 'Mon', num: '06', date: 'Jul 6' },
    { day: 'Tue', num: '07', date: 'Jul 7' },
    { day: 'Wed', num: '08', date: 'Jul 8' },
    { day: 'Thu', num: '09', date: 'Jul 9' },
    { day: 'Fri', num: '10', date: 'Jul 10' },
  ];

  const times = ['10:00 AM', '1:30 PM', '3:00 PM', '4:30 PM'];

  // Prefilled links
  const whatsappUrl = "https://wa.me/15550199?text=Hello%20Sunshine%20Studio!%20I'd%20love%20to%20discuss%20a%20luxury%20digital%20experience.";
  const mailtoUrl = "mailto:create@sunshinestudio.digital?subject=Inquiry%20from%20Creative%20Mind&body=Hello%20Sunshine%20Studio,%20I%20have%20an%20amazing%20project%20to%20build...";

  return (
    <div id="contact" className="relative w-full py-24 px-4 md:px-12 bg-transparent z-10 select-none font-sans">
      {/* Background Orbs */}
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-[#c5a059]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-[#c5a059]/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-xs font-mono text-[#c5a059]">
          <Calendar className="w-3.5 h-3.5" /> {t('contact_calendar')}
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-[#ece6d9] tracking-tight uppercase">
          {t('contact_title')}
        </h2>
        <p className="text-sm md:text-base text-[#ece6d9]/60 max-w-xl mx-auto leading-relaxed">
          {t('contact_desc')}
        </p>
      </div>

      {/* Main Frosted Glass Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Card: 1-Click Consultation scheduler & quick connects */}
        <div className="lg:col-span-5 bg-[#0e0e0e]/60 border border-white/5 backdrop-blur-md rounded-3xl p-6 md:p-8 flex flex-col justify-between space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/5 blur-2xl rounded-full" />

          {/* Core Booking Scheduler */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#c5a059] tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-[#c5a059] animate-spin-slow" />
              {t('contact_book_slot')}
            </div>
            
            <h3 className="text-xl font-bold text-white tracking-tight uppercase">
              {t('contact_interactive_briefing')}
            </h3>
            
            <p className="text-xs text-[#ece6d9]/60 leading-relaxed">
              {t('contact_select_slot')}
            </p>

            {/* Date Grid */}
            <div className="grid grid-cols-5 gap-2 pt-2">
              {dates.map((d) => (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => setSelectedDate(d.date)}
                  className={`py-2 rounded-xl border text-center transition-all ${
                    selectedDate === d.date
                      ? 'bg-[#c5a059] text-black border-[#c5a059] font-bold shadow-lg shadow-[#c5a059]/20'
                      : 'bg-black/40 border-white/5 text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer'
                  }`}
                >
                  <div className="text-[9px] uppercase tracking-wider font-mono opacity-80">{d.day}</div>
                  <div className="text-xs font-mono font-bold">{d.num}</div>
                </button>
              ))}
            </div>

            {/* Time Grid */}
            {selectedDate && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 gap-2 pt-2"
              >
                {times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTime(t)}
                    className={`py-1.5 rounded-lg border text-center text-xs font-mono transition-all ${
                      selectedTime === t
                        ? 'bg-[#c5a059]/20 text-[#c5a059] border-[#c5a059] font-semibold'
                        : 'bg-black/20 border-white/5 text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Social connections and direct channels */}
          <div className="space-y-4 pt-6 border-t border-white/5">
            <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold">
              {t('contact_direct_channels')}
            </h4>

            <div className="space-y-2.5">
              {/* WhatsApp Connection */}
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-2xl bg-emerald-500/5 hover:bg-emerald-500/15 border border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{t('contact_whatsapp')}</div>
                    <div className="text-[10px] text-emerald-400/80">{t('contact_whatsapp_desc')}</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Email Connection */}
              <a 
                href={mailtoUrl}
                className="group flex items-center justify-between p-3.5 rounded-2xl bg-[#c5a059]/5 hover:bg-[#c5a059]/15 border border-[#c5a059]/10 hover:border-[#c5a059]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#c5a059]/10 rounded-xl text-[#c5a059]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{t('contact_email')}</div>
                    <div className="text-[10px] text-[#c5a059]/80">create@sunshinestudio.digital</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#c5a059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Card: Frosted Glass Conception Form */}
        <div className="lg:col-span-7 bg-[#0e0e0e]/60 border border-white/5 backdrop-blur-md rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                onSubmit={handleSubmit}
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#c5a059] tracking-wider uppercase mb-1">
                  <Sparkles className="w-4 h-4 text-[#c5a059] animate-pulse" />
                  {t('contact_blueprint')}
                </div>
                
                <h3 className="text-xl font-bold text-white tracking-tight uppercase">
                  {t('contact_parameters')}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">{t('contact_label_name')}</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder={t('contact_placeholder_name')}
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3.5 bg-black/40 border border-white/5 focus:border-[#c5a059]/40 rounded-xl text-xs text-white placeholder-slate-600 outline-none transition-all focus:bg-black/60 focus:ring-1 focus:ring-[#c5a059]/20"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">{t('contact_label_email')}</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder={t('contact_placeholder_email')}
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3.5 bg-black/40 border border-white/5 focus:border-[#c5a059]/40 rounded-xl text-xs text-white placeholder-slate-600 outline-none transition-all focus:bg-black/60 focus:ring-1 focus:ring-[#c5a059]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Selector */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">{t('contact_label_craft')}</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3.5 bg-black/40 border border-white/5 focus:border-[#c5a059]/40 rounded-xl text-xs text-white placeholder-slate-600 outline-none transition-all focus:bg-black/60 cursor-pointer"
                    >
                      <option value="luxury_web">{t('contact_opt_craft_1')}</option>
                      <option value="three_d">{t('contact_opt_craft_2')}</option>
                      <option value="identity">{t('contact_opt_craft_3')}</option>
                    </select>
                  </div>

                  {/* Budget Selector */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">{t('contact_label_budget')}</label>
                    <select 
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full h-10 px-3.5 bg-black/40 border border-white/5 focus:border-[#c5a059]/40 rounded-xl text-xs text-white placeholder-slate-600 outline-none transition-all focus:bg-black/60 cursor-pointer"
                    >
                      <option value="mid">$15,000 - $30,000</option>
                      <option value="high">$30,000 - $75,000</option>
                      <option value="sovereign">$75,000+</option>
                    </select>
                  </div>
                </div>

                {/* Message text area */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">{t('contact_label_description')}</label>
                  <textarea 
                    name="message"
                    required
                    rows={4}
                    placeholder={t('contact_placeholder_description')}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-3.5 bg-black/40 border border-white/5 focus:border-[#c5a059]/40 rounded-xl text-xs text-white placeholder-slate-600 outline-none transition-all focus:bg-black/60 focus:ring-1 focus:ring-[#c5a059]/20 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-mono font-bold tracking-widest uppercase bg-[#c5a059] hover:bg-[#b08c48] text-black shadow-lg shadow-[#c5a059]/10 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.01] active:scale-95 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {selectedDate && selectedTime 
                    ? `${t('contact_submit_scheduled')} ${selectedDate} @ ${selectedTime}` 
                    : t('contact_submit')}
                </button>

                {/* Security advisory */}
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                  <HelpCircle className="w-3.5 h-3.5" /> {t('contact_advisory')}
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4"
              >
                <div className="w-16 h-16 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full flex items-center justify-center text-[#c5a059]">
                  <CheckCircle className="w-8 h-8 animate-pulse" />
                </div>
                
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                  {t('contact_success_title')}
                </h3>
                
                <p className="text-sm text-[#ece6d9]/70 max-w-sm mx-auto leading-relaxed">
                  {t('contact_success_desc').replace('{name}', formData.name)}
                </p>

                {selectedDate && selectedTime && (
                  <div className="p-3 bg-[#c5a059]/5 border border-[#c5a059]/15 rounded-xl text-xs text-[#c5a059] font-mono max-w-xs mx-auto">
                    {t('contact_success_reserved')} <br />
                    <span className="font-bold text-white">{selectedDate} at {selectedTime}</span>
                  </div>
                )}

                <div className="text-[10px] text-slate-500 font-mono">
                  {t('contact_success_token')}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
};
export default ContactSection;
