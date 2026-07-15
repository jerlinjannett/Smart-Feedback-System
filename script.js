const scriptURL = "https://script.google.com/macros/s/AKfycbzndhxdBVvnu6oYWSkw-NAsbWQWwDN1J5h-kUQguBUUpiIq8TkMsTFCUHiOor62_0KG/exec";

const form = document.getElementById("feedbackForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        rating: document.getElementById("rating").value,
        feedback: document.getElementById("feedback").value
    };

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify(data)
    })
    .then(res => res.text())
    .then(data => {

        document.getElementById("message").classList.remove("d-none");

        form.reset();

    })
    .catch(err => {

        alert("Error!");

        console.log(err);

    });

});