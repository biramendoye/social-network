const slidePage = document.querySelector(".slide-page");
const nextBtnFirst = document.querySelector(".firstNext");
const prevBtnSec = document.querySelector(".prev-1");
const nextBtnSec = document.querySelector(".next-1");
const prevBtnThird = document.querySelector(".prev-2");
const nextBtnThird = document.querySelector(".next-2");
const prevBtnFourth = document.querySelector(".prev-3");
const submitBtn = document.querySelector(".submit");
const progressText = document.querySelectorAll(".step p");
const progressCheck = document.querySelectorAll(".step .check");
const bullet = document.querySelectorAll(".step .bullet");
let current = 1;

nextBtnFirst.addEventListener("click", function(event){
  event.preventDefault();
  slidePage.style.marginLeft = "-25%";
  bullet[current - 1].classList.add("active");
  progressCheck[current - 1].classList.add("active");
  progressText[current - 1].classList.add("active");
  current += 1;
});
nextBtnSec.addEventListener("click", function(event){
  event.preventDefault();
  slidePage.style.marginLeft = "-50%";
  bullet[current - 1].classList.add("active");
  progressCheck[current - 1].classList.add("active");
  progressText[current - 1].classList.add("active");
  current += 1;
});
nextBtnThird.addEventListener("click", function(event){
  event.preventDefault();
  slidePage.style.marginLeft = "-75%";
  bullet[current - 1].classList.add("active");
  progressCheck[current - 1].classList.add("active");
  progressText[current - 1].classList.add("active");
  current += 1;
});

prevBtnSec.addEventListener("click", function(event){
  event.preventDefault();
  slidePage.style.marginLeft = "0%";
  bullet[current - 2].classList.remove("active");
  progressCheck[current - 2].classList.remove("active");
  progressText[current - 2].classList.remove("active");
  current -= 1;
});
prevBtnThird.addEventListener("click", function(event){
  event.preventDefault();
  slidePage.style.marginLeft = "-25%";
  bullet[current - 2].classList.remove("active");
  progressCheck[current - 2].classList.remove("active");
  progressText[current - 2].classList.remove("active");
  current -= 1;
});
prevBtnFourth.addEventListener("click", function(event){
  event.preventDefault();
  slidePage.style.marginLeft = "-50%";
  bullet[current - 2].classList.remove("active");
  progressCheck[current - 2].classList.remove("active");
  progressText[current - 2].classList.remove("active");
  current -= 1;
});

document.getElementById('imageUpload').addEventListener('change', function(event) {
  var file = event.target.files[0];
  if (file) {
      console.log('Image selected:', file.name);
  }
});

function validateForm() {
  var firstName = document.getElementById('firstName').value;
  var lastName = document.getElementById('lastName').value;
  var dateOfBirth = document.getElementById('dateOfBirth').value;
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;
  var phoneNumber = document.getElementById('phoneNumber').value;
  var nickName = document.getElementById('nickName').value;
  var uname = document.getElementById('uname').value;
  var pass=document.getElementById('pass').value;
  var errorMessages = [];

  // Check for blank fields
  if (firstName === '') {
      errorMessages.push('First name is required.');
  }
  if (lastName === '') {
      errorMessages.push('Last name is required.');
  }
  if (dateOfBirth === '') {
      errorMessages.push('Date of birth is required.');
  }
  if (email === '') {
      errorMessages.push('Email address is required.');
  }
  if (nickName === '') {
    errorMessages.push('Nickname is required.');
}
  if (password === '') {
      errorMessages.push('Password is required.');
  }
  if (uname === '') {
    errorMessages.push('Username is required.');
}
  if (pass === '') {
    errorMessages.push('Password is required.');
}

  // Check date format (YYYY-MM-DD)
  var dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!dateRegex.test(dateOfBirth)) {
      errorMessages.push('Date of birth should be in DD/MM/YYYY format.');
  }
  var phoneRegex = /^\d{10}$/; // Assuming 10-digit phone number without country code
  if (!phoneRegex.test(phoneNumber)) {
      errorMessages.push('Phone number should be a 10-digit number.');
  }


  // Display error messages
  var errorDiv = document.getElementById('errorMessages');
  errorDiv.innerHTML = '';
  if (errorMessages.length > 0) {
      for (var i = 0; i < errorMessages.length; i++) {
          var errorMessage = document.createElement('p');
          errorMessage.textContent = errorMessages[i];
          errorDiv.appendChild(errorMessage);
      }
  } else {
      // If no errors, submit the form
     submitBtn.addEventListener("click", function(){
  bullet[current - 1].classList.add("active");
  progressCheck[current - 1].classList.add("active");
  progressText[current - 1].classList.add("active");
  current += 1;
  setTimeout(function(){
    alert("Your Form Successfully Signed up");
    location.reload();
  },800);
});
  }
}
