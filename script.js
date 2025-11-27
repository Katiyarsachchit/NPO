// Function to handle donation amount buttons
function selectAmount(amount) {
    // Set the value of the input box to the button clicked
    document.getElementById("customAmount").value = amount;
}

// Wait for page to load
document.addEventListener("DOMContentLoaded", function() {

    // 1. Handle Donation Form Submission
    const donationForm = document.getElementById("donationForm");
    
    donationForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Stop page reload

        const amount = document.getElementById("customAmount").value;
        const name = document.getElementById("donorName").value;

        if (amount && name) {
            alert(`Thank you, ${name}! \nYour generous donation of ₹${amount} will help us change lives.`);
            donationForm.reset();
        } else {
            alert("Please enter your name and a donation amount.");
        }
    });


    // 2. Handle Volunteer Form Submission
    const volunteerForm = document.getElementById("volunteerForm");

    volunteerForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Stop page reload

        const name = document.getElementById("volName").value;
        const interest = document.getElementById("volInterest").value;

        if (name) {
            alert(`Welcome to the team, ${name}! \nWe have registered your interest in: ${interest}. \nWe will contact you soon.`);
            volunteerForm.reset();
        }
    });

});