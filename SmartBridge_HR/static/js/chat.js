function sendMessage(){

    let input = document.getElementById("userInput");

    let message = input.value.trim();

    if(message=="")
        return;

    let chat = document.getElementById("chat-box");

    chat.innerHTML += `
    <div class="user-message">
        ${message}
    </div>
    `;

    let reply =
    "Thanks for your question. AI response integration will appear here.";

    setTimeout(function(){

        chat.innerHTML += `
        <div class="bot-message">
            ${reply}
        </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    },700);

    input.value="";
}