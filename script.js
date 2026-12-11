const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  navigation.classList.toggle('open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navigation.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    navigation.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    toggle.focus();
  }
});


// Revela novamente cada texto quando ele volta a entrar na área visível.
// Sem IntersectionObserver, o conteúdo continua visível e utilizável.
if ('IntersectionObserver' in window) {
  const textElements = document.querySelectorAll(
    'main h1, main h2, main h3, main p, main .eyebrow, main .section-index, main .plan-number, main .reel-info small, main .button, main .text-link, main .plan-link, main .faq-list summary, main .gallery-photo figcaption, main .hero-visual figcaption, main .hero-bottom, footer .footer-nav strong, footer .footer-nav a, footer .footer-bottom span, footer .footer-bottom a'
  );
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0, rootMargin: '0px' });

  textElements.forEach((element) => {
    element.classList.add('reveal-text');
    revealObserver.observe(element);
  });
}
