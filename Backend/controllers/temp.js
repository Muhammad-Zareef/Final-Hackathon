const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
require("dotenv").config();

const auth = async (req, res) => {
    const { user } = req.user;
    res.send({ status: 200, user, message: "Welcome User" });
}

const AI = async (req, res) => {
    try {
        const prompt = `
            You are a resume–job matching and analysis engine.
            You will be given:
            1) Resume text
            2) A Job object in JSON containing: companyName, position, description, and status

            Analyze the resume text and match it specifically against the provided job.
            RETURN ONLY VALID JSON.
            Do NOT include explanations, markdown, comments, or extra text.
            Return JSON in exactly this structure without markdown fences:
            {
                "resumeScore": number,
                "atsScore": number,
                "jobMatchPercentage": number,
                "missingSkills": ["string", "string", ...],
                "suggestions": ["string", "string", ...],
                "correctedVersion": "string"
            }

            Rules:
            - "resumeScore" must be between 0 and 100 and represent overall resume quality
            - "atsScore" must be between 0 and 100 and represent ATS compatibility
            - "jobMatchPercentage" must be between 0 and 100 and represent how well the resume matches the provided job description
            - "missingSkills" must list key skills required by the provided job description that are missing or weak in the resume
            - "suggestions" must be short, clear, actionable bullet-point improvements tailored to the provided job
            - "correctedVersion" must be a clean, professionally rewritten, ATS-optimized version of the resume tailored to the provided job
            - Do NOT escape newlines manually — return valid JSON automatically
            - Do NOT return anything outside the JSON object

            Input:
            {
                "resumeText": """
                ${resumeText}
                """,
                "job": {
                    "companyName": "${job.company}",
                    "position": "${job.position}",
                    "description": """
                    ${job.description}
                    """,
                    "status": "open"
                }
            }
        `;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        console.log(response.text);
        // const aiData = safeJsonParse(response.text);
        // const newResume = new Resume({
        //     userId: user.id,
        //     userName: user.name,
        //     userEmail: user.email,
        //     originalText: resumeText,
        //     aiImprovedText: aiData.correctedVersion,
        //     aiScore: aiData.resumeScore,
        //     atsScore: aiData.atsScore,
        //     jobMatchPercentage: aiData.jobMatchPercentage,
        //     missingSkills: aiData.missingSkills,
        //     suggestions: aiData.suggestions
        // });
        // await newResume.save();
        res.status(200).send({ status: 200, message: "Response generated successfully" });
    } catch (err) {
        res.status(500).json({ status: 500, success: false, message: "Internal Server Error", });
    }
}

module.exports = { auth, AI };