/** @format */

const id = (id) => document.getElementById(id);
const qs = (qs) => document.querySelector(qs);
const qsA = (qsA) => document.querySelectorAll(qsA);

const navigation_ui = {
  menu_btn: id("menu-toggle"),
  nav_links: id("list"),
};

navigation_ui.menu_btn.addEventListener("click", () => {
  const currentState = navigation_ui.menu_btn.getAttribute("aria-expanded");
  const newState = currentState === "true" ? "false" : "true";
  navigation_ui.menu_btn.setAttribute("aria-expanded", newState);
//   navigation_ui.nav_links.classList.toggle("link-modifier");
//   if (navigation_ui.nav_links.classList.contains("link-modifier")) {
//     console.log("i have the clasee");
//     navigation_ui.nav_links.classList.remove("list");
//   } else {
//     console.log("im naked");
//     navigation_ui.nav_links.classList.add("list");
//   }
});

console.log(navigation_ui.nav_links);
