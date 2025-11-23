let password = document.getElementById("password");
let power = document.getElementById("power_point");
let power_text = document.getElementById("power_text");
password.oninput = function () {
    let point = 0;
    let pass = password.value;
    let withPower = ["4%", "25%", "75%", "100%"];
    let colorPower = ["red", "red", "yellow", "green"];
    let PowrText = ["Power password", "Weak", "Medium", "Strong"];
    if (pass.length >= 8) {
        if (/[0-9]/.test(pass)) {
            point += 1;
        }
        if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) {
            point += 1;
        }
        if (/[^A-Za-z0-9]/.test(pass)) {
            point += 1;
        }
    }
    power.style.width = withPower[point];
    power.style.backgroundColor = colorPower[point];
    power_text.innerText = PowrText[point];
};
