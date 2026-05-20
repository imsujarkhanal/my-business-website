// Valid page names
const validPages = ['home', 'about', 'services', 'blog', 'contact', '404'];

// Load page content dynamically
function loadPage(pageName) {
  // Validate page name
  if (!validPages.includes(pageName)) {
    pageName = '404';
  }

  const pageContent = document.getElementById('pageContent');
  const filePath = `pages/${pageName}.html`;

  fetch(filePath)
    .then(response => {
      if (!response.ok) {
        throw new Error('Page not found');
      }
      return response.text();
    })
    .then(data => {
      pageContent.innerHTML = data;
      // Close mobile menu after navigation
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const toggleBtn = document.querySelector('.navbar-toggler');
        toggleBtn.click();
      }
      updateActiveLink(pageName);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
    .catch(error => {
      console.error('Error loading page:', error);
      pageContent.innerHTML = '<p>Error loading page. Please try again.</p>';
    });
}

// Update URL hash without reloading
function updateURL(pageName) {
  // Validate page name before updating URL
  if (!validPages.includes(pageName)) {
    pageName = '404';
  }
  window.location.hash = pageName;
}

// Get current page from URL hash
function getCurrentPage() {
  const hash = window.location.hash.slice(1); // Remove # from hash
  return hash || 'home'; // Default to home if no hash
}

// Update active navlink styling
function updateActiveLink(pageName) {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  // Find and activate the corresponding link (don't activate 404)
  if (pageName !== '404') {
    const activeLink = document.querySelector(`a[data-page="${pageName}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }
  }
}

// Add click handlers to navlinks when navbar is loaded
function setupNavigation() {
  const navLinks = document.querySelectorAll('[data-page]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const pageName = this.getAttribute('data-page');
      updateURL(pageName);
      loadPage(pageName);
    });
  });
}

// Handle browser back/forward buttons
window.addEventListener('hashchange', function() {
  const currentPage = getCurrentPage();
  // Validate the page and load it (will show 404 if invalid)
  loadPage(currentPage);
});

// Wait for navbar to load, then setup navigation
document.addEventListener('DOMContentLoaded', function() {
  // Get the current page from URL or default to home
  const currentPage = getCurrentPage();
  
  // Load the page
  loadPage(currentPage);
  
  // Setup navigation after a short delay to ensure navbar is loaded
  setTimeout(setupNavigation, 100);
  
  // Keep checking for navbar and setup navigation
  const checkNavbar = setInterval(() => {
    const navLinks = document.querySelectorAll('[data-page]');
    if (navLinks.length > 0) {
      clearInterval(checkNavbar);
      setupNavigation();
    }
  }, 500);
});

// Scroll to top button
document.addEventListener('click', function(e) {
  if (e.target && e.target.id === 'scrollTopBtn') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
});