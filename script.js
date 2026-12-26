const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !expanded);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}));

document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.menu-card').forEach(card => {
      card.classList.toggle('hide', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const reviews = [
  { quote: '“It feels like finding your favourite little corner of the world. The coffee’s wonderful, the people even more so.”', name: 'Maya R.', detail: 'Local regular & oat latte enthusiast', initial: 'M' },
  { quote: '“The kind of place where they remember your order and somehow make your whole morning better.”', name: 'Daniel K.', detail: 'Neighbourhood regular', initial: 'D' },
  { quote: '“Fresh pastries, lovely people, and the best cappuccino around. I always leave happier.”', name: 'Aisha T.', detail: 'Coffee lover & weekend visitor', initial: 'A' }
];
const reviewButtons = document.querySelectorAll('.review-pagination button');
reviewButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const review = reviews[index];
    document.querySelector('.review-quote').textContent = review.quote;
    document.querySelector('.review-name').textContent = review.name;
    document.querySelector('.review-detail').textContent = review.detail;
    document.querySelector('.review-avatar').textContent = review.initial;
    document.querySelector('.review-count').innerHTML = `0${index + 1} <i>/</i> 03`;
    reviewButtons.forEach((item, itemIndex) => {
      item.classList.toggle('current', itemIndex === index);
      item.setAttribute('aria-pressed', String(itemIndex === index));
    });
  });
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector('.submit-label');
  submitButton.disabled = true;
  submitLabel.textContent = 'Sending…';
  formStatus.textContent = '';
  formStatus.classList.remove('error');

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(contactForm)
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || 'Message could not be sent.');
    formStatus.textContent = 'Thanks for reaching out! Your message has been sent.';
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || 'Something went wrong. Please try again.';
    formStatus.classList.add('error');
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = 'Send your message';
  }
});
