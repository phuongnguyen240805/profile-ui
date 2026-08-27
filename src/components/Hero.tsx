import React from 'react';
import { ArrowRight, Mail, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      {/* Background Decorative Sky Blue Blur Orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-300/20 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-sky-200/30 dark:bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs sm:text-sm font-medium shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
              </span>
              <span>{profileData.statusTag}</span>
            </div>

            {/* Main Title & Subtitle */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                <span className="block">{profileData.name}</span>
                <span className="block mt-1 bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 bg-clip-text text-transparent">
                  {profileData.title}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0 pt-2 leading-relaxed">
                "{profileData.heroHeadline}"
              </p>
            </div>

            {/* Short Bio */}
            <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {profileData.shortBio}
            </p>

            {/* Location & Quick Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-500" />
                {profileData.location}
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-500" />
                Full-stack Solutions
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white font-semibold shadow-lg shadow-sky-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-semibold border border-slate-200 dark:border-slate-700 shadow-sm transition-all transform hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Image / Graphic Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              {/* Outer decorative ring */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-sky-400 to-sky-200 dark:from-sky-600 dark:to-slate-800 rounded-full opacity-60 blur-lg animate-float" />
              
              {/* Profile Image Frame */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-2 bg-white dark:bg-slate-900 shadow-2xl sky-glow border-4 border-sky-100 dark:border-slate-800 overflow-hidden flex items-center justify-center">
                {/* SVG Avatar Illustration for Full-stack Dev */}
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full rounded-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f0f9ff" />
                      <stop offset="100%" stopColor="#e0f2fe" />
                    </linearGradient>
                  </defs>
                  
                  {/* Background */}
                  <circle cx="100" cy="100" r="100" fill="url(#bgGrad)" />
                  
                  {/* Geometric Code Graphic */}
                  <rect x="30" y="35" width="140" height="90" rx="10" fill="#0f172a" opacity="0.9" />
                  <circle cx="45" cy="47" r="3" fill="#ef4444" />
                  <circle cx="55" cy="47" r="3" fill="#f59e0b" />
                  <circle cx="65" cy="47" r="3" fill="#10b981" />
                  
                  <text x="45" y="70" fontFamily="monospace" fontSize="11" fill="#38bdf8">&lt;Developer /&gt;</text>
                  <text x="45" y="88" fontFamily="monospace" fontSize="10" fill="#94a3b8">const dev = &#123;</text>
                  <text x="55" y="104" fontFamily="monospace" fontSize="10" fill="#7dd3fc">  name: "Phương",</text>
                  <text x="55" y="118" fontFamily="monospace" fontSize="10" fill="#38bdf8">  stack: "Full-stack"</text>

                  {/* Character Avatar */}
                  <circle cx="100" cy="155" r="38" fill="url(#skyGrad)" />
                  <circle cx="100" cy="142" r="22" fill="#334155" />
                  {/* Glasses */}
                  <rect x="88" y="138" width="10" height="8" rx="2" fill="none" stroke="#0ea5e9" strokeWidth="2" />
                  <rect x="102" y="138" width="10" height="8" rx="2" fill="none" stroke="#0ea5e9" strokeWidth="2" />
                  <line x1="98" y1="142" x2="102" y2="142" stroke="#0ea5e9" strokeWidth="2" />
                </svg>

                {/* Floating badge */}
                <div className="absolute bottom-4 right-4 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg shadow-md border border-sky-100 dark:border-slate-700 flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                  <span>React & Node</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
