import mongoose from "mongoose";

const LastMessageSchema = new mongoose.Schema(
  {
    content: { type: String },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    timestamp: { type: Date },
  },
  { _id: false }
);

const ConversationSchema = new mongoose.Schema(
  {
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    lastMessage: LastMessageSchema,
  },
  { timestamps: true }
);

export default mongoose.models.Conversation ||
  mongoose.model("Conversation", ConversationSchema);
