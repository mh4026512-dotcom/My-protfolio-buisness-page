let contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
      formMessage.style.color = "red";
      formMessage.innerText = "Please fill up all fields.";
    } else {
      formMessage.style.color = "green";
      formMessage.innerText = "Message sent successfully!";
      contactForm.reset();
    }
  });
}