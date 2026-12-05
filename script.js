// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Product filters
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));

    productCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !matches);
    });
  });
});

// Make every product card an enquiry link without changing its design.
// Name the selected product, and include its brand only if listed.
const WHATSAPP_NUMBER = '27603124739';

productCards.forEach((card) => {
  const title = card.querySelector('.product-info h3')?.textContent.trim();
  if (!title) return;

  const brand = card.querySelector('.product-tag:not([data-collection])')?.textContent.trim();
  const product = brand ? `${title} from ${brand}` : title;
  const message = `Hello, I am interested in ${product}. Please send me more information, pricing and availability.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  card.classList.add('product-card-clickable');
  card.setAttribute('role', 'link');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Enquire about ${title} on WhatsApp`);

  // Add a clear action while retaining the supplied card layout.
  const info = card.querySelector('.product-info');
  if (info && !info.querySelector('.product-enquire')) {
    const action = document.createElement('span');
    action.className = 'product-enquire';
    action.textContent = 'Enquire on WhatsApp ↗';
    action.setAttribute('aria-hidden', 'true');
    info.appendChild(action);
  }

  const openWhatsApp = () => window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  card.addEventListener('click', (event) => {
    // Do not hijack clicks on any future buttons or links inside the card.
    if (event.target.closest('a, button')) return;
    openWhatsApp();
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openWhatsApp();
    }
  });
});

// Footer year
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
