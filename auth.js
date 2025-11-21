const signupBtn = document.getElementById("signupBtn");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");
const errMsg = document.getElementById("errMsg");
const firstNameInput = document.getElementById("firstNameInput");
const lastNameInput = document.getElementById("lastNameInput");
const signupEmailInput = document.getElementById("signupEmail");
let users = JSON.parse(localStorage.getItem("users")) || [];
let userExists = true;
let currentUser = localStorage.getItem("currentUser") || "";
console.log(users);

//sign up section:
signupBtn.addEventListener("click", () => {
  confirmSignUpPasswords();
});

function confirmSignUpPasswords() {
  if (signupPassword.value !== confirmPassword.value) {
    errMsgFunc("Passwords do not match");
  } else {
    clearErrMsg();
    const user = new createUser(
      firstNameInput.value,
      lastNameInput.value,
      signupEmailInput.value,
      signupPassword.value
    );
    ensureUserDoesNotExist(user.email);

    if (!userExists || users.length === 0) {
      users.push(user);
      localStorage.setItem("users", JSON.stringify(users));
      goToBoard(user.email);
    }
  }
}

function createUser(firstName, lastName, email, password) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.email = email;
  this.password = password;
}

function ensureUserDoesNotExist(email) {
  users.forEach((user) => {
    if (user.email === email) {
      errMsgFunc("User with this email already exists");
      userExists = true;
    } else {
      userExists = false;
    }
  });
}

//err msg functions
function errMsgFunc(message) {
  errMsg.innerHTML = message;
}

function clearErrMsg() {
  errMsg.innerHTML = "";
}

//board logic

function goToBoard(email) {
  localStorage.setItem("currentUser", email);
  window.location.href = "board.html";
}
