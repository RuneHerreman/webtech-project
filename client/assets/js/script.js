
init();

function init() {
  document.querySelectorAll(".read-more-button")
    .forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        button.classList.add("button-clicked-animation");
      })

      button.addEventListener("animationend", (e) => {
        e.preventDefault();
        button.classList.remove("button-clicked-animation");
      });
    })
}