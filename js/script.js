document.addEventListener("DOMContentLoaded", function () {
  const mainNav = document.getElementById("js-menu");
  const navBarToggle = document.getElementById("js-navbar-toggle");
  const navBarClose = document.getElementById("js-navbar-close");

  navBarToggle.addEventListener("click", function () {
    mainNav.classList.add("active");
    navBarToggle.classList.add("active"); /* Add active class to toggle */
  });

  navBarClose.addEventListener("click", function () {
    mainNav.classList.remove("active");
    navBarToggle.classList.remove(
      "active"
    ); /* Remove active class from toggle */
  });
});
