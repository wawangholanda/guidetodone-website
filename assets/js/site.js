const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (toggle && navigation) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("open");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const productDropdown = document.querySelector(".nav-dropdown");
const productDropdownToggle = document.querySelector(".nav-dropdown-toggle");

if (productDropdown && productDropdownToggle) {
  productDropdownToggle.addEventListener("click", () => {
    const isOpen = productDropdownToggle.getAttribute("aria-expanded") === "true";
    productDropdownToggle.setAttribute("aria-expanded", String(!isOpen));
    productDropdown.classList.toggle("open", !isOpen);
  });

  document.addEventListener("click", (event) => {
    if (!productDropdown.contains(event.target)) {
      productDropdownToggle.setAttribute("aria-expanded", "false");
      productDropdown.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      productDropdownToggle.setAttribute("aria-expanded", "false");
      productDropdown.classList.remove("open");
      productDropdownToggle.focus();
    }
  });
}
