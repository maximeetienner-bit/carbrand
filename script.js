// Smooth scroll pour les liens du menu
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Fade-in pour chaque section quand visible
const sections = document.querySelectorAll('.hero');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.querySelector('.content').classList.add('fade-in');
        }
    });
}, { threshold: 0.3 });

sections.forEach(section => observer.observe(section));