function withdrawMoney() {
    let balance = parseFloat(document.getElementById("balance").value);
    let withdraw = parseFloat(document.getElementById("withdraw").value);
    let result = document.getElementById("result");

    if (isNaN(balance) || isNaN(withdraw)) {
        result.style.color = "red";
        result.innerHTML = "Please enter valid values.";
        return;
    }

    if (withdraw <= 0) {
        result.style.color = "red";
        result.innerHTML = "Withdrawal amount must be greater than 0.";
    } else if (withdraw > balance) {
        result.style.color = "red";
        result.innerHTML = "Insufficient balance.";
    } else {
        let remaining = balance - withdraw;
        result.style.color = "green";
        result.innerHTML = `Withdrawal Successful!<br>Remaining Balance: ₹${remaining.toFixed(2)}`;
    }
}