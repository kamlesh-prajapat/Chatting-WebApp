<<<<<<< HEAD
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  senderId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  receiverId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  messageType: {
    type: String,
    enum: ["text", "image", "video", "document", "audio"],
    default: "text"
  },
  text: { 
    type: String, 
    required: function() { return this.messageType === "text"; } 
  },
  mediaUrl: { 
    type: String, 
    default: null 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

export default mongoose.model("Message", messageSchema);
=======
import mongoose from 'mongoose';

const groupMessageSchema = new mongoose.Schema({
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  message: {
    type: String,
    required: function() { return this.messageType === "text"; }
  },
  messageType: {
    type: String,
    enum: ['text', 'image', 'video', 'document', 'audio'],
    default: 'text'
  },
  mediaUrl: {
    type: String,
    default: null
  }
}, { timestamps: true });

const GroupMessage = mongoose.model('GroupMessage', groupMessageSchema);
export default GroupMessage;
>>>>>>> 54d39b3db682d4814dc8c2e51ca1781fbecc03ff
