import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Copyright notice */}
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left flex items-center gap-1">
          <span>© 2026 {profileData.name}. All rights reserved.</span>
        </p>

        {/* Built with note */}
        <p className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
          Built with <Heart className="w-3 h-3 text-sky-500 fill-sky-500 inline" /> using Vite, React & Tailwind CSS
        </p>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 text-slate-500 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2 text-slate-500 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Send Email"
            className="p-2 text-slate-500 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
};
