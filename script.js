// sidebar toggle variables
const menuToggler = document.querySelector('.menu-toggler');
const sideBar = document.querySelector('.side-bar');

// page navigation variables
const navItemLinks = document.querySelectorAll('.nav li a');
const pages = document.querySelectorAll('.page');

// variables for filtering
const filterBtn = document.querySelectorAll('.filter-item');
const itemCategory = document.querySelectorAll('.item-category');

// toggling sidebar in mobile
menuToggler.addEventListener('click', function(){
  sideBar.classList.toggle('active');
});

// page navigation functionality
for (let i = 0; i < navItemLinks.length; i++) {
  // added click event in nav links
  navItemLinks[i].addEventListener('click', function(e){
    e.preventDefault(); // prevents jump to top

    // collected nav links innertext and formatted to match class names
    const itemLinkText = this.textContent.toLowerCase().trim().replace(/\s+/g, '-');

    // defined page and add active class 
    for (let j = 0; j < pages.length; j++) {
      // defining page condition
      if (pages[j].classList.contains(itemLinkText)) {
        // add active class on current page
        pages[j].classList.add('active');
        // add active class on clicked nav link
        navItemLinks[i].classList.add('active');
        
        // close sidebar on mobile if open
        sideBar.classList.remove('active');
      } else {
        // remove active class from other pages
        pages[j].classList.remove('active');
        // remove active class from other nav links
        if(navItemLinks[j]) {
          navItemLinks[j].classList.remove('active');
        }
      }
    }
    
    // ensure all other nav links are visually inactive
    navItemLinks.forEach(link => link.classList.remove('active'));
    this.classList.add('active'); // set clicked element specifically to active
  });
}

// custom mock nav logic from sections to jump internally (like "Explore My Work")
const mockNavs = document.querySelectorAll('.mock-nav');
mockNavs.forEach(nav => {
  nav.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('data-target');
    const targetLink = Array.from(navItemLinks).find(link => link.textContent.toLowerCase().trim().replace(/\s+/g, '-') === target);
    if(targetLink) targetLink.click();
  });
});

// added eventListener in filter buttons
for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener('click', function(){

    // remove all active class from filter button
    for (let j = 0; j < filterBtn.length; j++) {
      filterBtn[j].classList.remove('active');
    }
    // added active class on filter button clicked
    this.classList.add('active');

    // show item, based on filter button click
    for (let k = 0; k < itemCategory.length; k++) {
      const itemCategoryText = itemCategory[k].textContent;
      
      if(this.textContent === itemCategoryText || this.textContent === 'All') {
        itemCategory[k].parentElement.classList.add('active');
      } else {
         itemCategory[k].parentElement.classList.remove('active');
      }
    }
  });
}

// before/after slider functionality
const compareSliders = document.querySelectorAll('.compare-slider');
compareSliders.forEach(slider => {
  slider.addEventListener('input', (e) => {
    const parent = e.target.parentElement;
    parent.style.setProperty('--clip', e.target.value + '%');
  });
});
