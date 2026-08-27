import React from 'react';
import { Mail, Github, Linkedin, Send, MessageSquare } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-50/80 dark:bg-slate-950 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Box */}
        <div className="bg-gradient-to-b from-sky-50 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 rounded-3xl p-8 sm:p-12 border border-sky-100 dark:border-slate-800 shadow-lg relative overflow-hidden text-center">
          
          {/* Subtle Background Glow */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-sky-400/20 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Liên Hệ</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let's Work Together
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Nếu bạn có một ý tưởng thú vị hoặc muốn cùng mình xây dựng một sản phẩm mới, hãy liên hệ nhé.
          </p>

          {/* Primary CTA Button */}
          <div className="mt-8">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white font-bold text-base shadow-xl shadow-sky-500/30 transition-all transform hover:-translate-y-1"
            >
              <Send className="w-5 h-5" />
              <span>Send me an email</span>
            </a>
          </div>

          {/* Quick Contact Links */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            
            {/* Email */}
            <a
              href={`mailto:${profileData.email}`}
              className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-600 transition-all group flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-sky-50 dark:bg-slate-700 flex items-center justify-center text-sky-500 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-400 font-medium">Email</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                {profileData.email}
              </span>
            </a>

            {/* GitHub */}
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-600 transition-all group flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-sky-50 dark:bg-slate-700 flex items-center justify-center text-sky-500 group-hover:scale-110 transition-transform">
                <Github className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-400 font-medium">GitHub</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                nguyenxuanphuong
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-600 transition-all group flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-sky-50 dark:bg-slate-700 flex items-center justify-center text-sky-500 group-hover:scale-110 transition-transform">
                <Linkedin className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-400 font-medium">LinkedIn</span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                nguyenxuanphuong
              </span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
