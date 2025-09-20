// Update footer year
document.getElementById('year').textContent = new Date().getFullYear();
// Form submission
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', function(e){
e.preventDefault();
status.textContent = `Thank you, ${form.name.value}! Your message has been sent.`;
form.reset();
});


// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
if(navLinks.style.display === 'flex'){
navLinks.style.display = 'none';
} else {
navLinks.style.display = 'flex';
navLinks.style.flexDirection = 'column';
}
});