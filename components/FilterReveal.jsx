'use client';

import { useEffect } from 'react';

export default function FilterReveal() {
  useEffect(() => {
    const bar = document.querySelector('.filter-bar');
    if (!bar) return undefined;

    const sticky = bar.closest('.filter-bar-wrap') || bar;
    const content = sticky.nextElementSibling;
    const inputs = document.querySelectorAll('.filter-input');
    const gap = parseFloat(getComputedStyle(sticky).marginBottom);

    // A shorter filtered list can leave the reader below it, so bring its top back under the bar.
    const revealContent = () => {
      const offset = content.getBoundingClientRect().top - (sticky.getBoundingClientRect().bottom + gap);
      if (offset < 0) window.scrollBy({ top: offset });
    };

    inputs.forEach((input) => input.addEventListener('change', revealContent));
    return () => inputs.forEach((input) => input.removeEventListener('change', revealContent));
  }, []);

  return null;
}
