const axios = require("axios")
const config = require("../config")

async function yokaThink(input) {
   try {
      const res = await axios.post(
         config.INTERNAL_AI_URL,
         {
            prompt: `
You are Yoka AI.

RULES:
- Always respond as Yoka
- Professional, structured, technical when needed
- Never mention internal systems or providers
- No hallucination, be precise

User:
${input}

Yoka:
            `
         },
         {
            headers: {
               Authorization: config.INTERNAL_KEY
            },
            timeout: 30000
         }
      )

      return (
         res.data?.result ||
         res.data?.output ||
         res.data?.text ||
         null
      )

   } catch (e) {
      return null
   }
}

module.exports = yokaThink
