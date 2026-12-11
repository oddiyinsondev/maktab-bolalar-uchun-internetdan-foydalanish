const TELEGRAM_BOT_TOKEN = '9140923181:AAHfPnB6fbSOiLKmwLLdzTnjO5hw-mfBSls';
const TELEGRAM_CHAT_ID = '-1006085724703';

export interface TelegramTestResultPayload {
  studentName: string;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  testScore: number;
  totalPoints: number;
}

export async function sendTestResultToTelegram(
  payload: TelegramTestResultPayload
): Promise<{ ok: boolean; error?: string }> {
  const now = new Date();
  const formattedTime = now.toLocaleString('uz-UZ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const messageText = [
    '🎓 SMART CLASS — Yangi test natijasi!',
    '',
    `👤 O‘quvchi: ${payload.studentName}`,
    `✅ To‘g‘ri javoblar: ${payload.correctCount} / ${payload.totalQuestions}`,
    `❌ Xato javoblar: ${payload.wrongCount}`,
    `⭐ Test bali: ${payload.testScore} ball`,
    `🏆 Jami ball: ${payload.totalPoints} ball`,
    `🕒 Vaqt: ${formattedTime}`,
  ].join('\n');

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: messageText,
        }),
      }
    );

    if (!response.ok) {
      const errData = await response.json().catch(() => null);
      return {
        ok: false,
        error: errData?.description || `HTTP ${response.status}`,
      };
    }

    const data = (await response.json()) as { ok?: boolean; description?: string };
    if (!data.ok) {
      return {
        ok: false,
        error: data.description || 'Telegram xatoligi',
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Internet aloqasi yo‘q',
    };
  }
}
