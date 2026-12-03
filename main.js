(function () {
  "use strict";

  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = mobileNav ? mobileNav.querySelectorAll("a") : [];

  if (!menuToggle || !mobileNav) {
    return;
  }

  function openMenu() {
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    mobileNav.hidden = false;
  }

  function closeMenu(returnFocus) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileNav.hidden = true;
    if (returnFocus) {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", function () {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMenu(false);
    } else {
      openMenu();
    }
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !mobileNav.hidden) {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768 && !mobileNav.hidden) {
      closeMenu(false);
    }
  });
})();
