
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let index = 0;

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.remove("active");
    if (idx === i) slide.classList.add("active");
  });
}

next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});
prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});


setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 5000);



const partnerSlides = document.querySelectorAll(".partner-slide");
const prevPartner = document.querySelector(".partner-prev");
const nextPartner = document.querySelector(".partner-next");
let partnerIndex = 0;

function showPartnerSlide(i) {
  partnerSlides.forEach((slide, idx) => {
    slide.classList.remove("active");
    if (idx === i) slide.classList.add("active");
  });
}

nextPartner.addEventListener("click", () => {
  partnerIndex = (partnerIndex + 1) % partnerSlides.length;
  showPartnerSlide(partnerIndex);
});
prevPartner.addEventListener("click", () => {
  partnerIndex = (partnerIndex - 1 + partnerSlides.length) % partnerSlides.length;
  showPartnerSlide(partnerIndex);
});


setInterval(() => {
  partnerIndex = (partnerIndex + 1) % partnerSlides.length;
  showPartnerSlide(partnerIndex);
}, 4000);
