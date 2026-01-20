/* ============================================
   MINIMALIST ELEGANCE PORTFOLIO
   JavaScript - Navigation & Interactivity
   ============================================ */

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }

    // Set active nav link based on current page
    setActiveNavLink();
});

// Set Active Navigation Link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation for elements
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe all skill cards and project items
    document.querySelectorAll('.skill-card, .project-item, .link-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', observeElements);

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');

    if (navMenu && navToggle && !navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        navMenu.classList.remove('active');
    }
});

// Prevent default link behavior for placeholder links
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
    });
});

console.log('Portfolio website loaded successfully!');



// For Video Projects showcase - 1st project FWD
const modal = document.getElementById("videoModal");
const video = document.getElementById("projectVideo");
const close = document.getElementsByClassName("close")[0];

// Both triggers: image and button
const triggers = [
  document.getElementById("project1"),
  document.getElementById("viewProjectBtn")
];

triggers.forEach(trigger => {
  trigger.onclick = (e) => {
    e.preventDefault(); // prevent default link behavior
    modal.style.display = "block";
    video.play();
  }
});

// Close modal
close.onclick = () => {
  modal.style.display = "none";
  video.pause();
  video.currentTime = 0;
}

// Close if clicking outside
window.onclick = (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
    video.pause();
    video.currentTime = 0;
  }
}
// Project 3 – UED video project
const modal3 = document.getElementById("videoModal3");
const video3 = document.getElementById("projectVideo3");
const close3 = modal3.getElementsByClassName("close")[0];

const triggers3 = [
  document.getElementById("project3"),
  document.getElementById("viewProjectBtn3")
];

triggers3.forEach(trigger => {
  trigger.onclick = (e) => {
    e.preventDefault();
    
    // Ask user if they want to open YouTube directly, youtube is a bum lol
    const useDirectLink = confirm("Video embedding may not work. Open in YouTube instead?");
    
    if (useDirectLink) {
      // Open video directly on YouTube in new tab :D
      window.open('https://www.youtube.com/watch?v=Qp-CvhlFpiU', '_blank');
    } else {
      // Try to load in modal
      modal3.style.display = "block";
      video3.src = "https://www.youtube-nocookie.com/embed/Qp-CvhlFpiU?rel=0&autoplay=1";
    }
  }
});

close3.onclick = () => {
  modal3.style.display = "none";
  // Stop video playback
  video3.src = "";
}

window.onclick = (e) => {
  if (e.target == modal3) {
    modal3.style.display = "none";
    video3.src = "";
  }
}

