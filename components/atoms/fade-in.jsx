import { useEffect, useRef, useState } from 'react';

/**
 * FadeIn
 * Wrap any content to animate it with a fade-in + slight slide-up when it
 * first enters the viewport. Uses IntersectionObserver.
 *
 * Props:
 * - className: optional extra class names on wrapper
 * - delay: optional ms delay before animating
 * - as: optional element tag, default 'div'
 */
export default function FadeIn({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`fade-in-base ${visible ? 'fade-in-show' : ''} ${className}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
