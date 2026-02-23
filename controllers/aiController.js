const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

class AIController {

  static async recommendBuild(req, res, next) {
    try {

      const { prompt } = req.body;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a PC hardware expert. Recommend PC components based on user request. Return clean list format."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7
      });

      res.json({
        recommendation: completion.choices[0].message.content
      });

    } catch (err) {
      // Handle OpenAI API errors
      if (err.status === 429) {
        return res.status(429).json({
          message: "OpenAI API quota exceeded. Please check your billing and try again later."
        });
      }

      if (err.status === 401) {
        return res.status(401).json({
          message: "OpenAI API key is invalid or missing."
        });
      }

      next(err);
    }
  }

}

module.exports = AIController;
