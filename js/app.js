// js/app.js

const router = window.App.router;
const renderHomePage = window.App.renderHomePage;
const renderAdoptionPage = window.App.renderAdoptionPage;
const renderShelterPage = window.App.renderShelterPage;
const renderVolunteerPage = window.App.renderVolunteerPage;
const renderEducationPage = window.App.renderEducationPage;
const renderAdminPage = window.App.renderAdminPage;

// Register routes
router.register('#home', renderHomePage);
router.register('#adoption', renderAdoptionPage);
router.register('#shelter', renderShelterPage);
router.register('#volunteer', renderVolunteerPage);
router.register('#laws', renderEducationPage);
router.register('#admin', renderAdminPage);

// Initialize router
router.init();

// Mobile Hamburger Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
    
    // Transform hamburger bar icons
    const spans = menuToggle.querySelectorAll('span');
    if (menuToggle.classList.contains('open')) {
      spans[0].style.transform = 'translateY(8.5px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-8.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
}

// Header scroll effects
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.padding = '5px 0';
    header.style.boxShadow = 'var(--shadow-sm)';
    header.style.background = 'rgba(250, 249, 246, 0.95)';
  } else {
    header.style.padding = '0';
    header.style.boxShadow = 'none';
    header.style.background = 'rgba(250, 249, 246, 0.8)';
  }
});
