document.getElementById("appointmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    let whatsappMessage = `Hello, I want to book an appointment.

Name: ${name}
Phone: ${phone}
Message: ${message}`;

    let url = "https://wa.me/916375658700?text=" + encodeURIComponent(whatsappMessage);

    window.open(url, "_blank");
});
