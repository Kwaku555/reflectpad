const hamburgerIcon = document.querySelector(".hamburger-icon");
const navlinks = document.querySelector(".nav-links")
hamburgerIcon.addEventListener( "click", () => {
    hamburgerIcon.classList.toggle("active");
    navlinks.classList.toggle("active");

    // change hambuger icon to x when active
    if (hamburgerIcon.classList.contains("active")) {
        hamburgerIcon.innerHTML='&#10005;';
    }
    else {
        hamburgerIcon.innerHTML = "&#9776;";
    }
   
})

