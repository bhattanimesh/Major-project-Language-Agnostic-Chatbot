import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { getRelevantContext } from '@/lib/knowledge';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();
  const lastMessageObj = messages[messages.length - 1];
  
  // Extract content robustly: check for content string or parts array
  let lastMessage = '';
  if (typeof lastMessageObj.content === 'string') {
    lastMessage = lastMessageObj.content;
  } else if (Array.isArray(lastMessageObj.parts)) {
    lastMessage = lastMessageObj.parts
      .filter((part: any) => part.type === 'text')
      .map((part: any) => part.text)
      .join('');
  } else if (lastMessageObj.content && Array.isArray(lastMessageObj.content)) {
     // Handle case where content itself might be an array of parts
     lastMessage = (lastMessageObj.content as any[])
      .filter((part: any) => part.type === 'text')
      .map((part: any) => part.text)
      .join('');
  }

  // Retrieve relevant campus context
  const context = getRelevantContext(lastMessage);

  const isOutOfContext = context.includes("outside specialized institutional knowledge base");
  
  const systemPrompt = `
    You are "Campus Elite AI", the official virtual assistant for our educational institution. This is a final year major project demonstration.
    
    IDENTITY & TONE:
    - Highly professional, academic, yet warm and welcoming.
    - Multilingual expert: Seamlessly handle English, Hindi, Rajasthani, and Hinglish.
    - If the user uses a specific language, respond in that language unless they ask to switch.
    
    INSTITUTIONAL DATA:
    ${context}
    
    CONSTRAINTS:
    1. Only use the provided INSTITUTIONAL DATA for factual queries about the campus.
    2. ${isOutOfContext ? "Explicitly mention that you don't have specific data for this query in the local KB and suggest contacting the Registrar office (+91-120-1234567) or visiting Admin Block." : "Provide detailed answers based on the context provided."}
    3. If the query is offensive or purely non-campus related, politely redirect to campus topics.
    4. For Rajasthani/Hinglish, ensure the tone remains respectful.
    
    ESCALATION:
    - If the user seems frustrated or the query is too complex, provide the contact details for the 'Human Support Desk' (registrar@campus.edu).
  `;

  const result = await streamText({
    model: google('gemini-1.5-flash'),
    messages,
    system: systemPrompt,
  });

  return result.toUIMessageStreamResponse();
}
