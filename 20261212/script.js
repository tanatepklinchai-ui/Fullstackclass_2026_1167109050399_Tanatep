const currentYearElements = document.querySelectorAll("[data-current-year]");

currentYearElements.forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
  const feedback = document.querySelector("#form-feedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = Array.from(contactForm.querySelectorAll("input, textarea"));
    const hasEmptyField = fields.some((field) => field.value.trim() === "");

    if (hasEmptyField || !contactForm.checkValidity()) {
      if (feedback) {
        feedback.textContent = hasEmptyField
          ? "กรุณากรอกข้อมูลให้ครบถ้วน"
          : "กรุณาตรวจสอบรูปแบบอีเมลให้ถูกต้อง";
      }

      if (hasEmptyField) {
        fields.find((field) => field.value.trim() === "")?.focus();
      } else {
        contactForm.reportValidity();
      }
      return;
    }

    if (feedback) {
      feedback.textContent = "";
    }

    window.alert("ส่งข้อความเสร็จสิ้น");
    contactForm.reset();
  });
}
