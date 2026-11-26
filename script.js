const openModal = document.getElementById("open-modal");
const modalOverlay = document.getElementById("modal-overlay");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");
const cancelBtn = document.getElementById("cancel-btn");
const confirmBtn = document.getElementById("confirm-btn");

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModalWindow();
  }
});

modalOverlay.addEventListener("click", function (event) {
  if (event.target === modalOverlay) {
    closeModalWindow();
  }
});

openModal.addEventListener("click", function () {
  modalOverlay.style.display = "flex";
});

closeModal.addEventListener("click", function () {
  closeModalWindow();
});

cancelBtn.addEventListener("click", function () {
  closeModalWindow();
});

confirmBtn.addEventListener("click", function () {
  closeModalWindow();
});

function closeModalWindow() {
  modalOverlay.style.display = "none";
}
