import { Mail, Heart } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SOCIAL_LINKS } from '../../utils/constants';

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-text-secondary text-sm flex items-center gap-1 justify-center md:justify-start">
              Designed & Built with <Heart size={14} className="text-accent" /> by{' '}
              <span className="text-text-primary font-semibold">Haaroon</span>
            </p>
            <p className="text-text-muted text-xs mt-1">
              AI Engineer · Machine Learning Engineer · Full Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary hover:text-accent hover:bg-accent/10 transition-all duration-300"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary hover:text-accent hover:bg-accent/10 transition-all duration-300"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary hover:text-accent hover:bg-accent/10 transition-all duration-300"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} Haaroon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
