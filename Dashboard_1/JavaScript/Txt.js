window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    const content = document.getElementById("content");

    loader.classList.add("hidden"); // fade out loader
    setTimeout(() => {
        content.classList.add("show"); // show content
    }, 900000); // match transition duration
}); 

// ========== START LOGO PAGE LOCATION SCRIPTING ==========
const logo = document.getElementById("logo")
.addEventListener("click", ()=>{
    window.location.href = "Index.html";
});
// ========== END LOGO PAGE LOCATION SCRIPTING ==========


// ========== START SIDE BAR FIRST SCRIPTING ==========
const side$bar = document.getElementById("side-bar");
const toggle$on = document.getElementById("toggle-on");
const logo$text = document.querySelector(".logo--text");
const nav$link = document.getElementById("nav--link");
const toggle$bttnn = document.getElementById("toggle-bttnn");
const menu$btn = document.getElementById("menu-btn");
const toggle$of = document.getElementById("toggle-of");

const profile$dox = document.getElementById("profile-dox");
const act$dox = document.getElementById("act-dox");
const main$dashboard = document.getElementById("main-dashboard");
const dashboard$banner = document.getElementById("dashboard-banner");


toggle$on.addEventListener("click", ()=>{
    logo$text.style.display = "none";
    toggle$on.style.display = "none";
    toggle$on.style.opacity = "0";
    toggle$bttnn.style.display = "block";
    side$bar.classList.remove("side--bar");
    side$bar.classList.add("side--bar-min");
    nav$link.classList.remove("navigation--links");
    nav$link.classList.add("navigation--links-min");
});

toggle$bttnn.addEventListener("click", ()=>{
    logo$text.style.display = "block";
    toggle$on.style.display = "block";
    toggle$on.style.opacity = "1";
    toggle$bttnn.style.display = "none";
    side$bar.classList.remove("side--bar-min");
    side$bar.classList.add("side--bar");
    nav$link.classList.remove("navigation--links-min");
    nav$link.classList.add("navigation--links");
});

menu$btn.addEventListener("click", ()=>{
    toggle$on.style.display = "none";
    toggle$of.style.display = "block";
    side$bar.classList.remove("side--bar");
    side$bar.classList.add("side--bar-mobile"); 
});

toggle$of.addEventListener("click", ()=>{
    side$bar.classList.remove("side--bar-mobile");
    side$bar.classList.add("side--bar"); 
});

profile$dox.addEventListener("click", ()=>{
    act$dox.style.opacity = "1";
    act$dox.style.display = "block";
});

dashboard$banner.addEventListener("mouseover", ()=>{
    act$dox.style.opacity = "0";
    act$dox.style.display = "none";
    act$dox.style.transition = "0.20s";
});

// ========== END SIDE BAR FIRST SCRIPTING ==========


