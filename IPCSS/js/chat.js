
/* ==========================
   CHAT PAGE FUNCTIONALITY
========================== */

// RULES BUTTON

const rulesButton = document.getElementById("rules-button");
const rulesPanel = document.getElementById("rules-panel");

rulesButton.addEventListener("click", () => {
    const isOpen = rulesPanel.classList.contains("open");

    rulesPanel.classList.toggle("open");
    rulesButton.setAttribute("aria-expanded", !isOpen);
});

// CHAT DATA
// Add new chats and messages here later.

const chats = {

    baby: {
        title: "Baby's first chat",
        status: "PUBLIC CHAT",

        messages: [
            {
                author: "FrogLover45",
                avatar: "F",
                date: "12/05/2007",
                text: [
                    "Welcome to Baby's first chat!",
                    "This is a place for new members to meet and talk."
                ]
            },
            {
                author: "blueheadedMeduza",
                avatar: "B",
                date: "13/05/2007",
                text: [
                    "Hello everyone! Happy to see some new faces here."
                ]
            }
        ]
    },

    news: {
        title: "NEWS",
        status: "PUBLIC CHAT",

        messages: [
            {
                author: "CarrolBell",
                avatar: "C",
                date: "15/11/2026",
                text: [
                    "We're finally back online!",
                    "Sorry for all that mess guys. We gonna try to restore as much data as possible",
                    "It's gonna take some time tho."
                ]
            },

            {
                author: "villainghoust",
                avatar: "V",
                date: "15/11/2026",
                text: [
                    "Hi everyone !!"
                ]
            },

            {
                author: "JohnSansaparilla",
                avatar: "J",
                date: "15/11/2026",
                text: [
                    "Jeez it's been so long",
                    "I'm so happy to see yall again"
                ]
            }
        ]
    }

};


// DISPLAY MESSAGES

const messagesContainer = document.getElementById("messages-container");
const currentChatTitle = document.getElementById("current-chat-title");
const chatStatus = document.querySelector(".chat-status");

function displayChat(chatId) {

    const chat = chats[chatId];

    if (!chat) return;

    currentChatTitle.textContent = chat.title;
    chatStatus.textContent = chat.status;

    messagesContainer.innerHTML = "";

    chat.messages.forEach(message => {

        const messageElement = document.createElement("article");
        messageElement.classList.add("chat-message");

        const header = document.createElement("div");
        header.classList.add("message-header");

        const avatar = document.createElement("div");
        avatar.classList.add("message-avatar");
        avatar.textContent = message.avatar;

        const author = document.createElement("span");
        author.classList.add("message-author");
        author.textContent = message.author;

        const separator = document.createElement("div");
        separator.classList.add("message-separator");

        const date = document.createElement("span");
        date.classList.add("message-date");
        date.textContent = message.date;

        header.append(avatar, author, separator, date);

        const body = document.createElement("div");
        body.classList.add("message-body");

        message.text.forEach(paragraph => {
            const p = document.createElement("p");
            p.textContent = paragraph;
            body.appendChild(p);
        });

        messageElement.append(header, body);
        messagesContainer.appendChild(messageElement);

    });

}


// CHAT SELECTION

const chatButtons = document.querySelectorAll(".chat-list-item");

chatButtons.forEach(button => {

    button.addEventListener("click", () => {

        chatButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayChat(button.dataset.chat);

    });

});


// OPEN BABY'S FIRST CHAT BY DEFAULT

displayChat("baby");
