// Contact form
async function submitForm() {
  const btn = document.getElementById('formBtn');
  const status = document.getElementById('formStatus');
  const name = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const message = document.getElementById('formMessage').value.trim();

  if (!name || !email || !message) {
    status.style.display = 'block';
    status.style.color = '#f47bab';
    status.textContent = '! please fill in all fields';
    return;
  }

  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const res = await fetch('https://formspree.io/f/mdajjlqw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    });

    status.style.display = 'block';
    if (res.ok) {
      status.style.color = '#6dd8d2';
      status.textContent = '✓ message sent successfully!';
      document.getElementById('formName').value = '';
      document.getElementById('formEmail').value = '';
      document.getElementById('formMessage').value = '';
      btn.textContent = 'Sent!';
    } else {
      status.style.color = '#f47bab';
      status.textContent = '! something went wrong, try again';
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }
  } catch (e) {
    status.style.color = '#f47bab';
    status.textContent = '! network error, try again';
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }
}

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Typewriter
const roles = ['CE Student', 'AI Enthusiast', 'Python Developer', 'Future AI Specialist'];
let roleIndex = 0, charIndex = 0, deleting = false;
const tw = document.getElementById('typewriter');

function type() {
  const current = roles[roleIndex];
  if (deleting) {
    tw.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(type, 500); return; }
  } else {
    tw.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) { deleting = true; setTimeout(type, 1800); return; }
  }
  setTimeout(type, deleting ? 60 : 90);
}
setTimeout(type, 1200);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Project filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const match = filter === 'all' || card.dataset.tags.includes(filter);
      card.style.display = match ? 'block' : 'none';
    });
  });
});
