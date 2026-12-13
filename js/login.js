var pwdInput = document.getElementById('passwordInput');
var messageBox = document.getElementById('pwdMessage');

pwdInput.onfocus = function () {
    messageBox.style.visibility = "visible";
};

pwdInput.onblur = function () {
    messageBox.style.visibility = "hidden";
};

function formv() {

    var alluser = ["rana", "admin"];
    var allpass = ["Rana@2026", "Admin@1234"];

    var user = form1.username.value;
    var pass = form1.password.value;

    var userFound = false;

    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    if (user == "") {
        document.getElementById("userError").innerHTML = "Please enter username";
        return;
    }

    if (pass.length < 8) {
        document.getElementById("passError").innerHTML = "At least 8 characters";
        return;
    }

    if (pass == pass.toLowerCase()) {
        document.getElementById("passError").innerHTML = "Upper & lower case letters";
        return;
    }

    var hasNumber = false;
    var hasSpecial = false;
    var special = "!@#$%^&*";

    for (var i = 0; i < pass.length; i++) {
        var c = pass.charAt(i);
        if (c >= "0" && c <= "9") {
            hasNumber = true;
        }
        if (special.indexOf(c) != -1) {
            hasSpecial = true;
        }
    }

    if (hasNumber == false) {
        document.getElementById("passError").innerHTML = "At least one number";
        return;
    }

    if (hasSpecial == false) {
        document.getElementById("passError").innerHTML = "At least one special character (!@#$%^&*)";
        return;
    }

    for (var i = 0; i < alluser.length; i++) {
        if (user == alluser[i]) {
            userFound = true;
            if (pass == allpass[i]) {
                document.getElementById("successMsg").innerHTML = "Login Successful";
                setTimeout(function () {
                    window.location = "home.html";
                }, 1000);
            } else {
                document.getElementById("passError").innerHTML = "Invalid password";
            }
        }
    }

    if (!userFound) {
        document.getElementById("userError").innerHTML = "Username not found";
    }
}
