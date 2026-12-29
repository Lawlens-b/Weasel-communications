const modal = document.getElementById("checkoutModal");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const selectedPlanInput = document.getElementById("selectedPlan");
const selectedPriceInput = document.getElementById("selectedPrice");
const stkForm = document.getElementById("stkForm");
const phoneInput = document.getElementById("phoneInput");
const statusMsg = document.getElementById("statusMsg");

document.querySelectorAll(".plan-card").forEach((card) => {
  card.addEventListener("click", () => {
    const plan = card.dataset.plan;
    const price = card.dataset.price;
    const duration = card.dataset.duration;

    modalTitle.textContent = plan;
    modalSummary.textContent = `Ksh ${price} • for ${duration}`;
    selectedPlanInput.value = plan;
    selectedPriceInput.value = price;
    statusMsg.textContent = "";
    phoneInput.value = "";
    modal.hidden = false;
    phoneInput.focus();
  });
});

function closeModal() {
  modal.hidden = true;
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

stkForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = phoneInput.value.trim();
  const price = selectedPriceInput.value;
  const plan = selectedPlanInput.value;

  // Replace this with a fetch() POST to your M-Pesa STK Push backend endpoint
  statusMsg.textContent = `STK Push prompt of Ksh ${price} sent to ${phone} for ${plan}.`;
});