cat > bot.py << 'EOF'
import logging
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import Application, CommandHandler, CallbackQueryHandler, ContextTypes

BOT_TOKEN = '8675543977:AAF_68Dsth1PfJh1jrUs2dxkGQdvDtseLNW'

logging.basicConfig(format='%(asctime)s - %(name)s - %(levelname)s - %(message)s', level=logging.INFO)

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    user = update.effective_user
    keyboard = [
        [InlineKeyboardButton("💻 Skills", callback_data='skills')],
        [InlineKeyboardButton("🚀 Projects", callback_data='projects')],
        [InlineKeyboardButton("📧 Contact", callback_data='contact')],
        [InlineKeyboardButton("💼 Work", callback_data='work')]
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    await update.message.reply_text(
        f"🎉 Welcome {user.first_name} to Yakob Tariku's Portfolio Bot!\n\n"
        "I can help you learn about my skills, projects, and work opportunities.\n\n"
        "Click the buttons below to get started! 👇",
        reply_markup=reply_markup
    )

async def skills(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = """💻 *My Technical Skills*

*Frontend Development:*
• HTML5 / CSS3
• JavaScript (ES6+)
• React.js
• Three.js / WebGL
• Responsive Design

*Backend & Tools:*
• Node.js
• REST APIs
• Git & GitHub
• VS Code

*Currently Learning:*
• TypeScript
• Next.js"""
    await update.message.reply_text(text, parse_mode='Markdown')

async def projects(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = """🚀 *Featured Projects*

1. *Horizon·Flow*
   Modern corporate landing page with smooth animations

2. *FlowTask*
   Interactive task manager with LocalStorage

3. *SkyCast*
   Real-time weather dashboard using OpenWeather API

4. *Portfolio 3D*
   Immersive 3D portfolio with Three.js

🔗 *GitHub:* github.com/yakobta"""
    await update.message.reply_text(text, parse_mode='Markdown')

async def contact(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = """📬 *Contact Me*

📧 *Email:* tarikuyakob02@gmail.com
🐙 *GitHub:* github.com/yakobta
💼 *LinkedIn:* linkedin.com/in/yakob-tariku
🤖 *Telegram:* @Yakobtar_bot

🌐 *Portfolio:* [Visit my website]
(Add your portfolio URL here)

📱 *Response time:* Usually within 24 hours"""
    await update.message.reply_text(text, parse_mode='Markdown')

async def work(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = """💼 *Work Availability*

✅ *Currently Available for:*
• Frontend Development
• Website Design & Development
• React Applications
• 3D Web Experiences (Three.js)
• Freelance Projects
• Full-time Opportunities

📧 *Contact me for:*
• Rate quotes
• Project discussions
• Collaboration opportunities

*Let's build something amazing together!* 🚀"""
    await update.message.reply_text(text, parse_mode='Markdown')

async def button_callback(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()
    
    if query.data == 'skills':
        await query.message.reply_text("💻 HTML5, CSS3, JavaScript, React, Three.js, Node.js")
    elif query.data == 'projects':
        await query.message.reply_text("🚀 Horizon·Flow, FlowTask, SkyCast, 3D Portfolio\n\nGitHub: github.com/yakobta")
    elif query.data == 'contact':
        await query.message.reply_text("📧 tarikuyakob02@gmail.com\n🐙 github.com/yakobta")
    elif query.data == 'work':
        await query.message.reply_text("✅ Available for freelance and full-time work! Email me for rates.")

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    text = """📋 *Available Commands*

/start - Welcome message
/skills - View my technical skills
/projects - See my portfolio projects
/contact - Get my contact information
/work - Check my availability
/help - Show this menu

💬 *Or just ask me naturally!*
Try typing: "skills", "projects", or "contact"
"""
    await update.message.reply_text(text, parse_mode='Markdown')

def main():
    app = Application.builder().token(BOT_TOKEN).build()
    
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_command))
    app.add_handler(CommandHandler("skills", skills))
    app.add_handler(CommandHandler("projects", projects))
    app.add_handler(CommandHandler("contact", contact))
    app.add_handler(CommandHandler("work", work))
    app.add_handler(CallbackQueryHandler(button_callback))
    
    print("=" * 50)
    print("🤖 Yakob's Telegram Bot is RUNNING!")
    print("=" * 50)
    print("📱 Bot username: @Yakobtar_bot")
    print("💬 Test it by sending /start on Telegram")
    print("🛑 Press Ctrl+C to stop the bot")
    print("=" * 50)
    
    app.run_polling()

if __name__ == '__main__':
    main()
EOF