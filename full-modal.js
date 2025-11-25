import modeBtn from "./shared.js";

const openBtn = document.getElementById("open-btn");
document.body.classList.add("light");

function createModal() {
  const modal = document.createElement("div");
  modal.id = "modal";
  modal.classList.add("light");
  modal.innerHTML = `
    <div id="intro" class="glow">Welcome to the All-in-One Tool!</div>
      <ul>
        Features:
        <li>Light/Dark Mode</li>
        <li>Calculator</li>
        <li>Unit Conversions and More!</li>
      </ul>
      <button id="close-btn">Close</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    modal.classList.add("show");
  }, 10);
  const closeBtn = modal.querySelector("#close-btn");
  closeBtn.addEventListener("click", () => closeModal(modal));
  modeBtn.onclick = () => {
    if (modal.classList.contains("light")) {
      modal.classList.remove("light");
      modal.classList.add("dark");
    } else {
      modal.classList.remove("dark");
      modal.classList.add("light");
    }
  };
}

function closeModal(modal) {
  modal.classList.remove("show");
  modal.classList.add("hide");
  setTimeout(() => {
    modal.remove();
  }, 600);
}

openBtn.addEventListener("click", createModal);
window.addEventListener("load", createModal);