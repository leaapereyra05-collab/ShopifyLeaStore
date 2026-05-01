document.documentElement.classList.add('js-ready');
document.documentElement.style.scrollBehavior = 'smooth';

document.addEventListener('DOMContentLoaded', function () {
  const scrollTriggers = document.querySelectorAll('.scroll-trigger');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
    });

    scrollTriggers.forEach(function (trigger) {
      observer.observe(trigger);
    });
  } else {
    scrollTriggers.forEach(function (trigger) {
      trigger.classList.add('visible');
    });
  }
});
