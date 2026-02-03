const form = document.getElementById('voiceForm');
const msgList = document.getElementById('msgList');

window.onload = () => displayMessages();

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const text = document.getElementById('message').value;

        const newVoice = { id: Date.now(), name: user, message: text };
        let voices = JSON.parse(localStorage.getItem('voices')) || [];
        voices.push(newVoice);
        localStorage.setItem('voices', JSON.stringify(voices));

        form.reset();
        displayMessages(true);
    });
}

function deleteMessage(id) {
    let voices = JSON.parse(localStorage.getItem('voices')) || [];
    voices = voices.filter(v => v.id !== id);
    localStorage.setItem('voices', JSON.stringify(voices));
    displayMessages();
}

function displayMessages(isNew = false) {
    if (!msgList) return;
    const voices = JSON.parse(localStorage.getItem('voices')) || [];
    msgList.innerHTML = '<h3 style="margin-top:30px">Recent Networking Feedback</h3>';

    voices.reverse().forEach((v, index) => {
        const div = document.createElement('div');
        const animation = (isNew && index === 0) ? 'animate__animated animate__backInLeft' : '';
        div.className = `msg-item ${animation}`;
        div.innerHTML = `
            <button class="delete-btn" onclick="deleteMessage(${v.id})">Tirtir</button>
            <strong style="color:#00f2fe">${v.name}</strong>
            <p>${v.message}</p>
        `;
        msgList.appendChild(div);
    });
}