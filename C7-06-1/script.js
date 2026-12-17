const sectionColors = {
    section1: "#fff4dd",
    section2: "#ffc078",
    section3: "#f5b7d7"
};



const sections = document.querySelectorAll("section");



const options = {
    threshold: 0.5
};



const callback = (entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting){
            const color = sectionColors[entry.target.id];
            document.body.style.backgroundColor = color;
        }
    });
};


const observer = new IntersectionObserver(callback, options);
sections.forEach((section) => observer.observe(section));