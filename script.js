

// Header Categories
const categoryContainer = document.querySelector('.category-wrapper');
const categories = ["All Jewellery", "Gold Silver ","Gifting" ,"About Us" ," Contact"];

categories.forEach((item)=>{
    const span = document.createElement('span');
    span.textContent = item; 
   categoryContainer.appendChild(span);
})

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      // stop observing once shown
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// selectors to reveal (automatic)
const animateSelectors = [
  '.hero .content-wrapper',
  '.products-card',
  '.recent-products-card',
  '.special-card',
  '.featured-wrapper1',
  '.featured-wrapper2',
  '.explore-cards',
  '.gift-card',
  '.ethos-wrapper',
  '.advertise-inner',
  '.testimonial-card',
  '.footer',
  '.category-wrapper span',
  '.indicator-wrapper li'
];

const nodes = [];
animateSelectors.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, idx) => {
    // add animate class
    el.classList.add('fade-up');
    // small stagger per block
    el.style.transitionDelay = `${(idx % 6) * 70}ms`;
    nodes.push(el);
  });
});

nodes.forEach(el => observer.observe(el));
