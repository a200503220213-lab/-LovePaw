// js/router.js

window.App = window.App || {};

class Router {
  constructor() {
    this.routes = {};
    this.defaultRoute = '#home';
    this.appContainer = null;
  }

  init() {
    this.appContainer = document.getElementById('app-content');
    window.addEventListener('hashchange', () => this.handleRouting());
    this.handleRouting();
  }

  register(hash, renderFunction) {
    this.routes[hash] = renderFunction;
  }

  async handleRouting() {
    let hash = window.location.hash || this.defaultRoute;
    
    // If the hash has parameters like #adoption?id=a1, extract the route base
    const baseHash = hash.split('?')[0];
    
    const render = this.routes[baseHash];
    if (!render) {
      // Fallback to default
      window.location.hash = this.defaultRoute;
      return;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu if open
    const navLinks = document.getElementById('nav-links');
    if (navLinks && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      const menuToggle = document.querySelector('.menu-toggle');
      if (menuToggle) menuToggle.classList.remove('open');
    }

    // Update active state in nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      if (link.getAttribute('href') === baseHash) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    if (this.appContainer) {
      // Fade out transition
      this.appContainer.classList.add('page-transitioning');
      
      // Wait for fade-out animation to complete (approx 150ms)
      await new Promise(resolve => setTimeout(resolve, 150));
      
      // Clear container and render new page
      this.appContainer.innerHTML = '';
      
      // Extract query parameters if any
      const queryParams = {};
      if (hash.includes('?')) {
        const queryString = hash.split('?')[1];
        const pairs = queryString.split('&');
        for (const pair of pairs) {
          const [key, value] = pair.split('=');
          queryParams[decodeURIComponent(key)] = decodeURIComponent(value);
        }
      }
      
      // Render components
      this.appContainer.appendChild(render(queryParams));
      
      // Fade in
      this.appContainer.classList.remove('page-transitioning');
      this.appContainer.classList.add('page-entered');
      
      // Clean up enter class after animation finishes
      setTimeout(() => {
        this.appContainer.classList.remove('page-entered');
      }, 300);
    }
  }
}

window.App.router = new Router();
