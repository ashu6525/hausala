// व्यवसायिक फोन नंबर बदलने के लिए यहां अपडेट करें
const BUSINESS_PHONE = "917084991111";

const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const contactModal = document.getElementById("contactModal");
const contactForm = document.getElementById("contactForm");
const formError = document.getElementById("formError");

function openModal(){
  contactModal.style.display = "flex";
  contactModal.setAttribute("aria-hidden", "false");
  document.getElementById("name").focus();
}

function closeModal(){
  contactModal.style.display = "none";
  contactModal.setAttribute("aria-hidden", "true");
  formError.textContent = "";
  contactForm.reset();
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

contactModal.addEventListener("click", (e) => {
  if(e.target === contactModal) closeModal();
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  const phoneRegex = /^[6-9]\d{9}$/;
  if(!name){
    formError.textContent = "कृपया अपना नाम भरें।";
    return;
  }
  if(!phoneRegex.test(phone)){
    formError.textContent = "कृपया 10 अंकों का सही मोबाइल नंबर भरें।";
    return;
  }

  const text = `नमस्ते, मेरे पास एक अनुरोध है। नाम: ${name}, फोन: ${phone}, संदेश: ${message || "कोई संदेश नहीं"}`;
  const waUrl = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(text)}`;

  closeModal();
  window.open(waUrl, "_blank");
});
