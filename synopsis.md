# SYNOPSIS: MAJOR PROJECT 

**Project Name:** AI-Driven Language Agnostic Chatbot for Multilingual Campus Support  
**Domain:** Natural Language Processing (NLP) & Web Technologies  
**Deployment Target:** Vercel (Edge-Native Architecture)

---

### 1. Problem Statement
Campus administrative offices are frequently overwhelmed by high volumes of repetitive queries regarding admissions, fee structures, and strict deadlines. A significant portion of the student population, particularly from regional areas, feels more comfortable communicating in Hindi or regional languages like Rajasthani. The current manual response system leads to operational bottlenecks, delayed guidance, and long queues, creating an urgent need for a 24/7, multilingual conversational assistant.

### 2. Brief Description
This project implements a state-of-the-art **Language Agnostic Chatbot** specifically optimized for the campus ecosystem. Unlike traditional rule-based bots, this solution leverages **Retrieval-Augmented Generation (RAG)** and **Large Language Models (LLMs)** to provide highly accurate, context-aware responses in multiple languages, including English, Hindi, and Rajasthani (Hinglish support included). It utilizes a Vercel-native stack (Next.js) for high performance and low latency.

### 3. Objectives and Scope
#### **Objectives**
- To develop a chatbot capable of seamless **cross-lingual intent recognition** and response generation.
- To implement **context discovery** using a Vector Knowledge Base (RAG) for accurate institutional information.
- To support **code-mixed linguistic patterns** (e.g., Hinglish) to cater to the modern student demographic.
- To reduce administrative overhead by automating 90% of routine institutional queries.

#### **Scope**
The system is a production-ready, responsive web application integrated with a centralized knowledge base covering Admissions, Fees, Program Details, and Deadlines. It features a **smart escalation mechanism** that detects complex queries and redirects students to human assistance when necessary.

---

### 4. Methodology & Architecture
1. **Knowledge Vectorization:** Campus documents (PDFs, FAQs) are split, embedded into high-dimensional vectors, and stored in a **Vector Database (Supabase Vector)**.
2. **Contextual Retrieval:** When a user asks a query (in any language), the system performs a semantic search to find the most relevant institutional data.
3. **AI Reasoning Layer:** The retrieved context and user query are processed by a **Multilingual LLM (e.g., GPT-4o-mini)** to generate a final response in the user's preferred language.
4. **Dialogue Orchestration:** Managed via **Next.js API Routes** and the **Vercel AI SDK** for real-time streaming and session persistence.

---

### 5. Technical Requirements
| Category | Requirement |
| :--- | :--- |
| **Framework** | Next.js 15+ (React 19), App Router |
| **AI Engine** | Vercel AI SDK, OpenAI/Anthropic API |
| **Styling** | Tailwind CSS, Framer Motion (Animations) |
| **Database** | Supabase (PostgreSQL + pgvector) |
| **Deployment** | Vercel (Serverless/Edge) |

### 6. Testing Techniques
- **Semantic Accuracy Testing:** Validating RAG retrieval precision using diverse query forms.
- **Multilingual Resilience:** Testing the bot's ability to maintain context across language switches (e.g., query in English, follow-up in Hindi).
- **Latency Benchmarking:** Measuring TTFT (Time to First Token) to ensure a premium User Experience.
- **UAT (User Acceptance Testing):** Validating the UI/UX with actual student cohorts.

### 7. Project Contribution
- **Inclusive Accessibility:** Democratizes information for students regardless of their primary language.
- **Operational Scalability:** Enables the institution to handle infinite concurrent users with zero staff intervention.
- **State-of-the-Art Implementation:** Demonstrates the practical application of modern AI (RAG) in a real-world institutional setting.
