import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { GitBranch, Star, GitPullRequest } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

const stats = [
  { icon: FiGithub, label: 'Repositories', value: '30+' },
  { icon: GitBranch, label: 'Commits', value: '500+' },
  { icon: Star, label: 'Stars', value: '50+' },
  { icon: GitPullRequest, label: 'Pull Requests', value: '40+' },
];

const languages = [
  { name: 'Python', percentage: 45, color: '#3572A5' },
  { name: 'TypeScript', percentage: 20, color: '#3178C6' },
  { name: 'JavaScript', percentage: 15, color: '#F7DF1E' },
  { name: 'Jupyter', percentage: 10, color: '#F37626' },
  { name: 'HTML/CSS', percentage: 7, color: '#E34F26' },
  { name: 'Other', percentage: 3, color: '#666666' },
];

export default function GitHubAnalytics() {
  const [contributionIntensities] = useState<number[]>(() => 
    Array.from({ length: 364 }, () => Math.random())
  );

  return (
    <section id="github" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="GitHub Analytics"
          subtitle="My open-source contributions and development activity."
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="glass rounded-2xl p-6 text-center cursor-default"
            >
              <stat.icon size={24} className="text-accent mx-auto mb-3" />
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-text-muted text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Contribution Graph Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FiGithub size={18} className="text-accent" />
              Contribution Activity
            </h3>
            <div className="grid grid-cols-[repeat(52,1fr)] gap-[3px]">
              {contributionIntensities.map((intensity, i) => {
                let bg = 'bg-white/5';
                if (intensity > 0.8) bg = 'bg-accent';
                else if (intensity > 0.6) bg = 'bg-accent/60';
                else if (intensity > 0.4) bg = 'bg-accent/30';
                else if (intensity > 0.25) bg = 'bg-accent/15';
                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-[2px] ${bg}`}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-end gap-1 mt-3">
              <span className="text-xs text-text-muted mr-1">Less</span>
              <div className="w-3 h-3 rounded-[2px] bg-white/5" />
              <div className="w-3 h-3 rounded-[2px] bg-accent/15" />
              <div className="w-3 h-3 rounded-[2px] bg-accent/30" />
              <div className="w-3 h-3 rounded-[2px] bg-accent/60" />
              <div className="w-3 h-3 rounded-[2px] bg-accent" />
              <span className="text-xs text-text-muted ml-1">More</span>
            </div>
          </motion.div>

          {/* Language Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              <GitBranch size={18} className="text-accent" />
              Language Breakdown
            </h3>

            <div className="space-y-4">
              {languages.map((lang, i) => (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-sm">{lang.name}</span>
                    </div>
                    <span className="text-sm text-text-muted font-mono">
                      {lang.percentage}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/haaroon"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-sm font-medium text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-300"
          >
            <FiGithub size={16} />
            View Full GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
