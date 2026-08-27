import React from 'react';
import { Layout, Server, Wrench, CheckCircle } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5 text-sky-500" />;
      case 'Server':
        return <Server className="w-5 h-5 text-sky-500" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-sky-500" />;
      default:
        return <Layout className="w-5 h-5 text-sky-500" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-slate-50/80 dark:bg-slate-950 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100/80 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Năng Lực Chuyên Môn
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Skills & Tech Stack
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Các công nghệ và công cụ mình làm việc hàng ngày để phát triển ứng dụng web.
          </p>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {profileData.skillGroups.map((group, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-sky-300 dark:hover:border-sky-700 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header of Card */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all">
                    {getCategoryIcon(group.iconName)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                  {group.description}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-sky-50/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-sky-100/80 dark:border-slate-700/80 hover:bg-sky-100 hover:text-sky-700 dark:hover:bg-sky-950 dark:hover:text-sky-300 hover:border-sky-300 transition-all cursor-default"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-sky-500" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="w-full h-1 bg-gradient-to-r from-sky-400 to-sky-600 rounded-full mt-6 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
