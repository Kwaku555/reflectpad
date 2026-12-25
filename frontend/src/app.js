const hamburgerIcon = document.querySelector(".hamburger-icon");
const navlinks = document.querySelector(".nav-links")
hamburgerIcon.addEventListener( "click", () => {
    hamburgerIcon.classList.toggle("active");
    navlinks.classList.toggle("active")
})

