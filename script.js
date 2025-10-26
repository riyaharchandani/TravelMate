// Wait for the DOM to be ready
document.addEventListener("DOMContentLoaded", () => {
  // Navbar Menu
  const bars = document.querySelector(".bar");
  const close = document.querySelector(".close");
  const menu = document.querySelector(".menu");

  if (bars && close && menu) {
    bars.addEventListener("click", () => {
      menu.classList.add("active");
      gsap.from(".menu", { opacity: 0, duration: 0.3 });
      gsap.from(".menu ul", { opacity: 0, x: -300 });
    });

    close.addEventListener("click", () => {
      menu.classList.remove("active");
    });
  }

  // GSAP Animations
  function animateContent(selector) {
    gsap.to(selector, {
      y: 30,
      duration: 0.6,
      opacity: 1,
      delay: 0.2,
      stagger: 0.2,
      ease: "power2.out",
    });
  }

  function scrollTriggerAnimation(triggerSelector, boxSelectors) {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: triggerSelector,
        start: "top 50%",
        end: "bottom 90%",
        scrub: 1,
      },
    });
    boxSelectors.forEach((boxSelector) => {
      timeline.to(boxSelector, { y: 0, duration: 1, opacity: 1 });
    });
  }

  function swipeAnimation(triggerSelector, boxSelectors) {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: triggerSelector,
        start: "top 50%",
        end: "bottom 100%",
        scrub: 3,
      },
    });
    boxSelectors.forEach((boxSelector) => {
      timeline.to(boxSelector, { x: 0, duration: 1, opacity: 1 });
    });
  }

  function galleryAnimation(triggerSelector, boxSelectors) {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: triggerSelector,
        start: "top 100%",
        end: "bottom 100%",
        scrub: 1,
      },
    });
    boxSelectors.forEach((boxSelector) => {
      timeline.to(boxSelector, { y: 0, opacity: 1, duration: 1 });
    });
  }

  // Trigger animations
  animateContent(".home .content h5, .home .content h1, .home .content p, .home .content .search");
  scrollTriggerAnimation(".travel", [".travel .box1", ".travel .box2", ".travel .box3"]);
  scrollTriggerAnimation(".feedback .container", [".feedback .label", ".feedback .heading", ".feedback .paragraph"]);
  scrollTriggerAnimation(".article", [".article .label", ".article .heading"]);
  swipeAnimation(".destinations", [".destinations .heading", ".destinations .content"]);
  swipeAnimation(".article", [".article .latest-article", ".article .box1", ".article .box2", ".article .box3", ".article .box4"]);
  galleryAnimation(".destinations .gallery", [".destinations .gallery .box1", ".destinations .gallery .box2", ".destinations .gallery .box3", ".destinations .gallery .box4", ".destinations .gallery .box5"]);
  galleryAnimation(".featured .gallery", [".featured .gallery .box1", ".featured .gallery .box2", ".featured .gallery .box3", ".featured .gallery .box4"]);
  galleryAnimation(".feedback .voices", [".feedback .voices .box1", ".feedback .voices .box2", ".feedback .voices .box3", ".feedback .voices .box4", ".feedback .voices .box5", ".feedback .voices .box6"]);

  // Signup/Login Modal Logic
  const signupModal = document.querySelector(".signup-modal");
  const loginModal = document.querySelector(".login-modal");
  const signupLink = document.querySelector(".signup-login a:first-child");
  const loginLink = document.querySelector(".signup-login a:last-child");
  const closeModalBtns = document.querySelectorAll(".close-modal");
  const toLoginLink = document.querySelector("#toLogin");
  const toSignupLink = document.querySelector("#toSignup");

  if (signupLink && loginLink && signupModal && loginModal) {
    signupLink.addEventListener("click", (e) => {
      e.preventDefault();
      signupModal.style.display = "flex";
      loginModal.style.display = "none";
    });

    loginLink.addEventListener("click", (e) => {
      e.preventDefault();
      loginModal.style.display = "flex";
      signupModal.style.display = "none";
    });
  }

  if (closeModalBtns) {
    closeModalBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        signupModal.style.display = "none";
        loginModal.style.display = "none";
      });
    });
  }

  if (toLoginLink && toSignupLink) {
    toLoginLink.addEventListener("click", (e) => {
      e.preventDefault();
      signupModal.style.display = "none";
      loginModal.style.display = "flex";
    });

    toSignupLink.addEventListener("click", (e) => {
      e.preventDefault();
      loginModal.style.display = "none";
      signupModal.style.display = "flex";
    });
  }

  // Close modal on outside click
  window.addEventListener("click", (e) => {
    if (e.target === signupModal) signupModal.style.display = "none";
    if (e.target === loginModal) loginModal.style.display = "none";
  });

  // Handle signup form submission (for demo)
  const signupForm = document.querySelector("#signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Sign-up successful! (This is a demo; no data is stored.)");
      signupModal.style.display = "none";
      signupForm.reset();
    });
  }

  // Handle login form submission (for demo)
  const loginForm = document.querySelector("#loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Login successful! (This is a demo; no data is stored.)");
      loginModal.style.display = "none";
      loginForm.reset();
    });
  }
});
