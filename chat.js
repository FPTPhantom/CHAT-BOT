let form = document.getElementById("chatForm");
let input = document.getElementById("userInput");
let chatMessages = document.getElementById("chatMessages");

form.onsubmit = function () {

    let text = input.value;

    if (text == "") {
        return false;
    }

    let userMessage = document.createElement("div");
    userMessage.className = "message user-message";

    let userText = document.createElement("p");
    userText.className = "message-text";
    userText.innerHTML = text;

    let userTime = document.createElement("span");
    userTime.className = "message-time";
    userTime.innerHTML = "Maintenant";

    userMessage.appendChild(userText);
    userMessage.appendChild(userTime);

    chatMessages.appendChild(userMessage);

    input.value = "";

    let typing = document.createElement("div");
    typing.className = "message bot-message";
    typing.id = "typing";

    let typingText = document.createElement("p");
    typingText.className = "message-text";
    typingText.innerHTML = "Le bot écrit...";

    typing.appendChild(typingText);

    chatMessages.appendChild(typing);

    setTimeout(function () {

        let typingBlock = document.getElementById("typing");
        typingBlock.remove();

        let answer = "";

        if (text == "Bonjour" || text == "bonjour" || text == "Bonjour, ce que vous pouvez?") {
            let possibleAnswers = [
            "Bonjour monsieur 😌",
            "Bonjour, je peux soutenir notre conversation",
            "Salut! Comment allez-vous?",
            "Bonjour! Ravi de vous voir ici"
            ]
            answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
        }

        else if (text == "Croissant" || text == "Je voudrais un croissant, s'il vous plaît." || text == "croissant") {
            let possibleAnswers = [
            "Bien sûr, un croissant tout chaud arrive 🥐",
            "Un croissant? Excellente idée! 🥐",
        "   Je vous prépare ça tout de suite 🥐",
            "Avec plaisir! Voulez-vous aussi un café? ☕"
            ]
            answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
        }

        else if (text == "Espresso" || text == "Un espresso" || text == "espresso") {
            let possibleAnswers = [
            "☕ Votre espresso arrive!",
            "Un espresso bien chaud pour vous ☕",
            "Voici votre espresso, profitez-en! ☕"
            ]
            answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
        }

        else if (text == "danse" || text == "Danse" || text == "Danse avec moi") {
            let possibleAnswers = [
            "🕺💃",
            "💃 C'est la fête!",
            "🕺 Allons danser!"
            ]
            answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
        }

        else if (text == "Le Baguette" || text == "baguette" || text == "Baguette") {
            let possibleAnswers = [
            "🥖 Vive la France!",
            "🥖 Une baguette fraîche pour vous!",
            "🥖 La meilleure baguette de Paris!"
            ]
            answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
        }

        else if (text == "Merci" || text == "merci" || text == "Merci, beacoup!") {
            let possibleAnswers = [
            "Avec plaisir ❤️",
            "De rien 😊",
            "Toujours à votre service ❤️"
            ]
            answer = possibleAnswers[Math.floor(Math.random() * possibleAnswers.length)];
        }

        else if (text == "Au revoir" || text == "au revoir" || text == "Ciao" || text == "ciao") {
            let possibleAnswers = [
                "Au revoir",
                "A demain",
                ""
            ]
        }

        else {
            answer = "Je ne comprends pas 😢";
        }

        let botMessage = document.createElement("div");
        botMessage.className = "message bot-message";

        let botText = document.createElement("p");
        botText.className = "message-text";
        botText.innerHTML = answer;

        let botTime = document.createElement("span");
        botTime.className = "message-time";
        botTime.innerHTML = "Maintenant";

        botMessage.appendChild(botText);
        botMessage.appendChild(botTime);

        chatMessages.appendChild(botMessage);

    }, 2000);

    return false;
};