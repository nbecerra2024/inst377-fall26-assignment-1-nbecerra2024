function formValidation() { //based on class example
    const message = document.feedbackForm.message.value.trim(); //retrieves user message 
    const validationRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

    // checking whether the message contains special characters
    if (validationRegex.test(message)) {
        alert('Please resubmit your message without special characters please!'); //checks for any special characters and ask to resubmit
        return false;
    }

    return true;
}