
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
                author: "CarolBell",
                avatar: "C",
                date: "12/05/2007",
                text: [
                    "Welcome back, people",
                  
                ]
            },
            {
                author: "blueheadedMeduza",
                avatar: "B",
                date: "13/05/2007",
                text: [
                    "OMG hi!"
                ]
            },
            {
                author: "froglover",
                avatar: "B",
                date: "13/05/2007",
                text: [
                    "Hellooo"
                ]
            },
            {
                author: "JohnSansaparilla",
                avatar: "B",
                date: "13/05/2007",
                text: [
                    "WE ARZ SO BACK",
                    "HIII"
                ]
            },
            {
                author: "Mar1ra",
                avatar: "B",
                date: "13/05/2007",
                text: [
                    "HELLOOO"
                ]
            }
          
        ]
    },

    news: {
        title: "NEWS",
        status: "PUBLIC CHAT",

        messages: [
            {
                author: "CarolBell",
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
            },
             {
            author: "CarolBell",
            avatar: "C",
            date: "15/11/2026",
            text: ["Hey guys !"]
        },
        {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text: ["Hi!!!"]
        },
        {
            author: "froglover",
            avatar: "F",
            date: "15/11/2026",
            text: ["hello! sorry, i’m stupid, but i’m worried what happened to our pages and messages?"]
        },
        {
            author: "froglover",
            avatar: "F",
            date: "15/11/2026",
            text: ["are they like forever gone or what ?"]
        },
        {
            author: "froglover",
            avatar: "F",
            date: "15/11/2026",
            text: ["sorry again"]
        },
        {
            author: "CarolBell",
            avatar: "C",
            date: "15/11/2026",
            text: ["You're not stupid, it's a normal question to ask."]
        },
        {
            author: "CarolBell",
            avatar: "C",
            date: "15/11/2026",
            text: ["During the cyberattack, a lot of files were corrupted, and we're restoring them now."]
        },
        {
            author: "CarolBell",
            avatar: "C",
            date: "15/11/2026",
            text: ["If you're worried about your pages, don't worry, they're fine. We just need some time to restore the images and links. If you have any screenshots or mockups, or if you want to help, you're welcome to!"]
        },
        {
            author: "froglover",
            avatar: "F",
            date: "15/11/2026",
            text: ["oh god, thanks, i was so worried"]
        },
        {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text: ["Youre always worired ! :p"]
        },
        {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text:["Nothing to worry about !"]
        },
                {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text: ["worried*"]
        },
        {
            author: "blueheadedMeduza",
            avatar: "B",
            date: "15/11/2026",
            text: ["how do you think, how much time will it take to restore all the data? is it even possible"]
        },
        {
            author: "CarolBell",
            avatar: "C",
            date: "15/11/2026",
            text: ["I'm not sure, really. It can take months. Some pages are more corrupted than others, especially the chat messages."]
        },
        {
            author: "mushroomie",
            avatar: "M",
            date: "15/11/2026",
            text: ["NOOO NOT THE CHAT"]
        },
        {
            author: "mushroomie",
            avatar: "M",
            date: "15/11/2026",
            text: ["THE MEMES"]
        },
        {
            author: "mushroomie",
            avatar: "M",
            date: "15/11/2026",
            text: ["NOOOOO"]
        },
        {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text: ["NOOOOO"]
        },
        {
            author: "Mar1ra",
            avatar: "M",
            date: "15/11/2026",
            text: ["Yo, nolan sais that he was kicked out mid cyberattack and now he can’t reconnect cuz connect is closed."]
        },
        {
            author: "CarolBell",
            avatar: "C",
            date: "15/11/2026",
            text: ["Tell him we're very sorry. We'll bring back Connect as soon as we're sure that data transfer is secure."]
        },
        {
            author: "Mar1ra",
            avatar: "M",
            date: "15/11/2026",
            text: ["Gotcha"]
        },
        {
            author: "blueheadedMeduza",
            avatar: "B",
            date: "15/11/2026",
            text: ["Nolan’s overboard loool"]
        },
        {
            author: "mushroomie",
            avatar: "M",
            date: "15/11/2026",
            text: ["you know that he can read your messages right ???"]
        },
        {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text: ["LOOOOOL"]
        },
        {
            author: "blueheadedMeduza",
            avatar: "B",
            date: "15/11/2026",
            text: ["I know, that’s my intend phphpg"]
        },
        {
            author: "blueheadedMeduza",
            avatar: "B",
            date: "15/11/2026",
            text: ["Loser"]
        },
        {
            author: "Mar1ra",
            avatar: "M",
            date: "15/11/2026",
            text: ["He sais “Screw you”"]
        },
        {
            author: "Mar1ra",
            avatar: "M",
            date: "15/11/2026",
            text: ["I’m on your side tho"]
        },
        {
            author: "mushroomie",
            avatar: "M",
            date: "15/11/2026",
            text: ["LOOOOOOOL"]
        },
        {
            author: "froglover",
            avatar: "F",
            date: "15/11/2026",
            text: ["Psfpddfosfoerogêzpfe"]
        },
        {
            author: "villainghoust",
            avatar: "V",
            date: "15/11/2026",
            text: ["ahzhaahaha pph"]
        },
        {
            author: "JohnSansaparilla",
            avatar: "J",
            date: "15/11/2026",
            text: ["FrogLover casually having a stroke"]
        },
        {
            author: "froglover",
            avatar: "F",
            date: "15/11/2026",
            text: ["IT4S ME LAUGHING"]
        },
        {
            author: "Mar1ra",
            avatar: "M",
            date: "15/11/2026",
            text: ["lol !!"]
        },
        {
            author: "JohnSansaparilla",
            avatar: "J",
            date: "15/11/2026",
            text: ["phphpgphp"]
        },
        {
            author: "n0vembr",
            avatar: "N",
            date: "15/11/2026",
            text: ["Did anyone else notice how weird the NIEARU site is? I understand the whole cyberattack deal and all, but jeez, what do you even do to the code to make it end up like that?"]
        },
        {
            author: "JohnSansaparilla",
            avatar: "J",
            date: "15/11/2026",
            text: ["just looked up"]
        },
        {
            author: "JohnSansaparilla",
            avatar: "J",
            date: "15/11/2026",
            text: ["Someone ate the code loool."]
        },
        {
            author: "blueheadedMeduza",
            avatar: "B",
            date: "15/11/2026",
            text: ["Maybe huckers left some virus? Maybe there was some important info russians was trying to get and whatever was their method of obtaining that, it’s fucked up the site layout."]
        },
        {
            author: "Mar1ra",
            avatar: "M",
            date: "15/11/2026",
            text: ["It’s not really just styles isn’t it. The text itself is weird."]
        },
        {
            author: "n0vembr",
            avatar: "N",
            date: "15/11/2026",
            text: ["Maybe it's worth looking into."]
        },
        {
            author: "JohnSansaparilla",
            avatar: "J",
            date: "15/11/2026",
            text: ["Yeah, dude, can’t wait to play word chain with niaru"]
        },
        {
            author: "JohnSansaparilla",
            avatar: "J",
            date: "15/11/2026",
            text: ["Niearu*"]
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
        
        header.dataset.author = message.author;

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

      // Automatically scroll to the newest message
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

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
