import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IChatConversation extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  isFlagged?: boolean;
  flagReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ChatConversationSchema = new Schema<IChatConversation>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, default: 'Fitness Coaching Session' },
    isFlagged: { type: Boolean, default: false },
    flagReason: String,
  },
  { timestamps: true }
);

export const ChatConversation: Model<IChatConversation> =
  mongoose.models.ChatConversation || mongoose.model<IChatConversation>('ChatConversation', ChatConversationSchema);

export interface IChatMessage extends Document {
  conversationId: mongoose.Types.ObjectId;
  sender: 'user' | 'assistant';
  text: string;
  tokenUsage?: number;
  providerUsed?: string;
  moderationFlagged?: boolean;
  createdAt: Date;
}

const ChatMessageSchema = new Schema<IChatMessage>(
  {
    conversationId: { type: Schema.Types.ObjectId, ref: 'ChatConversation', required: true, index: true },
    sender: { type: String, enum: ['user', 'assistant'], required: true },
    text: { type: String, required: true },
    tokenUsage: Number,
    providerUsed: String,
    moderationFlagged: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ChatMessage: Model<IChatMessage> =
  mongoose.models.ChatMessage || mongoose.model<IChatMessage>('ChatMessage', ChatMessageSchema);
