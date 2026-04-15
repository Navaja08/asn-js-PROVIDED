//  CONTACT PAGE LOGIC 

const submitButton = document.getElementsById("submit-button");
const contactPage = document.getElementById("contact-page");

submitButton.addEventListener("click", function(event) {
    event.preventDefault(); // stop the form from refreshing the page

    // Clear everything inside the contact page
    contactPage.innerHTML = "";

    // create the thank-you message
    const message = document.createElement("p");
    message.textContent = "Thank you for your message";
    message.style.fontSize = "24px";

    // add it to the page
    contactPage.appendChild(message);
});