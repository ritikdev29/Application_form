//get all input element by their id

const form = document.getElementById('form');
const username = document.getElementById('username');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');

//add event listerner to the form
form.addEventListener('submit', a => {
    e.prevenDefault();
    ValidateInputs();
});

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');

    errorDisplay.innerText = '';
    inputControl.classList.add('succes');
    inputControl.classList.remove('error');


};

const isValidEmail = email => {
    // we use regular impression to chek the email
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

const ValidateInputs = () => {
    // we get the value of all input fileds

    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();

    //now we add validation condtion for each value
    if (usernameValue === '') {
        setError(username, 'username is required');
    } else {
        setSuccess(username);
    }

    if (emailValue === '') {
        setError(email, 'Email is required');
    } else if (!isValidEmail(emailValue)) {
        setError(email, 'Provide a valid email address');
    } else {
        setSuccess(email);
    }

    if (passwordValue === '') {
        setError(password, 'password is required');
    } else if (passwordValue.length < 8) {
        setError(password, 'Password must be at least 8 character.')

    } else {
        setSuccess(password);
    }

    if (password2Value === '') {
        setError(password2, 'please confirm you password');
    } else if (password2Value !== passwordValue) {
        setError(password2, "password doest match");
    } else {
        setSuccess(password2);
    }

};