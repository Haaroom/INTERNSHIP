import { Quote } from 'lucide-react';
import type { Testimonial } from '../../data/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="glass rounded-2xl p-8 h-full flex flex-col">
      <Quote size={24} className="text-accent/40 mb-4 shrink-0" />
      <p className="text-text-secondary text-base leading-relaxed flex-1 italic">
        "{testimonial.content}"
      </p>
      <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/30 to-accent/5 flex items-center justify-center text-accent font-bold text-lg">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-sm">{testimonial.name}</h4>
          <p className="text-text-muted text-xs">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}
