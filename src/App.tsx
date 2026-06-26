/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Check, Shield, Zap, Sparkles, Terminal, FileCode, 
  ArrowUpRight, Database, Menu, X, Activity, ChevronRight
} from 'lucide-react';
import { mailConfig } from './config';
import EmailLogs from './components/EmailLogs';
import DashboardEmbed from './components/DashboardEmbed';

export default function App() {
  const { theme, company, templates } = mailConfig;
  const [activeView, setActiveView] = useState<'home' | 'logs' | 'dashboard'>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/logs') return 'logs';
      if (window.location.pathname === '/dashboard') return 'dashboard';
    }
    return 'home';
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [progress, setProgress] = useState(0);

  // Keep location history updated so users can bookmark /logs or reload properly
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/logs') {
        setActiveView('logs');
      } else if (path === '/dashboard') {
        setActiveView('dashboard');
      } else {
        setActiveView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Trigger progress bar navigation effect when activeView transitions
  useEffect(() => {
    setIsNavigating(true);
    setProgress(0);

    const timer1 = setTimeout(() => {
      setProgress(35);
    }, 40);

    const timer2 = setTimeout(() => {
      setProgress(75);
    }, 180);

    const timer3 = setTimeout(() => {
      setProgress(100);
    }, 420);

    const timer4 = setTimeout(() => {
      setIsNavigating(false);
    }, 680);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [activeView]);

  const navigateTo = (view: 'home' | 'logs' | 'dashboard') => {
    setActiveView(view);
    setMobileSidebarOpen(false);
    let path = '/';
    if (view === 'logs') path = '/logs';
    if (view === 'dashboard') path = '/dashboard';
    window.history.pushState({}, '', path);
  };

  // Sidebar contents component for reusability on desktop & mobile
  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-6">
      <div className="space-y-8">
        {/* Brand Identity / Logo */}
        <div className="flex items-center space-x-3 pb-6 border-b border-neutral-900">
          <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-sm tracking-tighter">
            Æ
          </div>
          <div>
            <h1 className="font-sans font-bold text-sm tracking-widest uppercase text-white">
              {company.name}
            </h1>
            <p className="text-[10px] font-mono text-neutral-500 tracking-wider">DELIVERY PLATFORM</p>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="space-y-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-600 mb-3 px-3">
            Navigation
          </div>
          
          {/* Overview Tab */}
          <button
            onClick={() => navigateTo('home')}
            className={`w-full flex items-center justify-between px-3 py-2.5 transition-all text-xs font-mono uppercase tracking-wider rounded-none cursor-pointer ${
              activeView === 'home'
                ? 'bg-neutral-900 text-white border border-neutral-800'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-950 border border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <Activity className={`w-4 h-4 ${activeView === 'home' ? 'text-sky-400' : 'text-neutral-500'}`} />
              <span>Overview</span>
            </div>
            {activeView === 'home' && <div className="h-1.5 w-1.5 bg-sky-400"></div>}
          </button>

          {/* Email Logs Tab */}
          <button
            onClick={() => navigateTo('logs')}
            className={`w-full flex items-center justify-between px-3 py-2.5 transition-all text-xs font-mono uppercase tracking-wider rounded-none cursor-pointer ${
              activeView === 'logs'
                ? 'bg-neutral-900 text-white border border-neutral-800'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-950 border border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <Database className={`w-4 h-4 ${activeView === 'logs' ? 'text-sky-400' : 'text-neutral-500'}`} />
              <span>Email Logs</span>
            </div>
            {activeView === 'logs' && <div className="h-1.5 w-1.5 bg-sky-400"></div>}
          </button>
        </div>

        {/* Developer Utilities Section */}
        <div className="space-y-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-600 mb-3 px-3">
            Developer tools
          </div>
          <button
            onClick={() => navigateTo('dashboard')}
            className={`w-full flex items-center justify-between px-3 py-2.5 transition-all text-xs font-mono uppercase tracking-wider rounded-none cursor-pointer ${
              activeView === 'dashboard'
                ? 'bg-neutral-900 text-white border border-neutral-800'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-950 border border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3.5">
              <Zap className={`w-4 h-4 ${activeView === 'dashboard' ? 'text-sky-400' : 'text-neutral-500'}`} />
              <span>Launch Suite</span>
            </div>
            {activeView === 'dashboard' ? (
              <div className="h-1.5 w-1.5 bg-sky-400"></div>
            ) : (
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
            )}
          </button>
        </div>
      </div>

      {/* Footer / Telemetry Section */}
      <div className="space-y-4 pt-6 border-t border-neutral-900">
        <div className="flex items-center justify-between bg-neutral-950 border border-neutral-900 p-3">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">FIRESTORE SYNC</span>
          </div>
          <span className="text-[9px] font-mono text-emerald-400 font-bold">ONLINE</span>
        </div>

        <div className="text-[9px] font-mono text-neutral-600 space-y-1">
          <div>SYSTEM VERSION: 1.0.0</div>
          <div>PROJECT NODE: ACTIVE</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-black text-white min-h-screen font-sans flex selection:bg-white selection:text-black overflow-x-hidden">
      
      {/* Global Top-Bar Shimmer Progress Indicator */}
      <AnimatePresence>
        {isNavigating && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-0 left-0 right-0 h-[3px] bg-neutral-950 z-50 overflow-hidden"
          >
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ 
                type: 'spring', 
                stiffness: 90, 
                damping: 18,
                mass: 0.4
              }}
              className="h-full bg-gradient-to-r from-sky-500 via-sky-400 to-white shadow-[0_0_8px_rgba(56,189,248,0.6)] relative overflow-hidden"
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-1/2 h-full"
                animate={{
                  x: ['-100%', '200%']
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: 'linear'
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Structural Background Hero Grid Lines */}
      <div className="absolute inset-y-0 right-0 pointer-events-none border-l border-neutral-900/40 max-w-7xl mx-auto w-full grid grid-cols-12 gap-6 p-6 hidden lg:grid">
        <div className="col-span-3 border-r border-neutral-900/10 h-full"></div>
        <div className="col-span-4 border-r border-neutral-900/10 h-full"></div>
        <div className="col-span-3 border-r border-neutral-900/10 h-full"></div>
      </div>

      {/* 1. DESKTOP PERSISTENT LIFTED SIDEBAR */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 z-30 p-4">
        {/* The floating card "lifted" look */}
        <div className="flex-grow bg-neutral-950 border border-neutral-800 shadow-[0_0_40px_rgba(0,0,0,0.85)] h-full relative">
          {/* Subtle horizontal grid overlay for branding texture */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_bottom,transparent_49%,#fff_50%,#fff_51%,transparent_52%)] bg-[length:100%_8px]"></div>
          <SidebarContent />
        </div>
      </aside>

      {/* 2. MOBILE TOP HEADER (Sticky) */}
      <div className="lg:hidden w-full flex flex-col fixed top-0 z-30 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-900">
        <header className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-white text-black flex items-center justify-center font-bold text-xs">
              Æ
            </div>
            <span className="font-sans font-bold text-xs tracking-widest uppercase text-white">
              {company.name}
            </span>
          </div>

          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 border border-neutral-800 hover:border-white transition-all text-neutral-400 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </header>
      </div>

      {/* 3. MOBILE SIDEBAR DRAWER (Slide-out) */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Sidebar drawer card */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-80 bg-neutral-950 border-r border-neutral-800 z-50 lg:hidden flex flex-col pt-16"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. MAIN LAYOUT RIGHT PANEL */}
      <div className="flex-grow min-h-screen flex flex-col w-full lg:pl-72 pt-16 lg:pt-0 z-10 relative">
        <div className="relative flex-grow flex flex-col max-w-5xl mx-auto w-full p-6 lg:p-12">
          
          {/* Main View Router */}
          <main className="flex-grow flex flex-col justify-center">
            {activeView === 'logs' ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <EmailLogs onBack={() => navigateTo('home')} />
              </motion.div>
            ) : activeView === 'dashboard' ? (
              <DashboardEmbed onBack={() => navigateTo('home')} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto w-full">
                
                {/* Left Hero Area */}
                <div className="lg:col-span-7 flex flex-col space-y-6">
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center space-x-2 bg-neutral-900 border border-neutral-800 px-3 py-1.5 w-fit"
                  >
                    <Zap className="w-3.5 h-3.5 text-sky-400" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">Hono + Resend Email Delivery Console</span>
                  </motion.div>
 
                  <motion.h2 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter uppercase font-sans leading-none"
                  >
                    Aether Mail<br />
                    <span className="text-neutral-500 font-normal">Delivery System.</span>
                  </motion.h2>
 
                  <motion.p 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl"
                  >
                    An automated full-stack developer system designed to test, preview, and track operational email dispatches. Fully integrated with Hono streaming APIs, Resend Handshakes, and real-time Firestore logging.
                  </motion.p>
 
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 pt-4"
                  >
                    <button 
                      onClick={() => navigateTo('dashboard')}
                      className="bg-white text-black hover:bg-neutral-200 text-center font-mono font-bold uppercase tracking-wider text-xs py-4 px-8 border border-white transition-all rounded-none cursor-pointer"
                    >
                      Launch Developer Suite &rarr;
                    </button>
                    <button 
                      onClick={() => navigateTo('logs')}
                      className="bg-neutral-950 text-white hover:bg-neutral-900 text-center font-mono font-bold uppercase tracking-wider text-xs py-4 px-8 border border-neutral-800 hover:border-neutral-500 transition-all rounded-none cursor-pointer"
                    >
                      View Real-time Email Logs
                    </button>
                  </motion.div>
                </div>

                {/* Right Architecture Cards Area */}
                <div className="lg:col-span-5 flex flex-col space-y-6">
                  
                  {/* Core Specs Card */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="bg-neutral-950 border border-neutral-800 p-6 rounded-none space-y-4"
                  >
                    <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" /> Engine Specifications
                      </span>
                      <span className="h-1.5 w-1.5 bg-emerald-500 rounded-none animate-pulse"></span>
                    </div>
                    
                    <div className="space-y-3">
                      {/* Tech Node 1 */}
                      <div className="flex justify-between items-start text-xs font-mono">
                        <span className="text-neutral-500">API ROUTING FRAMEWORK</span>
                        <span className="text-white text-right">Hono (v4 Node-Server)</span>
                      </div>
                      {/* Tech Node 2 */}
                      <div className="flex justify-between items-start text-xs font-mono">
                        <span className="text-neutral-500">MESSAGING PIPELINE</span>
                        <span className="text-white text-right">Resend Mail SDK Client</span>
                      </div>
                      {/* Tech Node 3 */}
                      <div className="flex justify-between items-start text-xs font-mono">
                        <span className="text-neutral-500">REAL-TIME LOG STORAGE</span>
                        <span className="text-white text-right">Firebase Firestore</span>
                      </div>
                      {/* Tech Node 4 */}
                      <div className="flex justify-between items-start text-xs font-mono">
                        <span className="text-neutral-500">CENTRAL DESIGN SOURCE</span>
                        <span className="text-white text-right">src/config.ts</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Template Directory list */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="bg-neutral-950 border border-neutral-800 p-6 rounded-none space-y-4"
                  >
                    <div className="border-b border-neutral-900 pb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-400 flex items-center gap-1.5">
                        <FileCode className="w-3.5 h-3.5" /> Supported Templates
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {/* OTP Template Info */}
                      <div className="flex items-start space-x-3">
                        <div className="p-1.5 bg-neutral-900 border border-neutral-800 text-neutral-400">
                          <Shield className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold font-mono uppercase tracking-wide text-neutral-200">{templates.otp.name}</h4>
                          <p className="text-[11px] text-neutral-500 mt-0.5">{templates.otp.description}</p>
                        </div>
                      </div>

                      {/* Upgrade Template Info */}
                      <div className="flex items-start space-x-3">
                        <div className="p-1.5 bg-neutral-900 border border-neutral-800 text-neutral-400">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold font-mono uppercase tracking-wide text-neutral-200">{templates.upgrade.name}</h4>
                          <p className="text-[11px] text-neutral-500 mt-0.5">{templates.upgrade.description}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                </div>

              </div>
            )}
          </main>

          {/* Footer info bar */}
          <footer className="mt-20 border-t border-neutral-900 pt-6 flex flex-col md:flex-row md:justify-between items-center text-[10px] font-mono text-neutral-500 space-y-3 md:space-y-0">
            <div>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</div>
            <div className="flex space-x-6">
              <span>{company.address}</span>
              <a href={company.website} className="text-neutral-400 hover:text-white transition-colors">{company.website}</a>
            </div>
          </footer>

        </div>
      </div>

    </div>
  );
}

