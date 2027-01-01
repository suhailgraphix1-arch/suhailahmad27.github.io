const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Portfolio enquiry from ' + data.get('name'));
  const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
  window.location.href = 'mailto:?subject=' + subject + '&body=' + body;
});

/* ===== CINEMATIC INTRO CONTROL ===== */

const cinematicIntro = document.getElementById("cinematicIntro");

if (cinematicIntro) {
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    cinematicIntro.classList.add("hide-intro");
    document.body.style.overflow = "";

    setTimeout(() => {
      cinematicIntro.remove();
    }, 850);

  }, 3200);
}
/* ===== SCROLL & NAVIGATION REVEAL ===== */

const motionElements = document.querySelectorAll(
  '.about, .services, .work, .skills, .contact, .section-heading, .service-card, .project-card'
);

motionElements.forEach(el => {
  el.classList.add('scroll-motion');
});

const motionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show-motion');
    } else {
      entry.target.classList.remove('show-motion');
    }
  });
}, {
  threshold: 0.12
});

motionElements.forEach(el => {
  motionObserver.observe(el);
});

/* ===== ELECTRIC BLUE MOUSE GLOW ===== */

document.addEventListener('mousemove', (e) => {
  document.documentElement.style.setProperty(
    '--mouse-x', e.clientX + 'px'
  );

  document.documentElement.style.setProperty(
    '--mouse-y', e.clientY + 'px'
  );
});
/* ===== 3D PORTFOLIO CARD TILT ===== */

document.querySelectorAll('.project-card').forEach(card => {

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = (0.5 - (y / rect.height)) * 10;

    card.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });

});
/* ===== SKILL BAR SCROLL ANIMATION ===== */

const skillItems = document.querySelectorAll('.skill-item');

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show-skill');
    } else {
      entry.target.classList.remove('show-skill');
    }
  });
}, {
  threshold: 0.5
});

skillItems.forEach(item => {
  skillObserver.observe(item);
});
/* ===== ACTIVE NAVIGATION ON SCROLL ===== */

const sections = document.querySelectorAll(
  'main section[id]'
);

const navLinks = document.querySelectorAll(
  '.nav a[href^="#"]'
);

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
      });

      const activeLink = document.querySelector(
        `.nav a[href="#${entry.target.id}"]`
      );

      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}, {
  rootMargin: '-35% 0px -55% 0px'
});

sections.forEach(section => {
  navObserver.observe(section);
});
