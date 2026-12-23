const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Old Mill Services - Quote Request');
  const body = encodeURIComponent(
`Hello Old Mill Services,

Name: ${form.get('name')}
Email: ${form.get('email')}
Phone: ${form.get('phone') || 'Not provided'}
Town / ZIP: ${form.get('location') || 'Not provided'}
Service: ${form.get('service') || 'Not specified'}

Project details:
${form.get('details')}

Thank you.`
  );
  document.getElementById('form-note').textContent =
    'Your email app should open with the message ready. Review it and press Send to submit your inquiry.';
  window.location.href = `mailto:djp52@proton.me?subject=${subject}&body=${body}`;
});
