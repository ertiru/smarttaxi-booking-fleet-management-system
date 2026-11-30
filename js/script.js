/**
 * Navbar – hapja/mbyllja e menusë në mobile.
 */
(function () {
  "use strict";

  const MOBILE_BREAKPOINT = 860;

  const toggleButton = document.querySelector(".navbar__toggle");
  const navigation = document.getElementById("primary-navigation");

  if (!toggleButton || !navigation) return;

  const navLinks = navigation.querySelectorAll(".navbar__link");

  function setMenuState(isOpen) {
    navigation.classList.toggle("is-open", isOpen);
    toggleButton.setAttribute("aria-expanded", String(isOpen));
    toggleButton.setAttribute("aria-label", isOpen ? "Mbyll menunë" : "Hap menunë");
  }

  function isMenuOpen() {
    return navigation.classList.contains("is-open");
  }

  // Hap/mbyll me klikim në butonin hamburger
  toggleButton.addEventListener("click", function () {
    setMenuState(!isMenuOpen());
  });

  // Shëno lidhjen aktive dhe mbyll menunë pas klikimit
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("is-active");
        item.removeAttribute("aria-current");
      });
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");

      if (isMenuOpen()) setMenuState(false);
    });
  });

  // Mbyll me tastin Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuState(false);
      toggleButton.focus();
    }
  });

  // Mbyll menunë kur ekrani kalon në madhësi desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > MOBILE_BREAKPOINT && isMenuOpen()) {
      setMenuState(false);
    }
  });
})();
