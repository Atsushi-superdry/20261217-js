const layerBack = document.querySelector(".layer-back");
const layerFront = document.querySelector(".layer-front");



const scrollAc = () => {
    const scrollY = window.scrollY;
    layerBack.style.translate = `0 ${scrollY * 0.4}px`;
    layerFront.style.translate = `0 ${scrollY * 0.8}px`;
}



window.addEventListener("scroll", scrollAc);