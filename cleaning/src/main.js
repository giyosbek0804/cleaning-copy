let nav = document.querySelector("nav");
let ul = nav.querySelector("ul");
let hamburger = nav.querySelector(".hamburger");

hamburger.addEventListener("click", () => {
    ul.classList.toggle("show");
})

function item(button, child, reveal) {
    button.addEventListener("mouseover", () => {
        child.style.transform = "translateY(-30px) rotateX(90deg)";
        reveal.style.transform = "translateY(26%)";
    })
    button.addEventListener("mouseleave", () => {
        child.style.transform = "translateY(0px) rotateX(0deg)";
        reveal.style.transform = "translateY(200%)";
    })
}
let button = document.querySelector(".flip");
let child = button.querySelector(".exit");
let reveal = button.querySelector(".reveal")
item(button, child, reveal);

let li = document.querySelectorAll("nav li");
li.forEach(e => {
    let main = e.querySelector(".exit");
    let animate = e.querySelector(".reveal");
    e.addEventListener("mouseover", () => {
        main.style.transform = "translateY(-30px) rotateX(90deg)";
        animate.style.transform = "translateY(0%)";
    })
    e.addEventListener("mouseleave", () => {
        main.style.transform = "translateY(0px) rotateX(0deg)";
        animate.style.transform = "translateY(80%)";
    })
})

const bg = document.querySelector(".hero-bg-img");
let text = document.querySelector(".describe");
let h1 = document.querySelector(".hero h1");
h1.style.transform = " rotateX(-80deg)";
text.style.transform = "scale(.75)";
bg.style.transform = "scale(1.5)";
nav.style.opacity = "0";
document.addEventListener("DOMContentLoaded", () => {
    // trigger animation AFTER first paint
    requestAnimationFrame(() => {
        bg.style.transform = "scale(1)";
        nav.style.opacity = "1";
        h1.style.transform = " rotateX(0deg)";
        text.style.transform = "scale(1)";
    });
});