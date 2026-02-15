const Prompt = require('../models/Prompt');
const { generateOptimizedPrompt } = require('../services/mistralService');

// @desc    Generate a new prompt
// @route   POST /api/prompts/generate
exports.generatePrompt = async (req, res, next) => {
    try {
        const { goal, targetAI, tone, outputFormat, constraints, advancedOptions } = req.body;

        if (!goal) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a goal',
            });
        }

        const generatedPrompt = await generateOptimizedPrompt({
            goal,
            targetAI: targetAI || 'ChatGPT',
            tone: tone || 'professional',
            outputFormat: outputFormat || 'code',
            constraints: constraints || '',
            advancedOptions: advancedOptions || {},
        });

        const prompt = await Prompt.create({
            user: req.user._id,
            goal,
            targetAI: targetAI || 'ChatGPT',
            tone: tone || 'professional',
            outputFormat: outputFormat || 'code',
            constraints: constraints || '',
            generatedPrompt,
            advancedOptions: advancedOptions || {},
        });

        res.status(201).json({ success: true, data: prompt });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all prompts for current user
// @route   GET /api/prompts
exports.getPrompts = async (req, res, next) => {
    try {
        const prompts = await Prompt.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, count: prompts.length, data: prompts });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single prompt
// @route   GET /api/prompts/:id
exports.getPrompt = async (req, res, next) => {
    try {
        const prompt = await Prompt.findOne({ _id: req.params.id, user: req.user._id });

        if (!prompt) {
            return res.status(404).json({ success: false, message: 'Prompt not found' });
        }

        res.json({ success: true, data: prompt });
    } catch (error) {
        next(error);
    }
};

// @desc    Update a prompt
// @route   PUT /api/prompts/:id
exports.updatePrompt = async (req, res, next) => {
    try {
        const prompt = await Prompt.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!prompt) {
            return res.status(404).json({ success: false, message: 'Prompt not found' });
        }

        res.json({ success: true, data: prompt });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a prompt
// @route   DELETE /api/prompts/:id
exports.deletePrompt = async (req, res, next) => {
    try {
        const prompt = await Prompt.findOneAndDelete({ _id: req.params.id, user: req.user._id });

        if (!prompt) {
            return res.status(404).json({ success: false, message: 'Prompt not found' });
        }

        res.json({ success: true, message: 'Prompt deleted' });
    } catch (error) {
        next(error);
    }
};
