import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import TechCard from '../ui/TechCard';
import { skillCategories } from '../../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="A comprehensive toolkit spanning AI/ML, software engineering, and modern development."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-accent text-[#0A0A0A]'
                : 'glass text-text-secondary hover:text-text-primary'
            }`}
          >
            All
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-accent text-[#0A0A0A]'
                  : 'glass text-text-secondary hover:text-text-primary'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Categories */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-10"
          >
            {filtered.map((category) => (
              <div key={category.id}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 mb-5"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  </div>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                  <span className="text-xs text-text-muted font-mono ml-auto">
                    {category.skills.length} skills
                  </span>
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {category.skills.map((skill, i) => (
                    <TechCard
                      key={skill.name}
                      name={skill.name}
                      index={i}
                      color={category.color}
                    />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Skill Network Visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 glass rounded-2xl p-8 text-center"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 rounded-full text-sm font-medium cursor-default"
                style={{
                  backgroundColor: `${cat.color}15`,
                  color: cat.color,
                  border: `1px solid ${cat.color}30`,
                }}
              >
                {cat.title}
              </motion.div>
            ))}
          </div>
          <p className="text-text-muted text-xs mt-6 font-mono">
            {skillCategories.reduce((acc, c) => acc + c.skills.length, 0)}+ technologies across{' '}
            {skillCategories.length} domains
          </p>
        </motion.div>
      </div>
    </section>
  );
}
