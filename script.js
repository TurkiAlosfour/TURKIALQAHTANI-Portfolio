// script.js

// REVEAL ANIMATION

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add('active');

    }

  });

},{
  threshold:0.15
});

reveals.forEach(section => {

  observer.observe(section);

});


// MOBILE NAVIGATION

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  nav.classList.toggle("show");
});