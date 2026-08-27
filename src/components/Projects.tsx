import React from 'react';
import { ExternalLink, Github, Layers, Code, Sparkles } from 'lucide-react';
import { profileData } from '../data/profileData';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Dự Án Nổi Bật
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Một số sản phẩm mình đã phát triển nhằm giải quyết các bài toán thực tế.
          </p>
          <div className="w-16 h-1 bg-sky-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profileData.projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-50/70 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-300 dark:hover:border-sky-600 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Project Header Banner / Thumbnail Graphic */}
                <div className="h-44 bg-gradient-to-tr from-sky-500 via-sky-400 to-blue-600 p-6 flex flex-col justify-between relative overflow-hidden">
                  {/* Subtle decorative circles */}
                  <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />
                  <div className="absolute top-2 right-2 opacity-20 text-white">
                    <Layers className="w-24 h-24 stroke-[1]" />
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-white text-xs font-medium w-fit">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Project</span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-sm z-10">
                    {project.title}
                  </h3>
                </div>

                {/* Project Content Body */}
                <div className="p-6 space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed min-h-[72px]">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="pt-2">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Code className="w-3.5 h-3.5 text-sky-500" />
                      <span>Technologies</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-slate-600"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-700/60 mt-4 flex items-center justify-between gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold shadow-sm transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-600 transition-all"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
