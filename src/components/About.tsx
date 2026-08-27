import React from 'react';
import { GraduationCap, Code2, MapPin, Rocket, UserCheck } from 'lucide-react';
import { profileData } from '../data/profileData';

export const About: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-sky-500" />;
      case 'Code2':
        return <Code2 className="w-6 h-6 text-sky-500" />;
      case 'MapPin':
        return <MapPin className="w-6 h-6 text-sky-500" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-sky-500" />;
      default:
        return <UserCheck className="w-6 h-6 text-sky-500" />;
    }
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Giới Thiệu
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Description */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              Xây dựng giải pháp web toàn diện từ <span className="text-sky-600 dark:text-sky-400">Frontend</span> tới <span className="text-sky-600 dark:text-sky-400">Backend</span>
            </h3>
            
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              {profileData.aboutMe}
            </p>

            <div className="p-4 rounded-xl bg-sky-50/80 dark:bg-slate-800/80 border border-sky-100 dark:border-slate-700">
              <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                "Mục tiêu của mình luôn là đem lại những sản phẩm web có hiệu năng tối ưu, giao diện đẹp mắt, thân thiện với người dùng và có khả năng mở rộng tốt."
              </p>
            </div>
          </div>

          {/* Quick Fact Cards (2x2 Grid) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileData.quickFacts.map((fact, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-100 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-sky-300 dark:hover:border-sky-600 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-slate-700 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-sky-100 dark:group-hover:bg-sky-950 transition-all">
                  {getIcon(fact.icon)}
                </div>
                <div className="text-xs text-slate-400 dark:text-slate-400 font-medium">
                  {fact.label}
                </div>
                <div className="text-base font-bold text-slate-800 dark:text-white mt-0.5">
                  {fact.text}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
