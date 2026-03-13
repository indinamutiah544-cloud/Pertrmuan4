// DARK MODE
const btn = document.getElementById("darkModeBtn");

btn.onclick = function(){
document.body.classList.toggle("dark");
};


// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", function(){

const navbar = document.getElementById("navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}
else{
navbar.classList.remove("scrolled");
}

});


// SMOOTH SCROLL
document.querySelectorAll("nav ul li a").forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

target.scrollIntoView({
behavior:"smooth"
});

});

});