import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import { ChatConversation, ChatMessage } from '@/models/ChatConversation';
import { ChatMessageSchema } from '@/lib/validation/schemas';
import { checkMedicalSafetyGuardrails } from '@/lib/ai/safety';
import { getUserRAGContext } from '@/lib/ai/rag';
import { aiProvider } from '@/lib/ai/provider';
import { AIUsageLog } from '@/models/AIUsageLog';

export async function POST(req: Request) {
  try {
    const session = await requireAuth();
    const body = await req.json();
    const parsed = ChatMessageSchema.parse(body);

    // 1. Medical Guardrails Check
    const safetyCheck = checkMedicalSafetyGuardrails(parsed.message);
    if (safetyCheck.isDangerous) {
      return NextResponse.json({
        success: true,
        reply: safetyCheck.response,
        isWarning: true,
      });
    }

    await connectDB();

    // 2. Retrieve or create Conversation Session
    let conversationId = parsed.conversationId;
    if (!conversationId) {
      const conv = await ChatConversation.create({
        userId: session.userId,
        title: parsed.message.slice(0, 30) + '...',
      });
      conversationId = conv._id.toString();
    }

    // Save user message
    await ChatMessage.create({
      conversationId,
      sender: 'user',
      text: parsed.message,
    });

    // 3. RAG Retrieval - Get User Context
    const ragContext = await getUserRAGContext(session.userId);

    // 4. Generate AI Response
    const startTime = Date.now();
    const aiResponse = await aiProvider.chat(ragContext, parsed.message);
    const latencyMs = Date.now() - startTime;

    // Save assistant message
    const assistantMsg = await ChatMessage.create({
      conversationId,
      sender: 'assistant',
      text: aiResponse.text,
      tokenUsage: aiResponse.tokenUsage.total,
      providerUsed: process.env.AI_PROVIDER || 'openai',
    });

    // Log AI Usage metrics for admin dashboard
    await AIUsageLog.create({
      provider: process.env.AI_PROVIDER || 'openai',
      model: 'gpt-4o-mini',
      requestType: 'chat',
      tokensUsed: aiResponse.tokenUsage.total,
      latencyMs,
      userId: session.userId,
      success: true,
    });

    return NextResponse.json({
      success: true,
      conversationId,
      reply: assistantMsg.text,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Chatbot request failed' }, { status: 400 });
  }
}

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();

    const conversations = await ChatConversation.find({ userId: session.userId }).sort({ updatedAt: -1 });

    return NextResponse.json({ success: true, conversations });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch conversations' }, { status: 400 });
  }
}
