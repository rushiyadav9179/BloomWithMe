import { useInView, useReducedMotion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export function useVisibleAnimation() {
  const animationRef = useRef<HTMLElement>(null);
  const visible = useInView(animationRef);
  const reducedMotion = useReducedMotion();
  const [pageVisible, setPageVisible] = useState(
    () => !document.hidden
  );

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);

    return () => {
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return {
    animationRef,
    animationsEnabled: visible && pageVisible && !reducedMotion,
  };
}
