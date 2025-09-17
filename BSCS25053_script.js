
function greet() {
    alert("Welcome to my website!");
}
window.onload = greet;


function showDate() {
    document.getElementById("date").innerHTML = new Date();
}


function getStock(id) {
    let check = document.getElementById(id).textContent;
    if (check.includes("In Stock")) {
        alert("Item is in Stock");
    } else {
        alert("Item is Out of Stock");
    }
}

function validateForm() {
    let name = document.forms["myForm"]["name"].value.trim();
    let email = document.forms["myForm"]["email"].value.trim();
    let message = document.forms["myForm"]["message"].value.trim();

    if (name === "" || email === "" || message === "") {
        alert("All fields must be filled out");
        return false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }

    return true; 
}

function sendMessage() {
  let input = document.getElementById("user-input").value.toLowerCase();
  let chatLog = document.getElementById("chat-log");

  if (input.trim() === "") return; 

 
 let userMsg = document.createElement("p");
    userMsg.textContent = "You: " + input;
    chatLog.appendChild(userMsg);

    
    let botMsg = document.createElement("p");
    botMsg.textContent = "Bot: " + getBotResponse(input);
    chatLog.appendChild(botMsg);

   
    document.getElementById("user-input").value = "";
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I help you today?";
    } else if (input.includes("products")) {
        return "We have coats, sweaters, and winter outfits. Check our Products page!";
    } else if (input.includes("contact")) {
        return "You can contact us at miestores@gmail.com.";
    } else if (input.includes("about")) {
        return "We are MIE Stores, your go-to place for winter fashion!";
    } else {
        return "Sorry, I didn't understand that. Try asking about products, contact, or about us.";
    }
}