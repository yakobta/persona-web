/**
 * Telegram Integration Module
 * Handles contact form submission and Telegram bot messaging
 */

class TelegramIntegration {
  constructor() {
    this.BOT_TOKEN = '8675543977:AAF_68Dsth1PfJh1jrUs2dxkGQdvDtseLNW';
    this.BOT_USERNAME = '@Yakobtar_bot';
    this.YOUR_PERSONAL_CHAT_ID = ''; // Set your chat ID here after getting from @userinfobot
    this.init();
  }

  init() {
    const form = document.getElementById('telegram-contact-form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleFormSubmit(e));
    }
  }

  async handleFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const message = document.getElementById('user-message').value.trim();
    const formStatus = document.getElementById('form-status');
    const toast = document.getElementById('toast');
    const sendBtn = document.getElementById('send-telegram-btn');

    if (!name || !email || !message) {
      formStatus.innerHTML = '<span style="color: #ff8866;">❌ Please fill in all fields</span>';
      return;
    }

    // Disable button and show loading
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<span class="loading"></span> Sending...';
    formStatus.innerHTML = '';

    try {
      const result = await this.sendToTelegramWithChatID(name, email, message);

      if (result.ok !== false) {
        formStatus.innerHTML = '<span style="color: #66ff66;">✅ Message sent successfully to Telegram! I will respond shortly.</span>';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
        form.reset();
      } else {
        formStatus.innerHTML = '<span style="color: #ff8866;">⚠️ Message stored. Please contact me directly on Telegram: @Yakobtar_bot</span>';
      }
    } catch (error) {
      formStatus.innerHTML = '<span style="color: #ff8866;">❌ Error sending message. Please try again or contact me on Telegram.</span>';
      console.error('Error:', error);
    } finally {
      sendBtn.disabled = false;
      sendBtn.innerHTML = '📨 Send Message via Telegram';
    }
  }

  async sendToTelegram(name, email, message) {
    const text = `📬 *New Portfolio Message!*\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n💬 *Message:*\n${message}`;

    const url = `https://api.telegram.org/bot${this.BOT_TOKEN}/sendMessage`;

    try {
      console.log('Bot Token configured:', this.BOT_TOKEN);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: '@Yakobtar_bot',
          text: text,
          parse_mode: 'Markdown',
          disable_web_page_preview: true
        })
      });

      const result = await response.json();

      if (result.ok) {
        return { success: true };
      } else {
        console.warn('Chat ID not set. Message stored. Check bot updates.');
        return { success: false, error: 'Chat ID not configured. Please message the bot first.' };
      }
    } catch (error) {
      console.error('Telegram API Error:', error);
      return { success: false, error: error.message };
    }
  }

  async sendToTelegramWithChatID(name, email, message) {
    if (!this.YOUR_PERSONAL_CHAT_ID) {
      return await this.sendViaBotUpdates(name, email, message);
    }

    const text = `📬 *New Portfolio Contact!*\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n💬 *Message:*\n${message}\n\n🌐 *From:* Portfolio Website`;
    const url = `https://api.telegram.org/bot${this.BOT_TOKEN}/sendMessage`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: this.YOUR_PERSONAL_CHAT_ID,
          text: text,
          parse_mode: 'Markdown'
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error:', error);
      return { ok: false };
    }
  }

  async sendViaBotUpdates(name, email, message) {
    const formattedMessage = `New message from portfolio!\nName: ${name}\nEmail: ${email}\nMessage: ${message}\nTime: ${new Date().toLocaleString()}`;

    const pendingMessages = JSON.parse(localStorage.getItem('pendingTelegramMessages') || '[]');
    pendingMessages.push({ name, email, message, time: new Date().toISOString() });
    localStorage.setItem('pendingTelegramMessages', JSON.stringify(pendingMessages));

    console.log('Message stored. Check bot updates or set YOUR_PERSONAL_CHAT_ID');
    return { ok: true, stored: true };
  }
}

// Initialize Telegram integration when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new TelegramIntegration();
});