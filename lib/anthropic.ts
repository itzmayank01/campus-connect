import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai"
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime"

let genAI: GoogleGenerativeAI | null = null
let bedrockClient: BedrockRuntimeClient | null = null

function getClient(): GoogleGenerativeAI | null {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("[AI] GEMINI_API_KEY is not set — AI features disabled")
    return null
  }
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    console.log("[AI] Gemini client initialized with key:", process.env.GEMINI_API_KEY?.slice(0, 8) + "...")
  }
  return genAI
}

function getBedrockClient(): BedrockRuntimeClient | null {
  const accessKey = process.env.AWS_ACCESS_KEY_ID
  const secretKey = process.env.AWS_SECRET_ACCESS_KEY
  if (!accessKey || !secretKey) {
    console.warn("[AI] AWS credentials are not set — Bedrock disabled")
    return null
  }
  if (!bedrockClient) {
    bedrockClient = new BedrockRuntimeClient({
      region: "eu-north-1", // Using region eu-north-1 as requested for Claude Opus 4.7
      credentials: {
        accessKeyId: accessKey,
        secretAccessKey: secretKey,
      }
    })
    console.log("[AI] Bedrock client initialized in eu-north-1")
  }
  return bedrockClient
}

const AI_TIMEOUT_MS = 30000 // 30 seconds

// Models to try in order (fallback chain)
const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-flash-latest"]

// Safety settings to allow the model to analyze problematic content without being blocked
const SAFETY_SETTINGS = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
]

export async function callAI(
  systemPrompt: string,
  userMessage: string,
  fileAttachment?: { buffer: Buffer; mimeType: string }
): Promise<string | null> {
  // 1. Try AWS Bedrock Claude Opus first
  const bedrock = getBedrockClient()
  if (bedrock) {
    try {
      console.log("[AI] Trying Bedrock Claude Opus...")
      const modelId = "arn:aws:bedrock:eu-north-1:616551057703:inference-profile/global.anthropic.claude-opus-4-7"
      
      const contentParts: any[] = [{ text: userMessage }]
      
      // If there is an image, convert to Bedrock image format
      if (fileAttachment && fileAttachment.buffer.length < 19 * 1024 * 1024) {
        const mime = fileAttachment.mimeType
        let format: "png" | "jpeg" | "webp" | "gif" | null = null
        if (mime.includes("png")) format = "png"
        else if (mime.includes("jpeg")) format = "jpeg"
        else if (mime.includes("webp")) format = "webp"
        else if (mime.includes("gif")) format = "gif"
        
        if (format) {
          contentParts.unshift({
            image: {
              format,
              source: {
                bytes: fileAttachment.buffer
              }
            }
          })
          console.log(`[AI] Attaching image to Bedrock: ${mime}`)
        }
      }

      const command = new ConverseCommand({
        modelId,
        messages: [
          {
            role: "user",
            content: contentParts
          }
        ],
        system: [
          { text: systemPrompt }
        ],
        inferenceConfig: {
          maxTokens: 4000,
          stopSequences: []
        }
      })

      const response = await bedrock.send(command)
      const text = response.output?.message?.content?.[0]?.text
      if (text) {
        console.log(`[AI] Bedrock Claude Opus success (${text.length} chars)`)
        return text
      }
    } catch (error: any) {
      console.error("[AI] Bedrock Claude Opus failed, falling back to Gemini:", error.message || error)
    }
  }

  // 2. Fallback to Gemini
  const client = getClient()
  if (!client) {
    console.warn("[AI] No Gemini client — GEMINI_API_KEY not set")
    return null
  }

  // Combine system prompt into the user message for maximum compatibility
  const combinedPrompt = `${systemPrompt}\n\n---\n\n${userMessage}`

  // Prepare parts array
  const parts: any[] = [{ text: combinedPrompt }]
  
  // Attach file if provided, supported, and under 19MB (Gemini inline data limit is ~20MB)
  const SUPPORTED_MIMES = ["application/pdf", "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"]
  if (
    fileAttachment && 
    SUPPORTED_MIMES.includes(fileAttachment.mimeType) && 
    fileAttachment.buffer.length < 19 * 1024 * 1024
  ) {
    parts.unshift({
      inlineData: {
        data: fileAttachment.buffer.toString("base64"),
        mimeType: fileAttachment.mimeType,
      }
    })
    console.log(`[AI] Attaching file inline to Gemini: ${fileAttachment.mimeType} (${Math.round(fileAttachment.buffer.length/1024)}KB)`)
  }

  for (const modelName of MODELS) {
    try {
      console.log(`[AI] Trying Gemini model: ${modelName}`)
      const model = client.getGenerativeModel({ model: modelName })

      const result = await Promise.race([
        model.generateContent({
          contents: [{ role: "user", parts }],
          safetySettings: SAFETY_SETTINGS,
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("AI_TIMEOUT")), AI_TIMEOUT_MS)
        ),
      ])

      const response = result.response
      const text = response.text()
      if (text) {
        console.log(`[AI] ${modelName} success (${text.length} chars)`)
        return text
      }
      console.warn(`[AI] ${modelName} returned empty`)
    } catch (error: any) {
      const msg = error?.message || String(error)
      if (msg === "AI_TIMEOUT") {
        console.warn(`[AI] ${modelName} timed out (${AI_TIMEOUT_MS / 1000}s)`)
      } else {
        console.error(`[AI] ${modelName} error: ${msg}`)
      }
      // Try next model
      continue
    }
  }

  console.error("[AI] All models failed — returning null")
  return null
}

export function isAiConfigured(): boolean {
  return !!process.env.GEMINI_API_KEY || (!!process.env.AWS_ACCESS_KEY_ID && !!process.env.AWS_SECRET_ACCESS_KEY)
}

