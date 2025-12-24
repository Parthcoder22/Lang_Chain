function sendMessage() {
    const input = document.getElementById('userInput');
    const chatbox = document.getElementById('chatbox');

    if (input.value.trim() !== "") {
        const userText = input.value;

        // 1. Create User Message (Right Side)
        const userDiv = document.createElement('div');
        userDiv.className = 'message user';
        userDiv.innerHTML = `
            <div class="bubble">${userText}</div>
        `;
        chatbox.appendChild(userDiv);

        // Clear input and scroll down
        input.value = "";
        scrollToBottom();

        // 2. Simulate "No Backend" response after 1 second
        setTimeout(() => {
            const botDiv = document.createElement('div');
            botDiv.className = 'message bot';
            
            // The "Traffic" themed message
            botDiv.innerHTML = `
                <div class="avatar">JG</div>
                <div class="bubble">
                    <em>Apologies, old sport!</em> The literary carriage is currently stuck in heavy traffic between chapters. 
                    I'm hurrying as fast as the ink allows, but I'll be a moment longer!
                </div>
            `;
            chatbox.appendChild(botDiv);
            scrollToBottom();
        }, 1200);
    }
}

function handleKeyPress(e) {
    if (e.key === 'Enter') sendMessage();
}

function scrollToBottom() {
    const wrapper = document.querySelector('.chat-wrapper');
    wrapper.scrollTop = wrapper.scrollHeight;
}