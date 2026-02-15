const { Mistral } = require('@mistralai/mistralai');

/**
 * Generate an optimized prompt using Mistral AI (or fallback template).
 */
async function generateOptimizedPrompt({
    goal,
    targetAI,
    tone,
    outputFormat,
    constraints,
    advancedOptions = {},
}) {
    const { fewShot, chainOfThought, systemUserSeparation } = advancedOptions;

    // Build the meta-prompt
    const metaPrompt = buildMetaPrompt({
        goal,
        targetAI,
        tone,
        outputFormat,
        constraints,
        fewShot,
        chainOfThought,
        systemUserSeparation,
    });

    // If no API key, use template-based fallback
    if (!process.env.MISTRAL_API_KEY || process.env.MISTRAL_API_KEY === 'your_mistral_api_key_here') {
        return generateFallbackPrompt({
            goal,
            targetAI,
            tone,
            outputFormat,
            constraints,
            fewShot,
            chainOfThought,
            systemUserSeparation,
        });
    }

    try {
        const client = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });

        const response = await client.chat.complete({
            model: 'mistral-small-latest',
            messages: [
                {
                    role: 'system',
                    content:
                        'You are PromptForge, an expert prompt engineer. Your job is to take the user\'s requirements and produce a single, high-quality, production-ready prompt that they can directly paste into an AI assistant. Return ONLY the finished prompt — no explanations, no meta-commentary.',
                },
                { role: 'user', content: metaPrompt },
            ],
            temperature: 0.7,
            maxTokens: 2000,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        console.error('Mistral API error, falling back to template:', error.message);
        return generateFallbackPrompt({
            goal,
            targetAI,
            tone,
            outputFormat,
            constraints,
            fewShot,
            chainOfThought,
            systemUserSeparation,
        });
    }
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function buildMetaPrompt({ goal, targetAI, tone, outputFormat, constraints, fewShot, chainOfThought, systemUserSeparation }) {
    let prompt = `Create an optimized prompt for ${targetAI} with the following requirements:\n\n`;
    prompt += `**Goal:** ${goal}\n`;
    prompt += `**Tone:** ${tone}\n`;
    prompt += `**Output Format:** ${outputFormat}\n`;

    if (constraints) {
        prompt += `**Additional Constraints:** ${constraints}\n`;
    }

    prompt += `\nThe prompt should:\n`;
    prompt += `- Be clear, specific, and well-structured\n`;
    prompt += `- Include a role instruction (e.g., "You are a…")\n`;
    prompt += `- Specify the desired output format and structure\n`;
    prompt += `- Include any necessary context or background information\n`;

    if (fewShot) {
        prompt += `- Include 2-3 few-shot examples to guide the AI\n`;
    }
    if (chainOfThought) {
        prompt += `- Use chain-of-thought reasoning ("Let's think step by step…")\n`;
    }
    if (systemUserSeparation) {
        prompt += `- Separate into a SYSTEM prompt and a USER prompt, clearly labeled\n`;
    }

    return prompt;
}

function generateFallbackPrompt({ goal, targetAI, tone, outputFormat, constraints, fewShot, chainOfThought, systemUserSeparation }) {
    const toneMap = {
        professional: 'in a professional and precise manner',
        casual: 'in a casual and conversational tone',
        technical: 'using technical language and detailed explanations',
        creative: 'with creativity and imaginative flair',
        academic: 'in an academic and scholarly tone',
        friendly: 'in a warm and friendly manner',
    };

    const formatMap = {
        code: 'well-commented, production-ready code',
        article: 'a well-structured article with headings and subheadings',
        research_paper: 'a formal research paper with abstract, methodology, results, and conclusion',
        email: 'a professional email',
        summary: 'a concise summary with key takeaways',
        instructions: 'step-by-step instructions',
        other: 'the most appropriate format for the request',
    };

    let result = '';

    if (systemUserSeparation) {
        result += `=== SYSTEM PROMPT ===\n\n`;
    }

    result += `You are an expert AI assistant optimized for ${targetAI}. `;
    result += `Respond ${toneMap[tone] || 'professionally'}.\n\n`;

    if (systemUserSeparation) {
        result += `Your task is to help the user with the following goal. Always provide your output as ${formatMap[outputFormat] || 'the most appropriate format'}.\n\n`;
        result += `=== USER PROMPT ===\n\n`;
    }

    if (chainOfThought) {
        result += `Let's approach this step by step.\n\n`;
    }

    result += `**Goal:** ${goal}\n\n`;
    result += `**Expected Output:** Please provide ${formatMap[outputFormat] || 'a detailed response'}.\n\n`;

    if (constraints) {
        result += `**Constraints & Requirements:**\n${constraints}\n\n`;
    }

    result += `**Formatting Guidelines:**\n`;
    result += `- Use clear headings and structure\n`;
    result += `- Be thorough yet concise\n`;
    result += `- Include relevant examples where helpful\n`;

    if (fewShot) {
        result += `\n**Example Interaction:**\n`;
        result += `User: "Explain [concept]"\n`;
        result += `Assistant: "[A clear, structured explanation following the tone and format above]"\n`;
        result += `\nNow, apply the same pattern to the goal above.\n`;
    }

    return result;
}

module.exports = { generateOptimizedPrompt };
