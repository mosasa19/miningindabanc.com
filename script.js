// Mobile Menu
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
hamburger.addEventListener("click",()=>{
navMenu.classList.toggle("active");
});


// Scroll Reveal Animation
function reveal(){
const reveals=document.querySelectorAll(".reveal");
for(let i=0;i<reveals.length;i++){
const windowHeight=window.innerHeight;
const elementTop=reveals[i].getBoundingClientRect().top;
const visible=150;
if(elementTop < windowHeight - visible){
reveals[i].classList.add("active");

}

}

}
window.addEventListener("scroll",reveal);


// Animated Counters
const counters=document.querySelectorAll(".counter");
counters.forEach(counter=>{
const update=()=>{
const target=+counter.getAttribute("data-target");
const c=+counter.innerText;
const increment=target/200; if(c < target){
counter.innerText=Math.ceil(c+increment);
setTimeout(update,10);

}else{

counter.innerText=target;
}

}
update();
});

//RSVP Button Click
const rsvpButtons = document.querySelectorAll(".rsvp-btn");
const modal = document.getElementById("rsvpModal");
const closeModal = document.querySelector(".close-modal");
rsvpButtons.forEach(button => {
button.addEventListener("click", () => {
modal.style.display="flex";
});
});

closeModal.addEventListener("click", () => {
modal.style.display="none";
});
window.onclick = function(event){
if(event.target === modal){
modal.style.display="none";
}
}

//countdown timer
const eventDate = new Date("June 7, 2026 17:30:00").getTime();
const timer = setInterval(function(){
const now = new Date().getTime();
const distance = eventDate - now;
const days = Math.floor(distance / (1000 * 60 * 60 * 24));
const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
const seconds = Math.floor((distance % (1000 * 60)) / 1000);
document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;
},1000);