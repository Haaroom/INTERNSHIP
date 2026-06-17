import React, { useRef, type MouseEvent } from 'react';

interface RippleButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export default function RippleButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  type = 'button',
}: RippleButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleRipple = (e: MouseEvent) => {
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    el.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  };

  const baseClasses =
    'ripple-container relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 cursor-pointer';

  const variantClasses = {
    primary:
      'bg-accent text-[#0A0A0A] hover:shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:scale-105',
    secondary:
      'border border-border-hover text-accent hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] hover:scale-105',
    ghost:
      'text-text-secondary hover:text-text-primary hover:bg-white/5',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={combinedClasses}
        onClick={handleRipple}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      type={type}
      className={combinedClasses}
      onClick={(e) => {
        handleRipple(e);
        onClick?.();
      }}
    >
      {children}
    </button>
  );
}
