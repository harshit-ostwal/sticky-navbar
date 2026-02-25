const nav = document.querySelector("nav");
const body = document.body;

body.addEventListener("wheel", (e) => {
  if (e.deltaY > 0) {
    nav.style.transform = "translateY(-100%)";
  } else {
    nav.style.transform = "translateY(0)";
  }
});
