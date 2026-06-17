import SectionHeading from '../ui/SectionHeading';
import TimelineItem from '../ui/TimelineItem';
import { experiences } from '../../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey through AI, machine learning, and software engineering."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="timeline-line" />

          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} item={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
