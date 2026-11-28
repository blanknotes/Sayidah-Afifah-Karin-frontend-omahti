//hamburger navbar
const hamburger = document.querySelector('.hamburger');
const navContainer = document.querySelector('.navContainer');

hamburger.addEventListener('click', function () {
    navContainer.classList.toggle("active");
});

const navButton = document.querySelectorAll(".navButton")
navButton.forEach((button) => {
    button.addEventListener("click", () => {
        navContainer.classList.remove("active");
    });
});


//collapsible portofolio
const portoButtonOs = document.getElementById("portoButtonOs");
const portoComplete = document.getElementById("portoComplete");
const arrowButtonOs = document.getElementById("arrowButtonOs");

portoButtonOs.addEventListener("click" , event => {
    arrowButtonOs.classList.toggle("rotated180");
    portoComplete.classList.toggle("hidden");
})


//collapsible FAQ
const questionBox = document.querySelectorAll(".questionBox");

questionBox.forEach((box) => {
    const questionShow = box.querySelector(".questionShow");
    const wrapperAnswer = box.querySelector(".wrapperAnswer");
    const arrowIcon = box.querySelector(".questionShow img");

    questionShow.addEventListener("click", () => {
        arrowIcon.classList.toggle("rotated90");
        wrapperAnswer.classList.toggle("hidden");
    });
});


//contact us submit
const contactForm = document.getElementById("contactForm");
const firstNameInput = document.getElementById("firstNameInput");
const lastNameInput = document.getElementById("lastNameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Biar halaman gak reload pas submit form

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (firstName === "" || lastName === "" || email === "" || message === "") {
        alert("Input tidak boleh kosong!");
        return;
    }

    console.log({ firstName, lastName, email, message });

    // Kosongin semua input sekaligus abis submit
    contactForm.reset();
});