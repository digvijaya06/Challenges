// Elements
const fullName = document.getElementById('fullName');
const cardNumber = document.getElementById('cardNumber');
const expiryDate = document.getElementById('expiryDate');
const cvc = document.getElementById('cvc');

const previewName = document.getElementById('previewName');
const previewNumber = document.getElementById('previewNumber');
const previewExpiry = document.getElementById('previewExpiry');
const previewCVC = document.getElementById('previewCVC');

const creditCard = document.getElementById('creditCard');
const payBtn = document.getElementById('payBtn');

// Update name
fullName.addEventListener('input', () => {
  previewName.textContent = fullName.value || "John Smith";
});

// Update card number
cardNumber.addEventListener('input', () => {
  let formatted = cardNumber.value.replace(/\D/g, '')
    .replace(/(.{4})/g, '$1 ').trim();
  previewNumber.textContent = formatted || "#### #### #### ####";
});

// Update expiry
expiryDate.addEventListener('input', () => {
  previewExpiry.textContent = expiryDate.value || "MM/YY";
});

// Flip card on CVC focus
cvc.addEventListener('focus', () => {
  creditCard.style.transform = "rotateY(180deg)";
});
cvc.addEventListener('blur', () => {
  creditCard.style.transform = "rotateY(0deg)";
});

// Update CVC
cvc.addEventListener('input', () => {
  previewCVC.textContent = cvc.value || "###";
});

// Simulate payment success
document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  payBtn.classList.add('success');
  payBtn.textContent = "";
  setTimeout(() => {
    alert("Payment processed successfully! ✅");
    payBtn.classList.remove('success');
    payBtn.textContent = "Pay";
  }, 2000);
});
