require('dotenv').config();
const { Bot } = require("grammy");

// Telegram 봇 토큰
const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// 봇 초기화
await bot.init();

// /start 명령어 처리
bot.command("start", async (ctx) => {
  const keyboard = {
    inline_keyboard: [
      [{ text: "🔘 Start Now", web_app: { url: "https://label-x.vercel.app/" } }],  // 게임 링크 수정
      // [{ text: "💬 Community", url: "https://t.me/sentra_claus" }],
      // [{ text: "🧵 Twitter (X)", url: "https://x.com/sentra_claus" }],
      // [{ text: "🌐 Website", url: "https://www.sentra.network" }],
      // [{ text: "📄 Read Docs", url: "https://sentra-1.gitbook.io/sentra-docs/" }],
    ],
  };

  const message = `
🎯 Welcome to LabelX - Your AI-Powered Label-to-Earn Platform.

You've just stepped into the future of crowdsourced AI training, where your labeling powers fuel smarter models — and your efforts turn into $LBLX rewards.

📌 Here's what you can do with this bot:

📝 Complete Missions - Label data in quick tasks and earn points
👀 Review Peers - Validate others' work and boost data quality
💰 Earn Rewards - Convert points into $LBLX tokens via airdrops
🏆 Climb Leaderboards - Compete for top spots by accuracy and activity
👤 Track Profile - View your stats, history, and contribution impact
🤖 Power AI - See your labels train real models in real time

🚀 This isn't just micro-tasks.
It's the start of a decentralized AI revolution — and you're one of the builders.
  `;

  const pngUrl = 'https://labelxbot.vercel.app/labelxpic.png';  // public 폴더에 있는 이미지 파일 경로

  // ✅ GIF + 메시지 + 버튼을 한 번에 보냄
  await ctx.replyWithPhoto(pngUrl, {
    caption: message,
    reply_markup: keyboard,
    parse_mode: "Markdown",
  });
});

// ✅ Vercel 서버리스 API로 실행
export async function POST(req) {
  try {
    const body = await req.json();
    await bot.handleUpdate(body);
    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("Bot Error:", error);
    return new Response("Error", { status: 500 });
  }
}

