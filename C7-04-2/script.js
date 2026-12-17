function wrapCharacters(text) {
  let result = "";
  for (let char of text) {
    result += `<span>${char}</span>`;
  }
  return result;
}

const targets = document.querySelectorAll(".target");
targets.forEach((target) => {
  target.innerHTML = wrapCharacters(target.textContent);
});

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const t = entry.target;
      const chars = t.querySelectorAll("span");

      chars.forEach((char) => {
        const delay = Math.floor(Math.random() * 1000);
        setTimeout(() => {
          char.classList.add("is-animated");
        }, delay);
      });

      obs.unobserve(t);
    }
  });
});


targets.forEach((target) => {
  observer.observe(target);
});