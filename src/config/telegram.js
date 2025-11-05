const TELEGRAM_BOT_TOKEN = '8480373391:AAGGHQHNtVa8WjZvZh7Dv9Wn_KGgf4gv6Q8';
const TELEGRAM_CHAT_ID = '5806700050';

export const sendTelegramNotification = async (userName, streak, points) => {
  const message = `
🎓 *Progreso de Usuario - BrainUp*

👤 Usuario: ${userName}
🔥 Racha: ${streak} días
⭐ Puntos: ${points}

¡Sigue así! 💪
  `;

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    if (!response.ok) {
      console.error('Error enviando notificación a Telegram');
    }
  } catch (error) {
    console.error('Error:', error);
  }
};