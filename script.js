// Interactive functionality for the sample website

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function () {
  // Add smooth scrolling to all anchor links
  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add scroll effect to navbar
  window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
      header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
      header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
  });

  console.log('🚀 Web Development Environment loaded successfully!');
  console.log('📝 VSCode extensions:', [
    'Live Server',
    'Prettier',
    'ESLint',
    'Auto Rename Tag',
    'GitHub Pull Requests',
    'HTML CSS Support'
  ]);
});

// Function to show features section
function showFeatures() {
  const featuresSection = document.getElementById('features');
  featuresSection.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
  
  // Add a visual effect to feature cards
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s both`;
    }, 100);
  });
}

// Function to open GitHub (placeholder)
function openGitHub() {
  const repoUrl = 'https://github.com/dillmantis'; // Replace with actual repo
  window.open(repoUrl, '_blank');
}

// Add interactive hover effects
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.feature-card, .tool-item');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
});

// Development environment status
const devEnvironment = {
  tools: {
    vscode: '✅ Installed with CLI access',
    github_cli: '✅ Installed and authenticated',
    live_server: '✅ Available globally',
    prettier: '✅ Available globally',
    eslint: '✅ Available globally'
  },
  extensions: {
    live_server: '✅ Live Server extension',
    prettier: '✅ Prettier extension',
    eslint: '✅ ESLint extension',
    auto_rename: '✅ Auto Rename Tag',
    github_pr: '✅ GitHub Pull Requests',
    html_css: '✅ HTML CSS Support'
  },
  features: {
    cicd: '✅ GitHub Actions workflow ready',
    wysiwyg: '✅ Live preview with hot reload',
    linting: '✅ Code quality checks',
    formatting: '✅ Automatic code formatting'
  }
};

console.table(devEnvironment.tools);
console.table(devEnvironment.extensions);
console.table(devEnvironment.features);
