const checkbox = document.getElementById("mycheckbox")
const visa = document.getElementById("visa")
const mastercard = document.getElementById("mastercard")
const paypal = document.getElementById("paypal")
const submit = document.getElementById("confirmation")
const subsctibtion = document.getElementById("subsctibtion")
const cardchose = document.getElementById("cardchose")

submit.onclick = function () {
    if (checkbox.checked) {
        subsctibtion.textContent = `you have subscribed`
    }
    else {
        subsctibtion.textContent = `you have not subscribed`
    }

    if(visa.checked)
    {
        cardchose.textContent = `you have choose payment methode of visa`
    }
    else if(mastercard.checked)
    {
        cardchose.textContent = `you have choose payment methode of mastercard`
    }
else if(paypal.checked){
        cardchose.textContent = `you have choose payment methode of paypal`
}

else{
            cardchose.textContent = `you have not choose payment methode `

}
}