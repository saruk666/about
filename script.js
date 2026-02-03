const typingEl = document.querySelector(".typing");

if (typingEl) {
  const phrases = typingEl.dataset.phrases.split(",");
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const current = phrases[phraseIndex];
    const visible = current.slice(0, charIndex);
    typingEl.textContent = visible;

    if (!isDeleting && charIndex < current.length) {
      charIndex += 1;
      setTimeout(type, 80);
      return;
    }

    if (isDeleting && charIndex > 0) {
      charIndex -= 1;
      setTimeout(type, 40);
      return;
    }

    if (!isDeleting) {
      isDeleting = true;
      setTimeout(type, 1200);
      return;
    }

    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(type, 400);
  };

  type();
}

const hero = document.querySelector(".hero");
const orbs = document.querySelectorAll(".orb");

if (hero && orbs.length) {
  hero.addEventListener("mousemove", (event) => {
    const { innerWidth, innerHeight } = window;
    const moveX = (event.clientX / innerWidth - 0.5) * 20;
    const moveY = (event.clientY / innerHeight - 0.5) * 20;

    orbs.forEach((orb, index) => {
      const depth = (index + 1) * 6;
      orb.style.transform = `translate3d(${moveX / depth}px, ${moveY / depth}px, 0)`;
    });
  });
}
