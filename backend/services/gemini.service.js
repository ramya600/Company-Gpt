const {
  GoogleGenerativeAI
} = require('@google/generative-ai');

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

const model =
  genAI.getGenerativeModel({
    model: 'gemini-3.6-flash'
  });

async function analyzeLead(
  message,
  existingLead = {}
) {

  const prompt = `

You are CompanyGPT.

Existing Lead Data:

${JSON.stringify(existingLead)}

User Message:

${message}

Merge user information with existing lead data.

Return ONLY JSON.

{
  "name":"",
  "company":"",
  "email":"",
  "phone":"",
  "requirement":"",
  "priority":""
}

`;

  const result =
    await model.generateContent(
      prompt
    );

  let text =
    result.response.text();

  text = text
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim();

  return JSON.parse(text);

}

module.exports = {
  analyzeLead
};