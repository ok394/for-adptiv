'use strict';



/**
 * add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * NAVBAR TOGGLE FOR MOBILE
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);



/**
 * HEADER
 * active header when window scroll down to 100px
 */

const header = document.querySelector("[data-header]");

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});



/**
 * SCROLL REVEAL
 */

const revealElements = document.querySelectorAll("[data-reveal]");
const revealDelayElements = document.querySelectorAll("[data-reveal-delay]");

const reveal = function () {
  for (let i = 0, len = revealElements.length; i < len; i++) {
    if (revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.2) {
      revealElements[i].classList.add("revealed");
    }
  }
}

for (let i = 0, len = revealDelayElements.length; i < len; i++) {
  revealDelayElements[i].style.transitionDelay = revealDelayElements[i].dataset.revealDelay;
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);



let sky = document.getElementById('sky');
let sun = document.getElementById('sun');
let moon = document.getElementById('moon');
let rain = document.getElementById('rain');
let snow = document.getElementById('snow');
let clouds = document.querySelectorAll('.cloud');


function setTime(time) {
if (time === 'morning') {
sky.style.background = "linear-gradient(#FFEEAD, #B3E5FC)";
sun.style.top = "10%";
sun.style.left = "15%";
sun.style.opacity = 1;
moon.style.opacity = 0;
}
if (time === 'day') {
sky.style.background = "linear-gradient(#87CEFA, #E0F6FF)";
sun.style.top = "5%";
sun.style.left = "50%";
sun.style.opacity = 1;
moon.style.opacity = 0;
}
if (time === 'evening') {
sky.style.background = "linear-gradient(#FF7E5F, #FEB47B)";
sun.style.top = "15%";
sun.style.left = "70%";
sun.style.opacity = 1;
moon.style.opacity = 0;
}
if (time === 'night') {
sky.style.background = "linear-gradient(#0D1B2A, #1B263B)";
sun.style.opacity = 0;
moon.style.opacity = 1;
}
}


function setWeather(type) {
clouds.forEach(c => c.style.opacity = 0);
rain.style.opacity = 0;
snow.style.opacity = 0;


if (type === 'clear') return;


if (type === 'clouds') {
clouds.forEach(c => c.style.opacity = 1);
}
if (type === 'rain') {
rain.style.opacity = 1;
clouds.forEach(c => c.style.opacity = 1);
}
if (type === 'snow') {
snow.style.opacity = 1;
clouds.forEach(c => c.style.opacity = 1);
}
}



