// =======================
// تغيير صورة البروفايل
// =======================

const profileImage = document.getElementById("profileImage");
const fileInput = document.getElementById("fileInput");

profileImage.onclick = function () {
    fileInput.click();
};

fileInput.onchange = function () {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.onload = function (e) {
            profileImage.src = e.target.result;

            profileImage.style.width = "120px";
            profileImage.style.height = "120px";
            profileImage.style.borderRadius = "50%";
            profileImage.style.objectFit = "cover";

            localStorage.setItem("profileImage", e.target.result);
        };

        reader.readAsDataURL(file);
    }
};

const savedImage = localStorage.getItem("profileImage");
if (savedImage) {
    profileImage.src = savedImage;
}


// =======================
// تسجيل الدخول
// =======================

function login() {

    let username = document.getElementById("username");
    let password = document.getElementById("password");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    if (username.value !== "" && password.value !== "") {

        message.style.color = "green";
        message.innerHTML = "Login Successful";

        username.style.border = "2px solid green";
        password.style.border = "2px solid green";
        email.style.border = "2px solid green";

        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("username", username.value);

        window.location.href = "file:///C:/Users/mz/Desktop/mody3/helo.html";

    } else {

        message.style.color = "red";
        message.innerHTML = "Please enter Username,Password and email";

        username.style.border = "2px solid red";
        password.style.border = "2px solid red";
        email.style.border = "2px solid red";
    }
}