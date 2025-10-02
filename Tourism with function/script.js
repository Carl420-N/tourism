/* ===================== Slider ===================== */
const cards = document.querySelectorAll(".card");
const progressBar = document.querySelector(".progress-bar");
let currentIndex = 0;
let slideInterval;

function showSlide(index) {
  cards.forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });

  const details = cards[index].querySelector(".details");
  if (details) {
    gsap.fromTo(details,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
  }

  gsap.killTweensOf(progressBar);
  gsap.fromTo(progressBar,
    { width: 0 },
    { width: "100%", duration: 4, ease: "linear" }
  );
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % cards.length;
  showSlide(currentIndex);
}

function startSlider() {
  clearInterval(slideInterval);
  showSlide(currentIndex);
  slideInterval = setInterval(nextSlide, 4000);
}

startSlider();

/* ===================== Scroll Animations ===================== */
gsap.utils.toArray("section").forEach((section) => {
  gsap.from(section, {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
    },
  });
});

/* ===================== Gallery Lightbox ===================== */
const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.classList.add("active");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  });
});

lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) {
    lightbox.classList.remove("active");
  }
});
