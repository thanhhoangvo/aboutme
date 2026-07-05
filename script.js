/* ==========================
   🌱 Leave with a smile
========================== */

const messages = [

"☀️ Hope today is kind to you.",

"💧 Don't forget to drink some water.",

"🌱 You're doing better than you think.",

"💙 Thanks for visiting my little world.",

"✨ See you again someday.",

"🌸 I hope today brings you something to smile about.",

"🤍 Keep being yourself. That's enough.",

"🌈 Every little step still counts."

];

function showMessage(){

const random=Math.floor(Math.random()*messages.length);

const text=document.getElementById("message");

text.innerHTML=messages[random];

text.style.opacity=0;

setTimeout(()=>{

text.style.opacity=1;

},100);

}

/* ==========================
   ✨ Fade in while scrolling
========================== */

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.15

});

cards.forEach(card=>{

observer.observe(card);

});

/* ==========================
   👋 Avatar click
========================== */

const avatar=document.querySelector(".avatar");

avatar.addEventListener("click",()=>{

alert("👋 Nice to meet you!\n\nThanks for visiting my little corner of the Internet. 🌱");

});

/* ==========================
   ⭐ Floating particles
========================== */

for(let i=0;i<25;i++){

let star=document.createElement("span");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDuration=(4+Math.random()*8)+"s";

star.style.animationDelay=(Math.random()*5)+"s";

document.body.appendChild(star);

}