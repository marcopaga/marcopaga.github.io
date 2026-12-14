(() => {
  const script = document.currentScript;
  const bar = document.querySelector('.fixed-bar');
  let startPosition = 0;

  if (bar) {
    window.addEventListener('scroll', () => {
      const currentPosition = window.scrollY;
      const distance = startPosition - currentPosition;

      if (Math.abs(distance) >= 20) {
        bar.classList.toggle('fixed-bar-hidden', distance < 0);
        startPosition = currentPosition;
      }
    }, { passive: true });
  }

  const trigger = document.getElementById('privateTrigger');
  if (trigger && script && script.hasAttribute('data-private-after')) {
    trigger.addEventListener('click', () => {
      document.querySelectorAll('.private').forEach((element) => {
        element.style.display = getComputedStyle(element).display === 'none' ? 'block' : 'none';
      });
      document.getElementById('privateTriggerText').textContent = script.dataset.privateAfter;
    });
  }
})();
