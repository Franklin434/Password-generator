const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let generateBtn = document.getElementById("generate-btn")
let password1El = document.getElementById("password-1el")
let password2El = document.getElementById("password-2el")
let lengthSlider = document.getElementById("passwordLength")
let lengthDisplay = document.getElementById("length-display")
let passwordLength = 12


lengthSlider.addEventListener("input", function(){
    passwordLength = Number(lengthSlider.value)
    lengthDisplay.textContent = "Password length: " + passwordLength
})
function getRandomCharacter(){
    let i = Math.floor(Math.random()*characters.length)
    return characters[i]
}

function getFullPassword(){
    let password = ""
    for (i = 0; i < passwordLength; i++){
        password += getRandomCharacter()
    }
    return password
}

function givePassword(){
    password1El.textContent = getFullPassword()
    password2El.textContent = getFullPassword()
}