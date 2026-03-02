gsap.registerPlugin(ScrollTrigger);

// Initial Load Animation
gsap.from(".headline", {
  y: 50,
  opacity: 0,
  duration: 1
});

gsap.from(".stat", {
  y: 30,
  opacity: 0,
  duration: 1,
  stagger: 0.3
});

// Scroll Based Animation
gsap.to(".image-container img", {
  y: 250,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1
  }
});