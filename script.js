const chatForm = document.getElementById('chatForm');
const chatMessages = document.getElementById('chatMessages');
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('messageInput');

function createAvatar(name) {
  // Use initials for avatar
  if (!name) return '?';
  return name.trim().split(/\s+/).map(w => w[0].toUpperCase()).join('').slice(0, 2);
}

function addMessage({username, message, time}) {
  const messageEl = document.createElement('div');
  messageEl.className = 'message';

  const avatarEl = document.createElement('div');
  avatarEl.className = 'avatar';
  avatarEl.textContent = createAvatar(username);

  const contentEl = document.createElement('div');
  contentEl.className = 'message-content';

  const metaEl = document.createElement('div');
  metaEl.className = 'meta';
  metaEl.textContent = `${username} • ${time}`;

  const textEl = document.createElement('div');
  textEl.textContent = message;

  contentEl.appendChild(metaEl);
  contentEl.appendChild(textEl);

  messageEl.appendChild(avatarEl);
  messageEl.appendChild(contentEl);

  chatMessages.appendChild(messageEl);

  // Auto-scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatTime(date) {
  return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = usernameInput.value.trim() || "User";
  const message = messageInput.value.trim();
  if (!message) return;
  addMessage({
    username,
    message,
    time: formatTime(new Date())
  });
  messageInput.value = '';
  messageInput.focus();
});

// Optionally, focus message input on load
window.onload = () => {
  messageInput.focus();
};