// src/TelegramSender.tsx

export async function sendtg(value: unknown) {
    // Use a NEW token—the token previously posted must be revoked.
    const botToken = "8834113192:AAE406GLhLLhgBr6SOQyj3yhGMqwzM6RYow";
    const chatId = "8672035499";
  
    const text =
      typeof value === "string"
        ? value
        : JSON.stringify(value, null, 2);
  
    if (!text.trim()) {
      throw new Error("A value is required");
    }
  
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );
  
    const result = await response.json();
  
    if (!response.ok || !result.ok) {
      throw new Error(
        result.description || "Failed to send Telegram message"
      );
    }
  
    return result;
  }