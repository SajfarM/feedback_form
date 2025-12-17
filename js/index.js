const form = document.getElementById("feedbackForm")
const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")
const ratingInput = document.getElementById("rating")
const messageInput = document.getElementById("message")
const result = document.getElementById("result")

let nameError = document.getElementById("nameError")
let emailError = document.getElementById("emailError")
let ratingError = document.getElementById("ratingError")
let messageError = document.getElementById("messageError")

form.addEventListener("submit", function (ev) {
    ev.preventDefault()

    let isValid = true

    function clearError() {
        document.querySelectorAll(".error").forEach((errElement) => {
            errElement.innerText = ""
        })
        document.querySelectorAll(".invalid").forEach((errInput) => {
            errInput.classList.remove("invalid")
        })
    }

    clearError()

    function showErr(input, errElement, message) {
        errElement.innerText = message

        input.classList.add("invalid")
    }

    if (nameInput.value.trim().length < 3) {
        isValid = false
        showErr(nameInput, nameError, "Name must be atleast 3 characters")
    }

    if (!emailInput.value.includes("@")) {
        showErr(emailInput, emailError, "Enter a valid mail")
        isValid = false
    }

    if (ratingInput.value === "") {
        showErr(ratingInput, ratingError, "Please select a rating");
        isValid = false
    }

    if (messageInput.value.trim().length < 10) {
        showErr(messageInput, messageError, "Message must be atleast 10 characters")
        isValid = false
    }

    if (!isValid) return

    result.innerHTML = `
        <div class="feedback">
        <h3>Submitted Feedback</h3>
        <p><strong> Name: </strong> ${nameInput.value} </p>
        <p><strong> Email: </strong> ${emailInput.value} </p>
        <p><strong> Rating: </strong> ${'⭐'.repeat(ratingInput.value)} </p>
        <p><strong> Message: </strong> ${messageInput.value} </p>
    </div>
    `

    form.reset()
})