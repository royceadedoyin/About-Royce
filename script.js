// Contact form submission
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // prevents page refresh
  alert("Thanks for your message! I'll get back to you soon.");
});

// Scroll-triggered fade-up animations
const faders = document.querySelectorAll('.fade-up');
const appearOptions = {
  threshold: 0.3
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(!entry.isIntersecting) {
      entry.target.classList.remove('visible'); // resets animation on scroll up
    } else {
      entry.target.classList.add('visible');
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});