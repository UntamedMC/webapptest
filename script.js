document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav       = document.querySelector('.nav');

  if (!navToggle || !nav) return;

  navToggle.addEventListener('click', () => {
    const visible = nav.getAttribute('data-visible') === 'true';

    // toggle nav visibility (existing behavior)
    nav.setAttribute('data-visible', !visible);
    navToggle.setAttribute('aria-expanded', !visible);

    // toggle visual state on the button (animate to X)
    navToggle.classList.toggle('open');
  });
});
