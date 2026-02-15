const mongoose = require('mongoose');

const promptSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        goal: {
            type: String,
            required: [true, 'Please provide a goal'],
            trim: true,
        },
        targetAI: {
            type: String,
            required: true,
            enum: ['ChatGPT', 'Claude', 'Gemini', 'Copilot', 'Mistral', 'Other'],
            default: 'ChatGPT',
        },
        tone: {
            type: String,
            required: true,
            enum: ['professional', 'casual', 'technical', 'creative', 'academic', 'friendly'],
            default: 'professional',
        },
        outputFormat: {
            type: String,
            required: true,
            enum: ['code', 'article', 'research_paper', 'email', 'summary', 'instructions', 'other'],
            default: 'code',
        },
        constraints: {
            type: String,
            trim: true,
            default: '',
        },
        generatedPrompt: {
            type: String,
            required: true,
        },
        advancedOptions: {
            fewShot: { type: Boolean, default: false },
            chainOfThought: { type: Boolean, default: false },
            systemUserSeparation: { type: Boolean, default: false },
        },
    },
    { timestamps: true }
);

// Index for efficient user-based queries
promptSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Prompt', promptSchema);
