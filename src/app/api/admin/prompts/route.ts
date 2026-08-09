import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import PromptTemplate from '@/models/PromptTemplate';
import { AdminLog } from '@/models/AIUsageLog';

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const templates = await PromptTemplate.find().sort({ targetAction: 1, version: -1 });
    return NextResponse.json({ success: true, templates });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch prompt templates' }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    const adminSession = await requireAdmin();
    const body = await req.json();
    const { name, targetAction, templateText } = body;

    await connectDB();

    // Deactivate previous active templates for this action
    await PromptTemplate.updateMany({ targetAction }, { isActive: false });

    // Find highest version
    const latest = await PromptTemplate.findOne({ targetAction }).sort({ version: -1 });
    const nextVersion = latest ? latest.version + 1 : 1;

    const newTemplate = await PromptTemplate.create({
      name,
      targetAction,
      templateText,
      version: nextVersion,
      isActive: true,
      createdBy: adminSession.userId,
    });

    await AdminLog.create({
      adminId: adminSession.userId,
      action: 'CREATE_PROMPT_TEMPLATE',
      targetResource: `PromptTemplate:${newTemplate._id}`,
      details: { name, targetAction, version: nextVersion },
    });

    return NextResponse.json({ success: true, template: newTemplate });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to save prompt template' }, { status: 400 });
  }
}
