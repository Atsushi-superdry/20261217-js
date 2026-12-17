const headings = document.querySelectorAll(".heading");





const onScroll = () => {
    const windowHeight = window.innerHeight;

    headings.forEach((heading) => {
        const rect =
        heading.getBoundingClientRect();

        if(rect.bottom < 0 || rect.top > windowHeight) {
            return;
        }


        const totalScroll = rect.height + windowHeight;

        const scrolled = windowHeight - rect.top;
        let progress = scrolled / totalScroll;

        if (progress < 0) progress = 0;
        if (progress > 1) progress = 1;

        const offset = progress * 100;


        heading.style.backgroundImage = `
          linear-gradient(
            45deg,
            rgb(216, 80, 145) ${0 - offset}%,
            rgb(180, 132, 218) ${50 - offset}%,
            rgb(255, 176, 92) ${120 - offset}%
          )
        `;
    });
}


onScroll();
window.addEventListener("scroll", onScroll);