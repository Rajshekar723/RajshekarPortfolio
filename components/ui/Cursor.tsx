'use client';

import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let animId: number;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const move = () => {
      currentX = lerp(currentX, mouseX, 0.15);
      currentY = lerp(currentY, mouseY, 0.15);
      if (cursor) {
        cursor.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      }
      animId = requestAnimationFrame(move);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseEnterInteractive = () => cursor?.classList.add('cursor--large');
    const onMouseLeaveInteractive = () => cursor?.classList.remove('cursor--large');
    const onMouseLeaveWindow = () => cursor?.classList.add('cursor--hidden');
    const onMouseEnterWindow = () => cursor?.classList.remove('cursor--hidden');

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.addEventListener('mouseenter', onMouseEnterWindow);

    const interactives = document.querySelectorAll('a, button, [data-cursor-grow]');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });

    move();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseenter', onMouseEnterWindow);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <div ref={cursorRef} className="cursor hidden md:block" aria-hidden />;
}
