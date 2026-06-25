/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, Check, Shield, Zap, Sparkles, Terminal, FileCode, ArrowUpRight } from 'lucide-react';
import { mailConfig } from './config';

export default function App() {
  const { theme, company, templates } = mailConfig;

  return (
    <div className="bg-black text-white min-h-screen font-sans flex flex-col selection:bg-white selection:text-black">
      
      {/* Structural Hero Grid Lines */}
      <div className="absolute inset-0 pointer-events-none border-x border-neutral-900/40 max-w-7xl mx-auto w-full grid grid-cols-12 gap-6 p-6">
        <div className="col-span-1 border-r border-neutral-900/20 h-full"></div>
        <div className="col-span-3 border-r border-neutral-900/20 h-full"></div>
        <div className="col-span-4 border-r border-neutral-900/20 h-full"></div>
        <div className="col-span-3 border-r border-neutral-900/20 h-full"></div>
      </div>

      {/* Main Container */}
      <div className="relative flex-grow flex flex-col max-w-7xl mx-auto w-full p-6 z-10">
        
        {/* Top Header */}
        <header className="flex justify-between items-center border-b border-neutral-800 pb-5 mb-16">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 bg-sky-400"></div>
            <span className="font-mono text-xs tracking-widest text-neutral-400 uppercase">SYS_VERSION: 1.0.0</span>
          </div>
          <div>
            <a 
              href="/dashboard" 
              className="font-mono text-xs uppercase tracking-widest text-white hover:text-neutral-300 flex items-center space-x-1 border border-neutral-800 px-4 py-2 hover:border-white transition-all rounded-none"
            >
              <span>Launch Dashboard</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
          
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
              An automated full-stack developer system designed to test, preview, and track operational email dispatches. Fully integrated with Hono streaming APIs and Resend Handshakes.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a 
                href="/dashboard" 
                className="bg-white text-black hover:bg-neutral-200 text-center font-mono font-bold uppercase tracking-wider text-xs py-4 px-8 border border-white transition-all rounded-none"
              >
                Launch Developer Suite &rarr;
              </a>
              <a 
                href="/dashboard/preview/otp" 
                target="_blank"
                className="bg-neutral-950 text-white hover:bg-neutral-900 text-center font-mono font-bold uppercase tracking-wider text-xs py-4 px-8 border border-neutral-800 hover:border-neutral-500 transition-all rounded-none"
              >
                Inspect HTML Templates
              </a>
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
                  <span className="text-neutral-500">VISUAL CORNER MOLDING</span>
                  <span className="text-white text-right">0px Strict Sharp Corners</span>
                </div>
                {/* Tech Node 4 */}
                <div className="flex justify-between items-start text-xs font-mono">
                  <span className="text-neutral-500">CENTRAL DESIGN SOURCE</span>
                  <span className="text-white text-right">src/config.ts (Single SOT)</span>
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
  );
}
