// ページ内の .fade-in を全て取得
const fadeInElements = document.querySelectorAll('.fade-in');
const options = {
    root: null, 
    rootMargin: '0px', 
    threshold: 0.1 
};

const callback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
};

const observer = new IntersectionObserver(callback, options);
fadeInElements.forEach(el => observer.observe(el));