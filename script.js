// Toggle menu
const menu = document.querySelector('#menu-bars');
const navbar = document.querySelector('.navbar');

if (menu && navbar) {
  menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
  };
}

// Scroll spy
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header .navbar a');

window.onscroll = () => {
  if (menu) menu.classList.remove('fa-times');
  if (navbar) navbar.classList.remove('active');

  sections.forEach((sec) => {
    const top = window.scrollY;
    const height = sec.offsetHeight;
    const offset = sec.offsetTop - 150;
    const id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => link.classList.remove('active'));
      const activeLink = document.querySelector(`header .navbar a[href*="${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
};

// Search form toggle
const searchIcon = document.querySelector('#search-icon');
const searchForm = document.querySelector('#search-form');
const closeSearch = document.querySelector('#close');

if (searchIcon && searchForm) {
  searchIcon.onclick = () => {
    searchForm.classList.toggle('active');
  };
}

if (closeSearch && searchForm) {
  closeSearch.onclick = () => {
    searchForm.classList.remove('active');
  };
}

// Home slider
new Swiper('.home-slider', {
  spaceBetween: 150,
  centeredSlides: true,
  autoplay: {
    delay: 10000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  loop: true,
});

// Review slider
new Swiper('.review-slider', {
  spaceBetween: 20,
  centeredSlides: true,
  autoplay: {
    delay: 7500,
    disableOnInteraction: false,
  },
  loop: true,
  breakpoints: {
    0: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// Loader
function loader() {
  const loaderContainer = document.querySelector('.loader-container');
  if (loaderContainer) loaderContainer.classList.add('fade-out');
}

function fadeOut() {
  setTimeout(loader, 3000);
}

window.onload = fadeOut;
