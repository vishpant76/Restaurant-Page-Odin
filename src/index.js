// console.log("Hello Webpack");
import "./style.css";
import { createHomepage } from "./homepage.js";
import { displayMenu } from "./menu.js";
import { renderAboutTab } from "./about.js";
import { renderContactPage } from "./contact.js";
createHomepage();
const contentEle = document.getElementById("content");
const homeBtn = document.querySelector(".home-btn");
const menuBtn = document.querySelector(".menu-btn");
const aboutBtn = document.querySelector(".about-btn");
const contactBtn = document.querySelector(".contact-btn");
const navBtns = document.querySelectorAll(".nav-links button");

navBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    navBtns.forEach((nav) => nav.classList.remove("active"));
    this.classList.add("active");
  });
});

homeBtn.addEventListener("click", () => {
  contentEle.textContent = "";
  // contentEle.innerHTML = "";
  createHomepage();
});

menuBtn.addEventListener("click", () => {
  contentEle.textContent = "";
  displayMenu();
});

aboutBtn.addEventListener("click", () => {
  contentEle.textContent = "";
  renderAboutTab();
});

contactBtn.addEventListener("click", () => {
  contentEle.textContent = "";
  renderContactPage();
});
