import { useTypewriter } from '../../hooks/useTypewriter';
import { TYPEWRITER_WORDS } from '../../utils/constants';

export default function TypewriterEffect() {
  const { text } = useTypewriter({
    words: [...TYPEWRITER_WORDS],
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseTime: 2500,
  });

  return (
    <span className="inline-flex items-center">
      <span className="text-accent">{text}</span>
      <span className="typewriter-cursor" />
    </span>
  );
}
