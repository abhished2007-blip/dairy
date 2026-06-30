// Buy Button

const buttons = document.querySelectorAll(".buyBtn");

buttons.forEach(button => {

button.addEventListener("click", () => {

alert("Thank you for choosing Fresh Dairy!");

});

});


// Contact Form

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

alert("Your message has been sent successfully!");

this.reset();

});


// Navbar Active Link

const navLinks=document.querySelectorAll(".nav-link");

navLinks.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.forEach(item=>item.classList.remove("active"));

link.classList.add("active");

});

});