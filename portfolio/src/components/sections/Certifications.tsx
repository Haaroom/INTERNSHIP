import SectionHeading from '../ui/SectionHeading';
import CertCard from '../ui/CertCard';
import { certifications } from '../../data/certifications';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications validating my expertise in AI, ML, and software development."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
