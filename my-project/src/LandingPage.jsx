import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { CheckCircle, Phone, ArrowRight, Shield, Star, Award, Clock, ChevronRight } from 'lucide-react';

const LandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax transforms for the hero section
  const heroY = useTransform(scrollY, [0, 1000], [0, 250]);
  const heroOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  // Handle header glassmorphism state
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Standard staggered animation sequence
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] font-sans text-slate-800 antialiased selection:bg-amber-500 selection:text-white overflow-x-clip">
      
      {/* 1. DYNAMIC GLASSMORPHIC HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/85 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-b border-white/20 py-3 lg:py-2' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <h1 className={`text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tighter uppercase transition-colors duration-500 ${isScrolled ? 'text-slate-900' : 'text-white drop-shadow-md'}`}>
                Melbourne <span className="text-amber-500">Concreting Co</span>
              </h1>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="hidden sm:flex items-center space-x-4">
              <a href="tel:1300123456" className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                isScrolled ? 'bg-slate-100 hover:bg-slate-200 text-slate-900' : 'bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20'
              }`}>
                <Phone className="w-4 h-4 text-amber-500 animate-pulse" />
                <span className="font-bold tracking-wide">1300 123 456</span>
              </a>
            </motion.div>
          </div>
        </div>
      </header>

      {/* 2. PARALLAX HERO SECTION */}
      <section className="relative h-[100svh] min-h-[650px] flex items-center justify-center overflow-hidden bg-slate-950">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0 w-full h-[120%]"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center transform scale-105"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1691959821687-24cd8eaef532?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/60 to-slate-950"></div>
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16 w-full">
          <motion.div initial="hidden" animate="visible" variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}>
            
            {/* Floating Trust Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg border border-white/20 px-4 sm:px-5 py-2 rounded-full mb-6 sm:mb-8 shadow-2xl">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 fill-amber-400" />)}
              </div>
              <span className="text-white text-xs sm:text-sm font-medium ml-2 tracking-wide">Rated 5.0 by Melbourne Homeowners</span>
            </motion.div>

            <motion.h2 variants={fadeUp} className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 tracking-tighter leading-[1.1] mb-6 drop-shadow-2xl">
              Flawless Concrete. <br />
              <span className="text-amber-500 bg-none bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-600 block mt-2">Zero Excuses.</span>
            </motion.h2>
            
            <motion.p variants={fadeUp} className="mt-4 sm:mt-6 text-base sm:text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light px-4 sm:px-0">
              Stop settling for cracked driveways and tradesmen who ghost you. We engineer premium residential concrete designed to outlast Melbourne's harshest weather.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto px-4 sm:px-0">
              <button className="group relative overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600 text-white font-extrabold text-base sm:text-lg px-8 py-4 sm:px-10 sm:py-5 rounded-xl shadow-[0_0_40px_rgba(217,119,6,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(217,119,6,0.6)] border border-amber-400/50 w-full sm:w-auto flex items-center justify-center">
                <span className="relative z-10 flex items-center">
                  Get Your Free Quote <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                {/* Sweep Shine effect */}
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out z-0"></div>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. TRUST RIBBON (Cross Browser Grid) */}
      <div className="bg-white border-b border-slate-200 py-6 relative z-20 shadow-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-6 text-center divide-x divide-slate-100">
            <div className="flex flex-col items-center justify-center"><Award className="w-6 h-6 text-amber-500 mb-2"/><span className="text-sm font-bold text-slate-700">Master Builders</span></div>
            <div className="flex flex-col items-center justify-center"><Shield className="w-6 h-6 text-amber-500 mb-2"/><span className="text-sm font-bold text-slate-700">10-Year Warranty</span></div>
            <div className="flex flex-col items-center justify-center"><Clock className="w-6 h-6 text-amber-500 mb-2"/><span className="text-sm font-bold text-slate-700">On-Time Guarantee</span></div>
            <div className="flex flex-col items-center justify-center"><CheckCircle className="w-6 h-6 text-amber-500 mb-2"/><span className="text-sm font-bold text-slate-700">Fully Licensed</span></div>
          </div>
        </div>
      </div>

      {/* 4. PAIN & SOLUTION (Overlapping Z-Depth Layout) */}
      <section className="py-20 lg:py-32 bg-[#F8FAFC] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            {/* Text Side */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="order-2 lg:order-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs sm:text-sm tracking-widest uppercase mb-6">The Melbourne Standard</div>
              <h3 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 sm:mb-8 leading-[1.1] tracking-tight">
                Tired of Chasing <br className="hidden sm:block"/><span className="text-slate-300 line-through decoration-amber-500 decoration-4">Unreliable</span> Tradies?
              </h3>
              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-light mb-6">
                You want to upgrade your home’s curb appeal, but half the contractors you call never ring back, and the other half leave your yard looking like a warzone.
              </p>
              
              {/* Glassmorphic callout box */}
              <div className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden mb-8 sm:mb-10">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-amber-400 to-amber-600"></div>
                <p className="font-medium text-slate-800 text-base sm:text-lg">
                  We do things differently. We treat your property with respect, provide itemized transparent quotes, and pour concrete engineered to withstand decades of heavy use.
                </p>
              </div>

              <ul className="space-y-4">
                {["Guaranteed on-time arrivals & zero ghosting", "Transparent quoting with no hidden variations", "Site left completely spotless after completion"].map((item, index) => (
                  <li key={index} className="flex items-start text-base sm:text-lg font-bold text-slate-700">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500 mr-3 sm:mr-4 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Image Side with Floating Stat Card */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="order-1 lg:order-2 relative mt-8 lg:mt-0">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1651195297119-afc97f14a40d?q=80&w=1171&auto=format&fit=crop" 
                  alt="Professional concrete contractor working"
                  className="w-full h-[350px] sm:h-[500px] lg:h-[700px] object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              
              {/* Floating Stat Box */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -bottom-6 -right-2 sm:-bottom-10 sm:-left-10 bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 z-20 max-w-[200px] sm:max-w-[300px]"
              >
                <div className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 tracking-tighter mb-1 sm:mb-2">15+</div>
                <div className="text-slate-800 font-bold text-sm sm:text-xl leading-tight">Years Building Premium Driveways.</div>
              </motion.div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* 5. BENTO-BOX SERVICES GRID (Dark Mode Contrast) */}
      <section className="py-24 lg:py-32 bg-slate-950 text-white relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 sm:mb-20">
            <motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 sm:mb-6">
              Master-Crafted <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Solutions</span>
            </motion.h3>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-light px-4 sm:px-0">
              We specialize exclusively in high-end residential concreting, utilizing the finest materials and advanced reinforcement techniques.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Bento Card 1 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors duration-500">
              <div className="h-56 sm:h-72 overflow-hidden relative">
                <img src="https://plus.unsplash.com/premium_photo-1733342586521-6d04831831bd?q=80&w=1172&auto=format&fit=crop" alt="Custom concrete driveway texture" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              </div>
              <div className="p-6 sm:p-8 relative z-10 -mt-16 sm:-mt-20">
                <h4 className="text-xl sm:text-2xl font-bold mb-3 text-white">Luxury Driveways</h4>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-light mb-6">Exposed aggregate, colored, and custom finishes engineered to permanently boost your property value.</p>
                <span className="inline-flex items-center text-amber-500 font-bold text-sm sm:text-base group-hover:text-amber-400 transition-colors">Explore Driveways <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"/></span>
              </div>
            </motion.div>

            {/* Bento Card 2 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors duration-500 lg:translate-y-12">
              <div className="h-56 sm:h-72 overflow-hidden relative">
                <img src="https://plus.unsplash.com/premium_photo-1661901515851-bf7deaeb845b?q=80&w=1170&auto=format&fit=crop" alt="Beautiful concrete pool surround" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              </div>
              <div className="p-6 sm:p-8 relative z-10 -mt-16 sm:-mt-20">
                <h4 className="text-xl sm:text-2xl font-bold mb-3 text-white">Pools & Pathways</h4>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-light mb-6">Seamless, slip-resistant outdoor living spaces designed for maximum safety, longevity, and aesthetics.</p>
                <span className="inline-flex items-center text-amber-500 font-bold text-sm sm:text-base group-hover:text-amber-400 transition-colors">Explore Pathways <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"/></span>
              </div>
            </motion.div>

            {/* Bento Card 3 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-colors duration-500 md:col-span-2 lg:col-span-1">
              <div className="h-56 sm:h-72 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1619276936243-d712757d6d86?q=80&w=1074&auto=format&fit=crop" alt="Solid concrete foundation slab" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
              </div>
              <div className="p-6 sm:p-8 relative z-10 -mt-16 sm:-mt-20">
                <h4 className="text-xl sm:text-2xl font-bold mb-3 text-white">Heavy-Duty Slabs</h4>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-light mb-6">Perfectly leveled, structurally reinforced foundations built to permanently support garages and sheds.</p>
                <span className="inline-flex items-center text-amber-500 font-bold text-sm sm:text-base group-hover:text-amber-400 transition-colors">Explore Slabs <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"/></span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 6. ULTIMATE CTA & FOOTER */}
      <footer className="bg-slate-950 pt-20 sm:pt-32 pb-24 sm:pb-12 relative overflow-hidden">
        {/* Top border gradient */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center border-b border-slate-800/80 pb-16 sm:pb-24">
          <Shield className="w-12 h-12 sm:w-16 sm:h-16 text-amber-500 mx-auto mb-6 sm:mb-8" />
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 sm:mb-8 tracking-tighter leading-tight">
            Do It Once. <br/> <span className="text-slate-600">Do It Right.</span>
          </h2>
          <p className="text-lg sm:text-2xl text-slate-400 mb-10 sm:mb-12 max-w-3xl mx-auto font-light px-4 sm:px-0">
            Your property is your biggest asset. Don't risk it on cheap contractors. Book your free site inspection and itemized quote today.
          </p>
          <button className="group relative overflow-hidden bg-white text-slate-950 font-extrabold text-lg sm:text-xl px-8 py-5 sm:px-12 sm:py-6 rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.2)] w-full sm:w-auto inline-flex justify-center items-center">
            <span className="relative z-10 flex items-center">
              Request Your Detailed Quote <ArrowRight className="ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm sm:text-base font-medium space-y-4 md:space-y-0">
          <p className="text-center md:text-left">&copy; {new Date().getFullYear()} Melbourne Concreting Co. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
            <span className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-amber-600/70"/> Fully Licensed & Insured</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span>Serving All Melbourne Suburbs</span>
          </div>
        </div>
      </footer>

      {/* 7. STICKY MOBILE CTA (Bottom Anchored on small screens) */}
      <AnimatePresence>
        {isScrolled && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-lg border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50 sm:hidden flex gap-3"
          >
            <a href="tel:1300123456" className="flex-1 bg-slate-100 text-slate-900 font-bold py-3.5 rounded-xl flex items-center justify-center border border-slate-200">
              <Phone className="w-4 h-4 mr-2" /> Call
            </a>
            <button className="flex-[2] bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center">
              Get Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default LandingPage;