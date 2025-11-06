const isMobile = window.innerWidth <= 768;

const observerOptions = {
    threshold: isMobile ? 0.1 : VOID_CONFIG.animations.scrollThreshold,
    rootMargin: isMobile ? '50px' : '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = isMobile ? index * 50 : index * VOID_CONFIG.animations.staggerDelay;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .stat-item').forEach(el => {
    observer.observe(el);
});

const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: isMobile ? 0.05 : 0.1,
    rootMargin: isMobile ? '30px' : '0px'
});

document.querySelectorAll('.gallery-item').forEach(el => {
    galleryObserver.observe(el);
});