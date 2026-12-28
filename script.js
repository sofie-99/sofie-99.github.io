const links = document.querySelectorAll('nav a[href^="#"]');

function highlight() {
  let current = 'about';
  document.querySelectorAll('main section[id]').forEach(section => {
    if (section.getBoundingClientRect().top <= 120) current = section.id;
  });

  // at the very bottom, pick the last section
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = 'more';
  }

  links.forEach(link => {
    const isLogo = link.querySelector('img');
    link.classList.toggle('active', !isLogo && link.hash === '#' + current);
  });
}

window.addEventListener('scroll', highlight);
highlight();