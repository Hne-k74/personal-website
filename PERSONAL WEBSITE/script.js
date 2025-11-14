// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Dynamic background slideshow
const images = document.querySelectorAll('.bg-image');
let currentIndex = 0;

function nextSlide() {
    // Fade out current
    images[currentIndex].classList.remove('active');
    
    // Next index
    currentIndex = (currentIndex + 1) % images.length;
    
    // Fade in next
    setTimeout(() => {
        images[currentIndex].classList.add('active');
    }, 750); // Half of transition time
}

// Start slideshow
setInterval(nextSlide, 6000); // Change every 6 seconds

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.7)';
    }
});