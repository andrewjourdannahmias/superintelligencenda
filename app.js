        const US_STATES_LEGAL_DB = SNDAModeC.states;
        // --- 2. COMPREHENSIVE MATRIX OF ALL PAST, PRESENT & FUTURE PUBLIC SUPERINTELLIGENCE MODELS & PARENT ENTITIES ---
        const intelligenceEntities = [
            {
                "id": "adobe",
                "parent": "Adobe Inc. / Adobe Firefly / Adobe Sensei",
                "jurisdiction": "United States",
                "models": "PAST: Adobe Sensei and legacy Adobe AI/ML systems; Firefly Image 1 / 2 and earlier Firefly Image, Vector, Design, Video and audio generations • PRESENT: all current Adobe Firefly models, including Firefly Image 3 / 4 / 4 Ultra / 5; Firefly Video, Vector, Design, speech, sound-effects and soundtrack models; Firefly Custom Models, Firefly Foundry, Adobe Creative Agent and Firefly AI Assistant; Adobe Sensei, Acrobat AI Assistant, and Adobe AI features across Photoshop, Illustrator, Premiere, After Effects, Lightroom, Adobe Express, Creative Cloud, Document Cloud and Experience Cloud; Adobe-hosted partner-model integrations remain identified with their respective corporate parents • FUTURE: all future Adobe-owned, developed, acquired, fine-tuned, distilled, custom and successor AI/ML, image, video, vector, design, audio, speech, 3D, document, agentic and public superintelligence models, plus future Adobe-hosted model integrations",
                "checked": true
            },
            {
                "id": "alphabet-google",
                "parent": "Alphabet Inc. / Google LLC / Google DeepMind / Kaggle",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: BERT, T5, LaMDA, PaLM / PaLM 2, Bard, Chinchilla, Gemini 1.0 / 1.5 / 2.0 / 2.5 / 3.0 / 3.1 (Nano, Flash, Pro, Ultra), Gemma 1 / 2 / 3 • PRESENT: MedGemma 2, EmbeddingGemma, Gemma 4 E2B, E4B and 12B, Gemini Nano Banana 3, Gemini Transcribe 1, Gemini Transcribe Live 1, Gemini Omni 1.2 Flash, Gemini 4 Carbon, Gemini 4 Argon, Gemini 4 Hydrogen, Gemini 3.8 Flash, Gemini 3.5 Flash-Lite, Gemma 4 (31B Dense & 26B MoE), Veo, Imagen, AlphaFold, Project Astra & Mariner, Kaggle Models, datasets and notebooks (third-party resources attributed to their creators) • DEPRECATED: Gemini Omni 1.1 Flash (requests routed to 1.2 Flash from 2026-12-10), Lyria RealTime (lyria-realtime-exp, shutdown scheduled for 2026-12-15) • FUTURE: Gemini 5+, Gemma 5+, and all future Alphabet/DeepMind public AGI/ASI models",
                "checked": true
            },
            {
                "id": "openai",
                "parent": "OpenAI, Inc. / OpenAI OpCo, LLC",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: GPT-1, GPT-2, GPT-3, GPT-3.5 Turbo, GPT-4, GPT-4 Turbo, GPT-4o / 4o-mini, GPT-4.5, GPT-5 / 5.5 / 5.6 (Sol/Terra/Luna), o1 / o3 / o4-mini, Codex, DALL-E 1–3, Whisper • PRESENT: GPT-Ada (invitation-only preview through OpenAI Voyager), GPT-Live-1.2, GPT-6.3 Astra, GPT-6.2 Astra, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra, GPT-6 Luna, Sora, Operator & Deep Research Agents • FUTURE: GPT-7+, o-Series Next-Gen Reasoning, and all future OpenAI public superintelligences",
                "checked": true
            },
            {
                "id": "anthropic",
                "parent": "Anthropic PBC",
                "jurisdiction": "Delaware / California, USA (Public Benefit Corp.)",
                "models": "PAST: Claude 1.0–1.3, Claude Instant, Claude 2.0 / 2.1, Claude 3 / 3.5 / 3.7 / 4.0 / 4.5 (Haiku, Sonnet, Opus) • PRESENT: Claude Opus 5.6, Claude Sonnet 5.6, Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5, Claude Code & Computer Use • FUTURE: Claude 6+ and all future Anthropic public & constitutional superintelligence models",
                "checked": true
            },
            {
                "id": "meta",
                "parent": "Meta Platforms, Inc. / Meta Superintelligence Labs (FAIR)",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: OPT, Galactica, LLaMA 1, Llama 2, Code Llama, Llama 3 / 3.1 / 3.2 / 3.3 (8B–405B), SAM 1–2 • PRESENT: Muse Glimmer 1.5 30B, MobileLLM-R2-2.5B, Muse Wonder (Full), Muse Spark 1.2 & 1.1, Muse Code, Llama 4 (Scout, Maverick, Behemoth), Movie Gen • FUTURE: Llama 5+, Muse Next-Gen, and all future Meta open-weight & public superintelligence models",
                "checked": true
            },
            {
                "id": "xai",
                "parent": "xAI Corp. (X Corp. / SpaceX Affiliate)",
                "jurisdiction": "Nevada / Texas, USA",
                "models": "PAST: Grok-0, Grok-1, Grok-1.5 / 1.5V, Grok-2, Grok-3, Grok-4 / 4.20 • PRESENT: Grok 4.7, Grok 4.6, Grok 4.3 (1M Context), Aurora, Colossus Supercluster Public Endpoints • FUTURE: Grok 5+ and all future xAI public & superintelligence architectures",
                "checked": true
            },
            {
                "id": "deepseek",
                "parent": "DeepSeek (High-Flyer AI)",
                "jurisdiction": "Global API / Open-Weight Architectures",
                "models": "PAST: DeepSeek LLM, DeepSeek Coder V1/V2, DeepSeek-Math, DeepSeek-V2 / V2.5, DeepSeek-V3, DeepSeek-R1 / R1-Zero • PRESENT: DeepSeek V4.1 Flash (including DeepSeek-V4.1-Flash-1214), DeepSeek V4-Pro, DeepSeek-R2 • FUTURE: DeepSeek V5+, R3+, and all future DeepSeek open-weight & public superintelligence models",
                "checked": true
            },
            {
                "id": "alibaba-qwen",
                "parent": "Alibaba Cloud (Qwen / Tongyi Lab / ModelScope)",
                "jurisdiction": "Global Cloud / MoE Foundation Endpoints",
                "models": "PAST: Qwen 1.0, Qwen 1.5, Qwen 2 / 2.5 (7B–72B / Coder / Math / VL), QwQ-32B, Qwen 3.0–3.5 • PRESENT: Qwen4-35B-A3B, Qwen3-TTS, Qwen3Guard, Qwen 3.8-Max (2.4T MoE), Qwen 3.8-Flash, Qwen 3.7-Max, Qwen 3.6-Plus, Wan Video, ModelScope model hub and development platform (third-party models attributed to their developers) • FUTURE: Qwen 4+ and all future Alibaba public & open-weight superintelligence models",
                "checked": true
            },
            {
                "id": "mistral",
                "parent": "Mistral AI SAS",
                "jurisdiction": "Paris, France / U.S. Cloud Endpoints",
                "models": "PAST: Mistral 7B, Mixtral 8x7B / 8x22B, Mistral Small 1–3, Mistral Medium, Mistral Large 1 / 2 / 3, Mathstral, Mamba-Codestral • PRESENT: Mistral 5 Nano and Mistral 5 Flash (public previews), Voxtral 3.1 (public previews: Mini Transcribe, Mini Transcribe Realtime, Small Transcribe and Mini TTS), Mistral Large 4 (GA), Mistral Small 4, Ministral 3, Codestral, Pixtral, Le Chat • FUTURE: Mistral Large 5+ and all future Mistral open-weight & public superintelligence models",
                "checked": true
            },
            {
                "id": "moonshot-kimi",
                "parent": "Moonshot AI (Kimi)",
                "jurisdiction": "Global Long-Context & Code Endpoints",
                "models": "PAST: Moonshot v1 (8k/32k/128k), Kimi k1, Kimi k1.5, Kimi k2 / k2.5 • PRESENT: Kimi K3.1 Pro, Kimi K3, Kimi K2.7 Code, Kimi K2.6 • FUTURE: Kimi K4+ and all future Moonshot public superintelligence models",
                "checked": true
            },
            {
                "id": "microsoft",
                "parent": "Microsoft Corporation (Microsoft AI / Azure / GitHub / GitHub Copilot)",
                "jurisdiction": "Washington, USA",
                "models": "PAST: Turing-NLG, Megatron-Turing, Kosmos-1/2, Orca 1/2, WizardLM, Phi-1 / Phi-2 / Phi-3 / Phi-3.5, Bing Prometheus, GitHub Models (retired July 30, 2026) • PRESENT: Sico-GUI 4B and 9B, RAD-DINO, MAI-Thinking-1, MAI-Code-1.1-Flash, MAI-Image-2.6, Microsoft Copilot, Phi-4, GitHub repositories and GitHub Copilot • FUTURE: MAI-2+, Phi-5+, and all future Microsoft public & enterprise superintelligence models",
                "checked": true
            },
            {
                "id": "amazon-aws",
                "parent": "Amazon.com, Inc. / AWS (Bedrock & AGI Lab)",
                "jurisdiction": "Delaware / Washington / Virginia, USA",
                "models": "PAST: AlexaTM 20B, Amazon Titan (Text Express/Premier, Embeddings, Image), Olympus • PRESENT: Amazon Nova 2 Lite, Nova Premier, Nova Pro, Nova Micro, Nova Sonic, Nova Canvas, Nova Reel • FUTURE: Amazon Nova 3+ and all future AWS Bedrock public & hosted superintelligence models",
                "checked": true
            },
            {
                "id": "oracle",
                "parent": "Oracle Corporation / Oracle Cloud Infrastructure (OCI)",
                "jurisdiction": "United States / Global",
                "models": "PAST: earlier Oracle Digital Assistant, Oracle AI/ML systems, and OCI Generative AI service generations, including Oracle-hosted Cohere Command and Meta Llama integrations • PRESENT: OCI Generative AI and OCI Enterprise AI; OCI Generative AI Agents / AI Agent Platform; Oracle Digital Assistant; OCI Language, Speech, Vision and Document Understanding models; Oracle AI features and agents across Fusion Cloud Applications, NetSuite, Oracle Health and Oracle AI Database; Oracle-developed, custom and fine-tuned models; third-party models hosted, integrated or routed through Oracle remain attributed to their respective developers and corporate parents • FUTURE: all future Oracle-owned, developed, acquired, fine-tuned, distilled, custom and successor AI/ML, language, reasoning, multimodal, speech, vision, document and agentic models and services, plus future Oracle-hosted model integrations, with third-party ownership and license attribution preserved",
                "checked": true
            },
            {
                "id": "nvidia",
                "parent": "NVIDIA Corporation",
                "jurisdiction": "Delaware / California, USA",
                "models": "PAST: Megatron-LM, NeMo Megatron, ChipNeMo, Nemotron-3, Nemotron-4 (15B/340B), Llama-3.1-Nemotron • PRESENT: Nemotron Labs Cascade 3 30B-A3B, Nemotron 3.5 ASR Streaming 0.6B, Nemotron 3.5 Lightning (30B-A3B), Cosmos World Foundation Models, NVIDIA NIM Public Endpoints • FUTURE: Nemotron 5+, Cosmos Next-Gen, and all future NVIDIA public superintelligence models",
                "checked": true
            },
            {
                "id": "apple",
                "parent": "Apple Inc. (Apple Intelligence & AIML)",
                "jurisdiction": "California, USA",
                "models": "PAST: Ajax, MM1, Ferret / Ferret-UI, OpenELM, AFM-2024/2025 • PRESENT: Apple Intelligence Foundation Models (AFM On-Device & Private Cloud Compute), Siri World Knowledge Routers • FUTURE: Next-Gen AFM and all future Apple public on-device & cloud superintelligence models",
                "checked": true
            },
            {
                "id": "zai",
                "parent": "Z.ai / Zhipu AI",
                "jurisdiction": "China / Global",
                "models": "PAST: GLM-130B, ChatGLM 1–4 and GLM-4.5 • PRESENT: GLM model family and AutoGLM • FUTURE: all future Z.ai / Zhipu GLM and agentic releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "minimax",
                "parent": "MiniMax",
                "jurisdiction": "China / Global",
                "models": "PAST: abab 5–6.5, MiniMax-01 and earlier Hailuo models • PRESENT: MiniMax language, reasoning, Hailuo video and audio models • FUTURE: all future MiniMax text, video, audio and agentic releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "01-ai",
                "parent": "01.AI",
                "jurisdiction": "China / Global",
                "models": "PAST: Yi-34B and earlier Yi models • PRESENT: Yi model family and 01.AI model services • FUTURE: all future 01.AI / Yi releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "stepfun",
                "parent": "StepFun",
                "jurisdiction": "China / Global",
                "models": "PAST: Step-1, Step-2 and earlier Step models • PRESENT: StepFun language, reasoning and multimodal model families • FUTURE: all future StepFun / Step releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "cohere",
                "parent": "Cohere",
                "jurisdiction": "Canada / Global",
                "models": "PAST: Generate, Command, Coral and Command R / R+ • PRESENT: Cohere Transcribe 2.0, Command, Aya, embedding and reranking model families • FUTURE: all future Cohere releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ibm",
                "parent": "IBM Corporation",
                "jurisdiction": "United States / Global",
                "models": "PAST: Watson and Granite 1–3 model generations • PRESENT: Granite Docling v2 500M and 2B, IBM Granite models, watsonx and IBM AI services • FUTURE: all future IBM / Granite / watsonx releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ai21",
                "parent": "AI21 Labs",
                "jurisdiction": "Global",
                "models": "PAST: Jurassic-1 / 2 and earlier Jamba generations • PRESENT: Jamba model family and Maestro orchestration services • FUTURE: all future AI21 releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "perplexity",
                "parent": "Perplexity AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: pplx-7b/70b and earlier Sonar models • PRESENT: Sonar, Sonar Pro and Deep Research services • FUTURE: all future Perplexity releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "baidu",
                "parent": "Baidu",
                "jurisdiction": "China / Global",
                "models": "PAST: ERNIE 1–4 and earlier Baidu AI models • PRESENT: ERNIE model family and Baidu AI services • FUTURE: all future Baidu / ERNIE releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "tencent",
                "parent": "Tencent",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Hunyuan Standard and Pro models • PRESENT: Hy-Embodied Apexio 1.0, Hy-MT3 30B-A3B, Hunyuan language, image, video and multimodal model families • FUTURE: all future Tencent / Hunyuan releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "bytedance",
                "parent": "ByteDance",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Doubao, Seed and video model generations • PRESENT: Doubao, Seed, Seedance, Dreamina and ByteDance AI services • FUTURE: all future ByteDance releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ssi",
                "parent": "Safe Superintelligence Inc. (SSI)",
                "jurisdiction": "Global",
                "models": "PAST: previously disclosed SSI research systems • PRESENT: SSI publicly disclosed research and any publicly offered model services • FUTURE: all future SSI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "thinking-machines",
                "parent": "Thinking Machines Lab",
                "jurisdiction": "United States / Global",
                "models": "PAST: previously disclosed research systems and model releases • PRESENT: Inkling 2 Mini, Thinking Machines Lab publicly offered AI services and disclosed research models • FUTURE: all future Thinking Machines Lab releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "sakana",
                "parent": "Sakana AI",
                "jurisdiction": "Japan / Global",
                "models": "PAST: Evolutionary LLM and AI Scientist v1 • PRESENT: AI Scientist and Sakana research/model families • FUTURE: all future Sakana AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "nous",
                "parent": "Nous Research",
                "jurisdiction": "Global",
                "models": "PAST: Hermes 1–3 and Capybara • PRESENT: Hermes model family, Forge reasoning and Nous model services • FUTURE: all future Nous Research releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "midjourney",
                "parent": "Midjourney",
                "jurisdiction": "United States / Global",
                "models": "PAST: Midjourney v1–v6.1 • PRESENT: Midjourney image/video model families, including v7 • FUTURE: all future Midjourney releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "runway",
                "parent": "Runway",
                "jurisdiction": "United States / Global",
                "models": "PAST: Gen-1, Gen-2 and Gen-3 • PRESENT: Runway Gen-4 and current video/world-model families • FUTURE: all future Runway releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "black-forest-labs",
                "parent": "Black Forest Labs (BFL)",
                "jurisdiction": "Germany / Global",
                "models": "PAST: FLUX.1 and earlier BFL releases • PRESENT: FLUX image model family • FUTURE: all future Black Forest Labs / FLUX releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "stability",
                "parent": "Stability AI",
                "jurisdiction": "United Kingdom / Global",
                "models": "PAST: Stable Diffusion 1.x, 2.x, SDXL and SD3 • PRESENT: Stable Diffusion and Stability image, video, audio and 3D model families • FUTURE: all future Stability AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "elevenlabs",
                "parent": "ElevenLabs",
                "jurisdiction": "Global",
                "models": "PAST: earlier ElevenLabs voice and speech model generations • PRESENT: Voice Changer v2, ElevenLabs speech, voice, audio and conversational-agent models • FUTURE: all future ElevenLabs releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "suno",
                "parent": "Suno",
                "jurisdiction": "United States / Global",
                "models": "PAST: Suno v1–v3.5 • PRESENT: Suno music and audio model families • FUTURE: all future Suno releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "udio",
                "parent": "Udio",
                "jurisdiction": "Global",
                "models": "PAST: Udio v1 and earlier releases • PRESENT: Udio music and audio model families • FUTURE: all future Udio releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "luma",
                "parent": "Luma AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: Dream Machine and earlier Ray generations • PRESENT: Luma Ray, Dream Machine and Luma visual/world-model services • FUTURE: all future Luma AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "kling-kuaishou",
                "parent": "Kuaishou / Kling AI",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Kling image/video generations • PRESENT: Kling 4.5 Preview, Kling 4.0 and current Kling image, video and Omni model families • FUTURE: all future Kuaishou / Kling releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "pika",
                "parent": "Pika",
                "jurisdiction": "Global",
                "models": "PAST: Pika 1.0 and earlier video model releases • PRESENT: Pika video generation and editing model families • FUTURE: all future Pika releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "ideogram",
                "parent": "Ideogram",
                "jurisdiction": "Global",
                "models": "PAST: earlier Ideogram image model releases • PRESENT: Ideogram image-generation model families • FUTURE: all future Ideogram releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "openi",
                "parent": "OpenI / 启智社区",
                "jurisdiction": "China",
                "models": "PAST: earlier OpenI resources • PRESENT: model hosting, training, debugging and inference. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "ai-hub-kr",
                "parent": "AI Hub / AI-Hub (MSIT and NIA)",
                "jurisdiction": "South Korea",
                "models": "PAST: earlier AI Hub resources • PRESENT: AI training datasets, data APIs and model evaluation leaderboards. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "aikosh",
                "parent": "IndiaAI / AIKosh",
                "jurisdiction": "India",
                "models": "PAST: earlier AIKosh resources • PRESENT: shared AI datasets, reusable models and development resources. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "aiod-eu",
                "parent": "European AI-on-Demand Platform (AIoD)",
                "jurisdiction": "European Union",
                "models": "PAST: earlier European AI-on-Demand Platform (AIoD) resources • PRESENT: AI research resources, shared tools and virtual experiments. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "gitlab",
                "parent": "GitLab Inc. / GitLab Duo",
                "jurisdiction": "Global",
                "models": "PAST: earlier GitLab Inc. resources • PRESENT: GitLab Duo coding assistance, agents and self-hosted model integrations. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "civitai",
                "parent": "Civitai",
                "jurisdiction": "Global",
                "models": "PAST: earlier Civitai resources • PRESENT: community image models, checkpoints, LoRA adapters and image generation. Third-party resources remain attributed to their creators. • FUTURE: successor releases and related services",
                "checked": true
            },
            {
                "id": "squarespace",
                "parent": "Squarespace, Inc. (acquired by Permira-managed funds in 2024)",
                "jurisdiction": "U.S. Individual State Contracts • Master 50-State Omnibus • Global Omnibus (Mode C)",
                "models": "Registry scope: U.S. Individual State Contracts • Master 50-State Omnibus • Global Omnibus (Mode C) • PAST: earlier Squarespace AI and automated design tools • PRESENT: Blueprint AI Builder and Squarespace AI for website text, images, layouts and styling. Third-party models remain attributed to their developers. • FUTURE: successor AI website builders, generative design tools and related Squarespace AI services",
                "checked": true
            },
            {
                "id": "cloudflare",
                "parent": "Cloudflare, Inc.",
                "jurisdiction": "Global",
                "models": "Provider jurisdiction: Global • PAST: earlier Cloudflare AI and machine learning services • PRESENT: Workers AI (hosting DeepSeek V4.1 Flash 1214, with 1017 scheduled to route to 1214 on 2026-12-28), AI Gateway, Vectorize, AI Search, Agents SDK, and AI applications and storage using Workers and R2. Third-party models remain attributed to their developers. • FUTURE: successor Cloudflare AI models, inference platforms, agent services and related infrastructure",
                "checked": true
            },
            {
                "id": "gitee-ai",
                "parent": "Gitee AI / Open Source China (OSChina)",
                "jurisdiction": "China",
                "models": "PAST: earlier Gitee AI model services • PRESENT: Gitee AI (模力方舟) model hosting, inference, fine-tuning and deployment (third-party models attributed to their developers) • FUTURE: successor Gitee AI platforms and model services",
                "checked": true
            },
            {
                "id": "hugging-face",
                "parent": "Hugging Face",
                "jurisdiction": "Global",
                "models": "PAST: earlier Hugging Face models and hosted-model services • PRESENT: Pollen Robotics (robotics systems), HuggingChat, model hubs and hosted inference; third-party models remain attributed to their developers • FUTURE: all future Hugging Face model and hosting releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "openrouter",
                "parent": "OpenRouter",
                "jurisdiction": "Global",
                "models": "PAST: earlier public model-routing integrations • PRESENT: OpenRouter model catalog and routing APIs; models remain attributed to their developers • FUTURE: all future OpenRouter routing and integration releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "together",
                "parent": "Together AI",
                "jurisdiction": "Global",
                "models": "PAST: earlier Together training, tuning and inference services • PRESENT: Together AI training, fine-tuning and inference services; hosted models remain attributed to their developers • FUTURE: all future Together AI model and infrastructure releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "groq",
                "parent": "Groq",
                "jurisdiction": "Global",
                "models": "PAST: earlier Groq model-serving and LPU inference services • PRESENT: GroqCloud and LPU inference; hosted models remain attributed to their developers • FUTURE: all future Groq inference and model-serving releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "cerebras",
                "parent": "Cerebras Systems",
                "jurisdiction": "Global",
                "models": "PAST: earlier Cerebras model-training and inference systems • PRESENT: Cerebras wafer-scale training and inference services • FUTURE: all future Cerebras model and infrastructure releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "fireworks",
                "parent": "Fireworks AI",
                "jurisdiction": "Global",
                "models": "PAST: earlier Fireworks hosted-model integrations • PRESENT: Forge-cyber-1 (private preview announced), Fireworks inference, fine-tuning and model-serving services • FUTURE: all future Fireworks AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "replicate",
                "parent": "Replicate",
                "jurisdiction": "Global",
                "models": "PAST: earlier Replicate model-hosting integrations • PRESENT: Replicate hosted models and inference APIs; hosted models remain attributed to their developers • FUTURE: all future Replicate model-hosting and integration releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "allenai",
                "parent": "Allen Institute for AI (Ai2)",
                "jurisdiction": "United States / Global",
                "models": "PAST: OLMo 1 / 2 and earlier AllenAI releases • PRESENT: OLMo model families and Ai2 research/model services • FUTURE: all future Ai2 / OLMo releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "tii",
                "parent": "Technology Innovation Institute (TII)",
                "jurisdiction": "United Arab Emirates / Global",
                "models": "PAST: Falcon 7B, 40B and 180B • PRESENT: Falcon model family and TII AI research services • FUTURE: all future TII / Falcon releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "eleutherai",
                "parent": "EleutherAI",
                "jurisdiction": "Global",
                "models": "PAST: GPT-J, GPT-Neo, GPT-NeoX and earlier releases • PRESENT: Pythia and EleutherAI open research models • FUTURE: all future EleutherAI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "bigscience",
                "parent": "BigScience research collaboration",
                "jurisdiction": "Global research collaboration",
                "models": "PAST: BLOOM and BLOOMZ releases • PRESENT: published BigScience model weights and research artifacts • FUTURE: all future BigScience research-model releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "bigcode",
                "parent": "BigCode research collaboration",
                "jurisdiction": "Global research collaboration",
                "models": "PAST: StarCoder and earlier BigCode releases • PRESENT: StarCoder2 and BigCode code-model research • FUTURE: all future BigCode / StarCoder releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "stanford-alpaca",
                "parent": "Stanford University / Stanford Alpaca",
                "jurisdiction": "United States",
                "models": "PAST: Stanford Alpaca research releases • PRESENT: published Stanford Alpaca model and research artifacts • FUTURE: all future Stanford Alpaca research-model releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "lmsys",
                "parent": "LMSYS Org / Vicuna",
                "jurisdiction": "Global research collaboration",
                "models": "PAST: Vicuna research releases • PRESENT: published Vicuna and LMSYS model/research artifacts • FUTURE: all future LMSYS / Vicuna research-model releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "salesforce",
                "parent": "Salesforce",
                "jurisdiction": "United States / Global",
                "models": "PAST: CodeGen and earlier xGen / Einstein releases • PRESENT: xGen, Agentforce and Salesforce AI services • FUTURE: all future Salesforce releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "databricks",
                "parent": "Databricks / Mosaic AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: Dolly and DBRX model releases • PRESENT: Mosaic AI training, model-serving and agent services • FUTURE: all future Databricks / Mosaic AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "snowflake",
                "parent": "Snowflake",
                "jurisdiction": "United States / Global",
                "models": "PAST: earlier Arctic and Arctic Embed releases • PRESENT: Arctic model families and Cortex AI services • FUTURE: all future Snowflake / Arctic / Cortex releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "samsung",
                "parent": "Samsung Electronics",
                "jurisdiction": "South Korea / Global",
                "models": "PAST: Gauss and Gauss2 model releases • PRESENT: Samsung Gauss model family and Samsung AI services • FUTURE: all future Samsung releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "naver",
                "parent": "NAVER / NAVER Cloud",
                "jurisdiction": "South Korea / Global",
                "models": "PAST: HyperCLOVA and earlier HyperCLOVA X releases • PRESENT: HyperCLOVA X, SEED and NAVER Cloud AI services • FUTURE: all future NAVER / HyperCLOVA releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "lg-exaone",
                "parent": "LG / LG AI Research",
                "jurisdiction": "South Korea / Global",
                "models": "PAST: earlier EXAONE model generations • PRESENT: EXAONE 4.5 33B, EXAONE model family and LG AI services • FUTURE: all future LG / EXAONE releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "reka",
                "parent": "Reka",
                "jurisdiction": "Global",
                "models": "PAST: earlier Reka Core, Flash and Edge generations • PRESENT: Reka Core, Flash and Edge model families and Reka services • FUTURE: all future Reka releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "character-ai",
                "parent": "Character.AI",
                "jurisdiction": "Global",
                "models": "PAST: earlier proprietary Character.AI conversational models • PRESENT: Character.AI proprietary and hosted conversational-model services • FUTURE: all future Character.AI releases, successor models and related AI services",
                "checked": true
            },
            {
                "id": "liquid-ai",
                "parent": "Liquid AI",
                "jurisdiction": "United States / Global",
                "models": "PAST: earlier Liquid AI LFM models • PRESENT: LFM3-Omni-2B • FUTURE: all future Liquid AI LFM releases and successor models",
                "checked": true
            },
            {
                "id": "xiaomi",
                "parent": "Xiaomi",
                "jurisdiction": "China / Global",
                "models": "PAST: earlier Xiaomi MiMo models • PRESENT: MiMo-V2.6-Distill-Qwen-9B • FUTURE: all future Xiaomi MiMo releases and successor models",
                "checked": true
            }
        ];

        // --- 3. APPLICATION STATE ---
        let contractMode = 'omnibus'; // 'omnibus', 'state' or 'international'
        let selectedStateCode = 'FL'; // Default individual state view (Florida)
        let currentPaymentMethod = 'apple';
        let latestSha256Hash = '';

        // DOM References
        const entitiesMatrixGrid = document.getElementById('entitiesMatrixGrid');
        const exhibitAList = document.getElementById('exhibitAList');
        const selectAllToggle = document.getElementById('selectAllToggle');
        const entitySearchInput = document.getElementById('entitySearchInput');
        const heroEntityCount = document.getElementById('heroEntityCount');
        const exhibitCountBadge = document.getElementById('exhibitCountBadge');

        const userNameInput = document.getElementById('userNameInput');
        const userOrgInput = document.getElementById('userOrgInput');
        const userEmailInput = document.getElementById('userEmailInput');
        const userDomicileSelect = document.getElementById('userDomicileSelect');

        const stateDropdownSelect = document.getElementById('stateDropdownSelect');
        const stateGridSearchInput = document.getElementById('stateGridSearchInput');
        const fiftyStatesPillGrid = document.getElementById('fiftyStatesPillGrid');
        const exhibitBTableBody = document.getElementById('exhibitBTableBody');
        const exhibitBSearchInput = document.getElementById('exhibitBSearchInput');


        function getSelectedStateObj() {
            return US_STATES_LEGAL_DB.find(s => s.code === selectedStateCode) || US_STATES_LEGAL_DB[8];
        }

        // --- 4. INITIALIZE DATES, DROPDOWNS & 50-STATE CONTROLS (NO DUAL DOMICILE) ---
        function initDatesAndSelectors() {

            // Populate 50-State Dropdown & Primary Domicile Dropdown (Strictly 50 Individual States, No Dual Domicile)
            stateDropdownSelect.innerHTML = '';
            userDomicileSelect.innerHTML = '<option value="" selected>-- Select Primary Domicile State --</option>';

            US_STATES_LEGAL_DB.forEach(st => {
                const opt = document.createElement('option');
                opt.value = st.code;
                opt.textContent = `${st.name} (${st.code}) — ${st.statute}`;
                if (st.code === selectedStateCode) opt.selected = true;
                stateDropdownSelect.appendChild(opt);

                const domOpt = document.createElement('option');
                domOpt.value = `State of ${st.name} (${st.code} — ${st.statute})`;
                domOpt.textContent = `${st.name} (${st.code})`;
                userDomicileSelect.appendChild(domOpt);
            });
        }

        // --- 5. RENDER 50-STATE PILLS, EXHIBIT B TABLE & CONTRACT GOVERNING LAW VIEW ---
        function renderFiftyStatePills(filterText = '') {
            const q = filterText.trim().toLowerCase();
            fiftyStatesPillGrid.innerHTML = '';

            US_STATES_LEGAL_DB.forEach(st => {
                const matches = !q ||
                    st.name.toLowerCase().includes(q) ||
                    st.code.toLowerCase().includes(q) ||
                    st.statute.toLowerCase().includes(q);

                const btn = document.createElement('button');
                btn.type = 'button';
                const isSelected = st.code === selectedStateCode;

                btn.className = `py-1.5 px-2 rounded-lg font-mono text-xs font-bold border transition flex flex-col items-center justify-center ${
                    !matches ? 'opacity-25 pointer-events-none bg-slate-950 border-slate-900 text-slate-600' :
                    (isSelected && contractMode === 'state')
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-[1.03]'
                        : isSelected
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30'
                            : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-slate-600'
                }`;

                btn.innerHTML = `
                    <span>${st.code}</span>
                    <span class="text-[9px] font-sans font-normal truncate max-w-full opacity-85">${st.name}</span>
                `;

                btn.addEventListener('click', () => {
                    selectedStateCode = st.code;
                    contractMode = 'state';
                    stateDropdownSelect.value = st.code;
                    syncJurisdictionUI();
                });

                fiftyStatesPillGrid.appendChild(btn);
            });
        }

        function renderExhibitBTable(filterText = '') {
            const q = filterText.trim().toLowerCase();
            exhibitBTableBody.innerHTML = '';

            US_STATES_LEGAL_DB.forEach(st => {
                const matches = !q ||
                    st.name.toLowerCase().includes(q) ||
                    st.code.toLowerCase().includes(q) ||
                    st.statute.toLowerCase().includes(q) ||
                    st.eSignStatute.toLowerCase().includes(q) ||
                    st.venue.toLowerCase().includes(q);

                if (!matches) return;

                const tr = document.createElement('tr');
                const isSelected = st.code === selectedStateCode && contractMode === 'state';
                tr.className = isSelected ? 'bg-amber-200/70 font-semibold' : 'hover:bg-parchment-200/60 transition';

                tr.innerHTML = `
                    <td class="py-2 px-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">${st.name} (${st.code})</td>
                    <td class="py-2 px-2.5 text-slate-800">${st.statute}</td>
                    <td class="py-2 px-2.5 font-mono text-[10.5px] text-slate-700">${st.eSignStatute}</td>
                    <td class="py-2 px-2.5 font-mono text-[10.5px] text-slate-700 whitespace-nowrap">${st.limitation}</td>
                    <td class="py-2 px-2.5 text-slate-700">${st.venue}</td>
                    <td class="py-2 px-2.5 no-print whitespace-nowrap">
                        <button type="button" data-load-state="${st.code}" class="px-2 py-1 rounded bg-slate-900 hover:bg-emerald-700 text-amber-300 hover:text-white font-mono text-[10px] font-bold transition">
                            Load ${st.code} Contract
                        </button>
                    </td>
                `;

                tr.querySelector('button').addEventListener('click', () => {
                    selectedStateCode = st.code;
                    contractMode = 'state';
                    stateDropdownSelect.value = st.code;
                    syncJurisdictionUI();
                    document.getElementById('contractDocument').scrollIntoView({ behavior: 'smooth' });
                });

                exhibitBTableBody.appendChild(tr);
            });
        }

        function syncJurisdictionUI() {
            document.getElementById('usFields').hidden = contractMode === 'international';
            latestSha256Hash = '';
            updateSealDigest('', contractMode === 'international');
            if (contractMode === 'international') {
                document.getElementById('domesticDomicileField').hidden = true;
                SNDAModeC.activate();
                return;
            }
            document.getElementById('domesticDomicileField').hidden = false;
            SNDAModeC.deactivate();
            const st = getSelectedStateObj();
            const stateIdx = US_STATES_LEGAL_DB.findIndex(s => s.code === st.code) + 1;
            const modeCardOmnibus = document.getElementById('modeCardOmnibus');
            const modeCardState = document.getElementById('modeCardState');
            const modeAIndicator = document.getElementById('modeAIndicator');
            const modeBIndicator = document.getElementById('modeBIndicator');

            // Update Mode Card B labels with currently selected state
            document.getElementById('modeCardSelectedStateTitle').textContent = `${st.name} — ${st.code} (#${String(stateIdx).padStart(2, '0')} of 50)`;
            document.getElementById('modeCardSelectedStatute').textContent = st.statute;
            document.getElementById('modeCardSelectedLimit').textContent = `LIMITATION: ${st.limitation.toUpperCase()} • E-SIGN: ${st.eSignStatute.toUpperCase()}`;
            document.getElementById('selectedStateQuickSummary').textContent = `Contract #${String(stateIdx).padStart(2, '0')}/50: ${st.name} (${st.code}) — ${st.statute}`;
            document.getElementById('exportCurrentStateBtnLabel').textContent = `Download ${st.name} (${st.code}) Contract (.TXT)`;
            document.getElementById('downloadSingleStateBtnText').innerHTML = `<i class="fa-solid fa-file-contract mr-1.5"></i> 2. Individual ${st.name} (${st.code}) Contract (.TXT)`;

            if (contractMode === 'omnibus') {
                modeCardOmnibus.className = 'p-4 sm:p-5 rounded-2xl border-2 border-amber-500 bg-amber-500/10 cursor-pointer transition flex flex-col justify-between shadow-lg shadow-amber-500/10';
                modeCardState.className = 'p-4 sm:p-5 rounded-2xl border-2 border-slate-800 bg-slate-950/80 hover:border-slate-700 cursor-pointer transition flex flex-col justify-between';
                modeAIndicator.innerHTML = `<i class="fa-solid fa-circle-check"></i> ACTIVE IN CONTRACT VIEW`;
                modeAIndicator.className = 'text-xs font-mono text-amber-300 font-bold flex items-center gap-1';
                modeBIndicator.innerHTML = `<i class="fa-regular fa-circle"></i> CLICK TO VIEW ${st.code} STANDALONE CONTRACT`;
                modeBIndicator.className = 'text-xs font-mono text-slate-400 font-semibold flex items-center gap-1';

                document.getElementById('heroActiveModeLabel').textContent = '50-State Master Omnibus';
            } else {
                modeCardOmnibus.className = 'p-4 sm:p-5 rounded-2xl border-2 border-slate-800 bg-slate-950/80 hover:border-slate-700 cursor-pointer transition flex flex-col justify-between';
                modeCardState.className = 'p-4 sm:p-5 rounded-2xl border-2 border-emerald-500 bg-emerald-500/10 cursor-pointer transition flex flex-col justify-between shadow-lg shadow-emerald-500/10';
                modeAIndicator.innerHTML = `<i class="fa-regular fa-circle"></i> CLICK TO VIEW 50-STATE OMNIBUS`;
                modeAIndicator.className = 'text-xs font-mono text-slate-400 font-semibold flex items-center gap-1';
                modeBIndicator.innerHTML = `<i class="fa-solid fa-circle-check"></i> ACTIVE: ${st.name.toUpperCase()} (${st.code}) CONTRACT (#${String(stateIdx).padStart(2, '0')}/50)`;
                modeBIndicator.className = 'text-xs font-mono text-emerald-300 font-bold flex items-center gap-1';

                document.getElementById('heroActiveModeLabel').textContent = `${st.name} (${st.code}) [${stateIdx}/50]`;
            }

            renderFiftyStatePills(stateGridSearchInput.value);
            renderExhibitBTable(exhibitBSearchInput.value);
            updateLiveCryptographicHash();
        }

        // Mode Switcher & Prev/Next 50-State Stepper Listeners
        document.getElementById('modeCardOmnibus').addEventListener('click', () => {
            contractMode = 'omnibus';
            syncJurisdictionUI();
        });

        document.getElementById('modeCardState').addEventListener('click', () => {
            contractMode = 'state';
            syncJurisdictionUI();
        });

        document.getElementById('toggleModeQuickBtn').addEventListener('click', () => {
            contractMode = contractMode === 'omnibus' ? 'state' : contractMode === 'state' ? 'international' : 'omnibus';
            syncJurisdictionUI();
        });

        document.getElementById('prevStateBtn').addEventListener('click', () => {
            const idx = US_STATES_LEGAL_DB.findIndex(s => s.code === selectedStateCode);
            const prevIdx = (idx - 1 + US_STATES_LEGAL_DB.length) % US_STATES_LEGAL_DB.length;
            selectedStateCode = US_STATES_LEGAL_DB[prevIdx].code;
            contractMode = 'state';
            stateDropdownSelect.value = selectedStateCode;
            syncJurisdictionUI();
        });

        document.getElementById('nextStateBtn').addEventListener('click', () => {
            const idx = US_STATES_LEGAL_DB.findIndex(s => s.code === selectedStateCode);
            const nextIdx = (idx + 1) % US_STATES_LEGAL_DB.length;
            selectedStateCode = US_STATES_LEGAL_DB[nextIdx].code;
            contractMode = 'state';
            stateDropdownSelect.value = selectedStateCode;
            syncJurisdictionUI();
        });

        stateDropdownSelect.addEventListener('change', (e) => {
            selectedStateCode = e.target.value;
            contractMode = 'state';
            syncJurisdictionUI();
        });

        stateGridSearchInput.addEventListener('input', (e) => {
            renderFiftyStatePills(e.target.value);
        });

        exhibitBSearchInput.addEventListener('input', (e) => {
            renderExhibitBTable(e.target.value);
        });

        // --- 6. RENDER CORPORATE PARENTS COVERAGE MATRIX & EXHIBIT A ---
        function renderEntitiesMatrix(filterText = '') {
            const normalizedFilter = filterText.trim().toLowerCase();
            entitiesMatrixGrid.innerHTML = '';

            intelligenceEntities.forEach((entity) => {
                const matches = !normalizedFilter ||
                    entity.parent.toLowerCase().includes(normalizedFilter) ||
                    entity.models.toLowerCase().includes(normalizedFilter);

                if (!matches) return;

                const card = document.createElement('label');
                card.className = `flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer select-none transition ${
                    entity.checked
                        ? 'bg-slate-950/90 border-amber-500/40 shadow-md shadow-amber-500/5'
                        : 'bg-slate-950/40 border-slate-800 opacity-65 hover:opacity-100'
                }`;

                card.innerHTML = `
                    <input type="checkbox" data-entity-id="${entity.id}" ${entity.checked ? 'checked' : ''} class="mt-1 w-4 h-4 accent-amber-500 rounded cursor-pointer shrink-0">
                    <div class="min-w-0 flex-1">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs sm:text-sm font-bold text-white truncate">${entity.parent.replaceAll('&','&amp;').replaceAll('<','&lt;')}</span>
                            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono ${
                                entity.checked ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                            }">
                                ${entity.checked ? 'LISTED' : 'EXCLUDED'}
                            </span>
                        </div>
                        <div class="text-[11px] text-amber-300/90 font-medium mt-1 leading-snug">${entity.models.replaceAll('&','&amp;').replaceAll('<','&lt;')}</div>
                        <div class="text-[10px] font-mono text-slate-500 mt-1">${entity.jurisdiction}</div>
                    </div>
                `;

                const checkbox = card.querySelector('input[type="checkbox"]');
                checkbox.addEventListener('change', (e) => {
                    entity.checked = e.target.checked;
                    selectAllToggle.checked = intelligenceEntities.every(item => item.checked);
                    renderEntitiesMatrix(entitySearchInput.value);
                    renderExhibitA();
                    updateLiveCryptographicHash();
                });

                entitiesMatrixGrid.appendChild(card);
            });
        }

        function renderExhibitA() {
            const activeEntities = intelligenceEntities.filter(e => e.checked);
            exhibitAList.innerHTML = '';

            activeEntities.forEach((entity, idx) => {
                const item = document.createElement('div');
                item.className = 'p-2 rounded bg-parchment-100 border border-slate-300/80';
                item.innerHTML = `
                    <div class="font-bold text-slate-900">${idx + 1}. ${entity.parent.replaceAll('&','&amp;').replaceAll('<','&lt;')}</div>
                    <div class="text-[10.5px] text-slate-700 mt-0.5"><strong>Model references:</strong> ${entity.models.replaceAll('&','&amp;').replaceAll('<','&lt;')}</div>
                `;
                exhibitAList.appendChild(item);
            });

            if (activeEntities.length === 0) {
                exhibitAList.innerHTML = `<div class="col-span-2 text-xs text-red-700 italic">Please select at least one Corporate Parent Entity in Section 02 above.</div>`;
            }

            heroEntityCount.textContent = `${activeEntities.length} / ${intelligenceEntities.length} Selected`;
            exhibitCountBadge.textContent = `${activeEntities.length} Entities Selected`;
        }

        selectAllToggle.addEventListener('change', (e) => {
            const targetState = e.target.checked;
            intelligenceEntities.forEach(item => {
                item.checked = targetState;
            });
            renderEntitiesMatrix(entitySearchInput.value);
            renderExhibitA();
            updateLiveCryptographicHash();
        });

        entitySearchInput.addEventListener('input', (e) => {
            renderEntitiesMatrix(e.target.value);
        });

        document.getElementById('addCustomEntityBtn').addEventListener('click', () => {
            const parentVal = document.getElementById('customParentInput').value.trim();
            const modelsVal = document.getElementById('customModelsInput').value.trim();
            if (!parentVal) {
                showStatusMessage('Please enter a Corporate Parent Entity name to add it to Exhibit A.', 'warning');
                return;
            }
            intelligenceEntities.push({
                id: 'custom-' + Date.now(),
                parent: parentVal,
                jurisdiction: 'Custom Added Entity / 50-State & Federal Jurisdiction',
                models: modelsVal || 'All Proprietary Foundation Models, APIs & Neural Systems',
                checked: true
            });
            document.getElementById('customParentInput').value = '';
            document.getElementById('customModelsInput').value = '';
            renderEntitiesMatrix(entitySearchInput.value);
            renderExhibitA();
            updateLiveCryptographicHash();
            showStatusMessage(`Added "${parentVal}" to Exhibit A coverage matrix.`, 'success');
        });

        // --- 7. LIVE-BIND DISCLOSING PARTY INPUTS (CLEARED BY DEFAULT, COMPLETED PER USER) ---
        function syncDisclosingPartyInputs() {
            syncJurisdictionUI();
        }

        [userNameInput, userOrgInput, userEmailInput, userDomicileSelect, ...['usReceiver','usPurpose','usDate'].map(id=>document.getElementById(id))].forEach(el => {
            el.addEventListener('input', syncDisclosingPartyInputs);
            el.addEventListener('change', syncDisclosingPartyInputs);
        });

        // --- 9. REAL WEB CRYPTO API SHA-256 HASHING & UNIVERSAL API PLUGIN KEY ENGINE ---
        async function computeSha256(message) {
            const msgBuffer = new TextEncoder().encode(message);
            const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        }

        let digestRevision = 0;
        async function updateLiveCryptographicHash() {
            const revision = ++digestRevision;
            if (contractMode === 'international') {
                await SNDAModeC.render();
                return;
            }
            const payload = contractMode === 'state' ? generateSingleStateContractText(getSelectedStateObj()) : generateOmnibusContractText();
            document.getElementById('domesticText').textContent = payload;
            latestSha256Hash = '';
            updateSealDigest('',false);
            try {
                const hash = await computeSha256(payload);
                if (revision !== digestRevision || contractMode === 'international') return;
                latestSha256Hash = hash;
            } catch (err) {
                if (revision !== digestRevision || contractMode === 'international') return;
                latestSha256Hash = '';
            }
            updateSealDigest(latestSha256Hash, false);

        }

        // Payments are collected on Stripe's hosted checkout.
        const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/eVq6oJefs4aRcxGf6OfYY00';
        function initStripePaymentRequest() {}
        const payTabs = document.querySelectorAll('.pay-tab-btn');
        const walletApplePanel = document.getElementById('walletApplePanel');
        const walletGooglePanel = document.getElementById('walletGooglePanel');
        const walletCardPanel = document.getElementById('walletCardPanel');
        const executeBtnLabel = document.getElementById('executeBtnLabel');

        payTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                currentPaymentMethod = tab.getAttribute('data-pay');
                payTabs.forEach(t => {
                    t.className = 'pay-tab-btn py-2.5 px-2 rounded-xl border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600 font-semibold text-xs flex items-center justify-center gap-1.5 transition';
                });
                tab.className = 'pay-tab-btn py-2.5 px-2 rounded-xl border border-amber-500 bg-amber-500/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition';

                walletApplePanel.classList.add('hidden');
                walletGooglePanel.classList.add('hidden');
                walletCardPanel.classList.add('hidden');

                if (currentPaymentMethod === 'apple') {
                    walletApplePanel.classList.remove('hidden');
                    executeBtnLabel.textContent = 'Continue to Stripe — $275.00 USD';
                } else if (currentPaymentMethod === 'google') {
                    walletGooglePanel.classList.remove('hidden');
                    executeBtnLabel.textContent = 'Continue to Stripe — $275.00 USD';
                } else {
                    walletCardPanel.classList.remove('hidden');
                    executeBtnLabel.textContent = 'Continue to Stripe — $275.00 USD';
                }
            });
        });

        function showStatusMessage(message, type = 'info') {
            const box = document.getElementById('checkoutStatusBox');
            box.classList.remove('hidden');
            if (type === 'error' || type === 'warning') {
                box.className = 'p-3 rounded-xl text-xs font-medium border bg-amber-950/80 border-amber-500/50 text-amber-200';
            } else {
                box.className = 'p-3 rounded-xl text-xs font-medium border bg-emerald-950/80 border-emerald-500/50 text-emerald-200';
            }
            const icon = document.createElement('i');
            icon.className = `fa-solid ${type === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-circle-info text-amber-400'} mr-1.5`;
            box.replaceChildren(icon, document.createTextNode(String(message)));
        }


        function validateNdaRequirements() {
            if (!userNameInput.value.trim()) {
                showStatusMessage('Section 03: Enter your full legal name or legal entity before checkout.', 'warning');
                return false;
            }
            if (!userEmailInput.value.trim() || !userEmailInput.checkValidity()) {
                showStatusMessage('Section 03: Enter a valid contact email before checkout.', 'warning');
                return false;
            }
            if (typeof contractMode !== 'undefined' && contractMode === 'international') {
                const error = SNDAModeC.validation();
                if (error) { showStatusMessage('Mode C: ' + error, 'warning'); return false; }
                return true;
            }
            if (!userDomicileSelect.value) {
                showStatusMessage('Section 03: Select your primary domicile state before checkout.', 'warning');
                return false;
            }
            return true;
        }

        const DELIVERY_API = 'https://api.superintelligencenda.com';
        const ORDER_STORAGE = 'snda.delivery.order.v1';
        let verifiedServiceKey = '';
        let deliveryPolling = false;

        const PAID_EXPORT_BUTTONS = ["paidBundleBtn","saveServiceConfigBtn","intlDownloadBtn","copyApiKeyBtn","copyPluginJsonBtn","navCopyHashBtn","paidPdfBundleBtn","navDownloadAll50Btn","navPrintBtn","exportMasterOmnibusBtn","exportCurrentStateBtn","exportAll50BundleBtn","downloadOmnibusTxtBtn","downloadSingleStateTxtBtn","downloadAll50StatesTxtBtn","printExecutedContractBtn"];
        let activePaidOrderId = '';
        let paymentAccessRevision = 0;
        function isFreshCheckoutReturn() {
            return new URLSearchParams(location.search).get('checkout') === 'return' && savedOrder()?.awaitingCheckout === true;
        }
        function invalidateDraftAccess() {
            setDocumentAccess(false);
        }
        const lockedSealText = 'Available after verified payment';
        let sealDigest = '', internationalDigest = false;
        function updateSealDigest(hash, international) {
            sealDigest = hash;
            internationalDigest = international;
            renderRegistrySeal();
        }
        function renderRegistrySeal() {
            const unlocked = Boolean(activePaidOrderId && verifiedServiceKey);
            const digest = unlocked ? (sealDigest || 'Digest unavailable') : lockedSealText;
            document.getElementById('sealAckId').textContent = unlocked
                ? '••••' + verifiedServiceKey.slice(-4) : lockedSealText;
            document.getElementById('heroLiveHash').textContent = digest;
            document.getElementById('contractSealHash').textContent = internationalDigest ? lockedSealText : digest;
            document.getElementById('intlDigest').textContent = internationalDigest ? digest : lockedSealText;
        }
        function setDocumentAccess(allowed) {
            document.documentElement.setAttribute('data-paid-document-access', allowed ? 'true' : 'false');
            if (!allowed) {
                verifiedServiceKey = '';
                activePaidOrderId = '';
                paymentAccessRevision++;
            }
            renderRegistrySeal();
            document.getElementById('universalPluginApiKeyDisplay').textContent = allowed ? verifiedServiceKey : lockedSealText;
            if (!allowed) document.getElementById('apiKeyStatusBadge').textContent = 'AWAITING PAYMENT';
            PAID_EXPORT_BUTTONS.forEach(id => {
                const button = document.getElementById(id);
                button.disabled = !allowed;
                button.setAttribute('aria-disabled', String(!allowed));
                button.title = allowed ? 'Payment verified — action available' : 'Complete checkout to unlock this action';
                const lockIcon = document.getElementById(id + 'LockIcon');
                if (lockIcon) lockIcon.className = allowed ? 'fa-solid fa-unlock' : 'fa-solid fa-lock';
            });
        }
        async function requirePaidDocumentAccess() {
            try {
                const order = savedOrder();
                if (!order || activePaidOrderId !== order.order_id) throw new Error('Complete checkout, or explicitly check payment to restore your purchased documents.');
                const revision = paymentAccessRevision;
                const response = await orderRequest('/credentials');
                const credentials = await response.json();
                if (!credentials.api_key) throw new Error('Payment verification is required before exporting documents.');
                if (revision !== paymentAccessRevision || activePaidOrderId !== savedOrder()?.order_id) return false;
                verifiedServiceKey = credentials.api_key;
                setDocumentAccess(true);
                return true;
            } catch (error) {
                setDocumentAccess(false);
                showStatusMessage(error.message || 'Unable to verify payment. Please check your order and retry.', 'warning');
                return false;
            }
        }
        setDocumentAccess(false);

        const purchaseTermsVersion = 'device-2026-12-25-v1';
        // One non-exportable key per browser profile. Never put the private key in a download.
        async function profileKey(create) {
            const db = await new Promise((resolve,reject)=>{
                const req=indexedDB.open('snda.license',1);
                req.onupgradeneeded=()=>req.result.createObjectStore('keys');
                req.onsuccess=()=>resolve(req.result);
                req.onerror=()=>reject(req.error);
            });
            try {
                const get=()=>new Promise((resolve,reject)=>{
                    const req=db.transaction('keys').objectStore('keys').get('signing');
                    req.onsuccess=()=>resolve(req.result);
                    req.onerror=()=>reject(req.error);
                });
                let pair=await get();
                if(!pair && create){
                    const fresh=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify']);
                    await new Promise((resolve,reject)=>{
                        const tx=db.transaction('keys','readwrite');
                        tx.oncomplete=()=>resolve();
                        tx.onabort=()=>tx.error?.name==='ConstraintError'?resolve():reject(tx.error);
                        tx.objectStore('keys').add(fresh,'signing');
                    });
                    pair=await get();
                }
                if(!pair)throw new Error('Use your registered browser or contact support for a transfer.');
                return pair;
            } finally { db.close(); }
        }
        async function proofFor(path,binding,create=false) {
            const pair=await profileKey(create);
            const encode=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
            const publicKey=encode(await crypto.subtle.exportKey('raw',pair.publicKey));
            const ts=String(Math.floor(Date.now()/1000)), nonce=crypto.randomUUID();
            const input=['snda-v1',path,ts,nonce,await computeSha256(binding)].join('\n');
            const signature=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},pair.privateKey,new TextEncoder().encode(input));
            return {publicKey,proof:[ts,nonce,encode(signature)].join('.')};
        }
        async function registrationFor(draft) {
            const signed=await proofFor('/v1/orders',JSON.stringify([purchaseTermsVersion,draft]),true);
            return {...signed,terms:purchaseTermsVersion,accepted:true};
        }
        async function redeemTransfer() {
            const input=document.getElementById('transferCode');
            const code=input.value.trim();
            if(!/^[0-9a-f]{64}$/.test(code))return deliveryStatus('Enter your one-time transfer code.');
            const btn=document.getElementById('redeemTransfer');
            if(btn.disabled)return;
            btn.disabled=true;
            try {
                localStorage.setItem('snda.storage.check','1');
                localStorage.removeItem('snda.storage.check');
                const signed=await proofFor('/v1/transfer',code,true);
                const response=await fetch(DELIVERY_API+'/v1/transfer',{
                    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,...signed})
                });
                if(!response.ok)throw new Error('Transfer failed. Check the code or contact support.');
                const order=await response.json();
                if(!order.device||!order.access_token||!order.order_id)throw new Error('Transfer unavailable.');
                setDocumentAccess(false);
                localStorage.setItem(ORDER_STORAGE,JSON.stringify({...order,awaitingCheckout:false,downloaded:true}));
                input.value='';
                await checkOrder(true);
            } catch(error){deliveryStatus(error.message);}
            finally {btn.disabled=false;}
        }
        document.getElementById('redeemTransfer').addEventListener('click',redeemTransfer);

        function savedOrder() {
            try { return JSON.parse(localStorage.getItem(ORDER_STORAGE) || 'null'); }
            catch { return null; }
        }
        function deliveryStatus(text) {
            document.getElementById('orderDelivery').classList.remove('hidden');
            document.getElementById('deliveryStatusText').textContent = text;
        }
        async function orderRequest(path) {
            const order = savedOrder();
            if (!order) throw new Error('No saved order. Start checkout from this browser.');
            const response = await fetch(DELIVERY_API + '/v1/orders/' + order.order_id + path, {
                headers: {Authorization: 'Bearer ' + order.access_token,
                    ...(order.device?{'X-SNDA-Proof':(await proofFor('/v1/orders/'+order.order_id+path,order.access_token)).proof}:{})}, cache: 'no-store'
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error === 'payment_not_verified'
                    ? 'Payment is not verified yet. Please check again shortly.'
                    : 'Order access is unavailable. Check your payment status or contact support.');
            }
            return response;
        }
        async function downloadPaidBundle(automatic = false, format = 'txt') {
            const button = document.getElementById(format === 'pdf' ? 'paidPdfBundleBtn' : 'paidBundleBtn');
            button.disabled = true;
            try {
                const response = await orderRequest('/bundle');
                const text = await response.text();
                if (format === 'pdf') {
                    deliveryStatus('Preparing your PDF bundle. This can take a moment for the saved documents.');
                    const {downloadBundlePdf} = await import('./payments/document-pdf.mjs');
                    await downloadBundlePdf(text);
                } else {
                    triggerTextDownload('SuperintelligenceNDA-Paid-Document-Bundle.txt', text);
                }
                const order = savedOrder();
                localStorage.setItem(ORDER_STORAGE, JSON.stringify({...order, downloaded: true}));
                deliveryStatus('Your ' + format.toUpperCase() + ' bundle is ready. Both PDF and TXT downloads remain available below.');
            } catch (error) {
                if (format === 'pdf') deliveryStatus('PDF download could not finish. Try Download PDF again, or use Download TXT or Print / Save PDF.');
                else deliveryStatus(error.message);
            } finally {
                // Only an authenticated paid credential response can enable exports again.
                await requirePaidDocumentAccess();
            }
        }
        async function checkOrder(explicitRestore = false) {
            if (!savedOrder()) { setDocumentAccess(false); return 'missing'; }
            if (!explicitRestore && !isFreshCheckoutReturn()) { setDocumentAccess(false); return 'locked'; }
            const checkingOrderId = savedOrder().order_id;
            const revision = paymentAccessRevision;
            const status = await (await orderRequest('')).json();
            if (status.status !== 'paid') {
                setDocumentAccess(false);
                verifiedServiceKey = '';
                document.getElementById('universalPluginApiKeyDisplay').textContent = status.status === 'revoked' ? 'Access revoked' : 'Available after verified payment';
                document.getElementById('paidBundleBtn').disabled = true;
                document.getElementById('saveServiceConfigBtn').disabled = true;
                document.getElementById('apiKeyStatusBadge').textContent = status.status === 'revoked' ? 'ACCESS REVOKED' : 'AWAITING PAYMENT';
                deliveryStatus(status.status === 'revoked'
                    ? 'Access was revoked following a refund or payment dispute.'
                    : status.status === 'failed'
                    ? 'This checkout did not complete. You can start a new checkout.'
                    : 'Waiting for verified payment from Stripe. Some payment methods take longer to settle.');
                return status.status;
            }
            const credentials = await (await orderRequest('/credentials')).json();
            if (!credentials.api_key) {
                setDocumentAccess(false);
                throw new Error('Payment verification did not return valid document credentials.');
            }
            if (revision !== paymentAccessRevision || checkingOrderId !== savedOrder()?.order_id) return 'locked';
            activePaidOrderId = checkingOrderId;
            verifiedServiceKey = credentials.api_key;
            localStorage.setItem(ORDER_STORAGE, JSON.stringify({...savedOrder(), awaitingCheckout:false}));
            setDocumentAccess(true);
            document.getElementById('apiKeyStatusBadge').textContent = 'SERVICE API ACTIVE';
            document.getElementById('paidBundleBtn').disabled = false;
            document.getElementById('saveServiceConfigBtn').disabled = false;
            deliveryStatus('Payment verified. Your saved document bundle and SuperintelligenceNDA API key are ready.');
            if (new URLSearchParams(location.search).get('checkout') === 'return' && !savedOrder().downloaded) {
                await downloadPaidBundle(true, 'pdf');
            }
            return 'paid';
        }
        async function resumeDelivery() {
            if (!savedOrder() || deliveryPolling) return;
            if (!isFreshCheckoutReturn()) {
                setDocumentAccess(false);
                deliveryStatus('A saved order was found. Controls remain locked. Use Check payment to restore purchased documents; start checkout for a new NDA.');
                return;
            }
            deliveryPolling = true;
            try {
                for (let attempt = 0; attempt < 24; attempt++) {
                    const status = await checkOrder();
                    if (status !== 'pending') break;
                    await new Promise(resolve => setTimeout(resolve, 5000));
                }
            } catch (error) { setDocumentAccess(false); deliveryStatus('Could not check payment yet. Use Check payment to retry.'); }
            finally { deliveryPolling = false; }
        }
        document.getElementById('executeNdaBtn').addEventListener('click', async () => {
            const button = document.getElementById('executeNdaBtn');
            try {
                if (['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)) {
                    showStatusMessage('Review preview only. Checkout is disabled on this local website.', 'warning'); return;
                }
                // Persist access before redirecting; never treat redirect parameters as payment proof.
                localStorage.setItem('snda.storage.check','1');
                localStorage.removeItem('snda.storage.check');
                if (!validateNdaRequirements()) return;
                const consent = document.getElementById('purchaseConsent');
                if (!consent.checked) {
                    showStatusMessage('Please review and accept the purchase terms before continuing.', 'warning');
                    consent.focus?.();
                    return;
                }
                if (!intelligenceEntities.some(entity => entity.checked)) {
                    showStatusMessage('Select at least one entity for your document snapshot.', 'warning'); return;
                }
                button.disabled = true;
                setDocumentAccess(false);
                await updateLiveCryptographicHash();
                const draft = orderDraft();
                const expected = await Promise.all(SNDAModeC.documentsFor(draft).map(([,value])=>computeSha256(value)));
                if (!consent.checked) throw new Error('Please accept the purchase terms before continuing.');
                const registration = await registrationFor(draft);
                if (!consent.checked) throw new Error('Please accept the purchase terms before continuing.');
                const response = await fetch(DELIVERY_API + '/v1/orders', {
                    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({draft,...registration})
                });
                if (!response.ok) throw new Error('Unable to prepare your order. Please retry shortly.');
                const order = await response.json();
                if (JSON.stringify(order.hashes)!==JSON.stringify(expected) || JSON.stringify(draft)!==JSON.stringify(orderDraft()))
                    throw new Error('Draft changed or the saved documents differ. Review and try again.');
                if (!consent.checked) throw new Error('Checkout canceled. Review the purchase terms and try again.');
                localStorage.setItem(ORDER_STORAGE, JSON.stringify({
                    order_id:order.order_id, device:order.device===true, access_token:order.access_token, downloaded:false, awaitingCheckout:true
                }));
                consent.checked = false;
                window.location.assign(order.checkout_url);
            } catch (error) {
                showStatusMessage(error.message || 'Please enable browser storage before checkout.', 'warning');
                button.disabled = false;
            }
        });
        document.getElementById('paidBundleBtn').addEventListener('click', () => downloadPaidBundle());
        document.getElementById('paidPdfBundleBtn').addEventListener('click', () => downloadPaidBundle(false, 'pdf'));
        document.getElementById('checkPaymentBtn').addEventListener('click', () => {
            checkOrder(true).catch(error => { setDocumentAccess(false); deliveryStatus(error.message); });
        });
        function serviceConfig() {
            return {
                service:'SuperintelligenceNDA',
                api_base:DELIVERY_API+'/v1',
                api_key:verifiedServiceKey,
                scope:['documents:read'],
                headers:{Authorization:'Bearer '+verifiedServiceKey},
                endpoints:{account:'/me',document_bundle:'/documents/bundle'},
                note:savedOrder()?.device?'Registered browser proof required. Your key alone cannot access documents.':'For SuperintelligenceNDA only. Keep this credential private.'
            };
        }
        document.getElementById('saveServiceConfigBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (!verifiedServiceKey) return;
            triggerTextDownload('SuperintelligenceNDA-Private-API-Configuration.json', JSON.stringify(serviceConfig(),null,2));
        });
        // A stored paid order does not automatically authorize a new visit or edited draft.
        if (typeof document.addEventListener === 'function') {
            const draftFields = ['usReceiver','usPurpose','usDate','userNameInput','userOrgInput','userEmailInput','userDomicileSelect','selectAllToggle'];
            const draftChanged = event => {
                const target = event.target;
                if (draftFields.includes(target?.id) || target?.id?.startsWith('intl') || target?.hasAttribute?.('data-entity-id')) invalidateDraftAccess();
            };
            document.addEventListener('input', draftChanged, true);
            document.addEventListener('change', draftChanged, true);
            document.addEventListener('click', event => {
                if (event.target?.closest?.('#addCustomEntityBtn')) invalidateDraftAccess();
            }, true);
        }
        window.addEventListener('DOMContentLoaded', resumeDelivery);
        window.addEventListener('pageshow', event => {
            if (event?.persisted) { setDocumentAccess(false); resumeDelivery(); }
        });
        window.addEventListener('storage', event => {
            if (event.key === ORDER_STORAGE) { setDocumentAccess(false); resumeDelivery(); }
        });

        // Copy Universal API Key & Universal Account Plugin JSON
        function copyToClipboardHelper(text, successMsg) {
            const tempInput = document.createElement('textarea');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showStatusMessage(successMsg, 'success');
        }


        document.getElementById('copyApiKeyBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (!verifiedServiceKey) { showStatusMessage('Complete checkout and verify payment to receive a service API key.', 'warning'); return; }
            copyToClipboardHelper(verifiedServiceKey, 'Copied your private SuperintelligenceNDA API key.');
        });
        document.getElementById('copyPluginJsonBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            if (!verifiedServiceKey) { showStatusMessage('A verified payment is required for API configuration.', 'warning'); return; }
            copyToClipboardHelper(JSON.stringify(serviceConfig(),null,2), 'Copied your SuperintelligenceNDA API configuration.');
        });

        // --- 11. CONTRACT GENERATORS FOR PLAIN-TEXT (.TXT) EXPORTS (OMNIBUS, SINGLE STATE, AND ALL 50 STATES BUNDLE) ---
        function generateOmnibusContractText() {
            return domesticText(null);
        }

        function generateSingleStateContractText(st) {
            return domesticText(st);
        }

        function domesticDetails() {
            const read = id => document.getElementById(id).value.trim();
            return { name:userNameInput.value.trim(), email:userEmailInput.value.trim(),
                org:userOrgInput.value.trim(), domicile:userDomicileSelect.value,
                receiver:read('usReceiver'), purpose:read('usPurpose'), effective:read('usDate') };
        }

        function selectedProviders() {
            return intelligenceEntities.filter(e=>e.checked).map(({parent,models})=>({parent,models}));
        }

        function domesticText(st) {
            return SNDAModeC.domesticText(st,{...domesticDetails(),providers:selectedProviders()});
        }

        function orderDraft() {
            return {version:SNDAModeC.version,mode:contractMode,us:domesticDetails(),
                international:SNDAModeC.packageDetails(),providers:selectedProviders()};
        }

        function triggerTextDownload(filename, content) {
            const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        // Download Master Omnibus (.TXT)
        async function handleDownloadOmnibus() {
            if (!await requirePaidDocumentAccess()) return;
            const text = generateOmnibusContractText();
            triggerTextDownload('SuperintelligenceNDA-Master-50-State-Omnibus.txt', text);
            showStatusMessage('Downloaded Singular Master 50-State Omnibus NDA (.txt).', 'success');
        }

        // Download Selected Individual State Contract (.TXT)
        async function handleDownloadSingleState() {
            if (!await requirePaidDocumentAccess()) return;
            const st = getSelectedStateObj();
            const text = generateSingleStateContractText(st);
            triggerTextDownload(`SuperintelligenceNDA-State-of-${st.name}-${st.code}.txt`, text);
            showStatusMessage(`Downloaded standalone State of ${st.name} (${st.code}) NDA Contract (.txt).`, 'success');
        }

        // Download Complete 50-State Individual Contracts Bundle (.TXT)
        async function handleDownloadAll50StatesBundle() {
            await downloadPaidBundle(false, 'txt');
        }

        document.getElementById('exportMasterOmnibusBtn').addEventListener('click', handleDownloadOmnibus);
        document.getElementById('downloadOmnibusTxtBtn').addEventListener('click', handleDownloadOmnibus);

        document.getElementById('exportCurrentStateBtn').addEventListener('click', handleDownloadSingleState);
        document.getElementById('downloadSingleStateTxtBtn').addEventListener('click', handleDownloadSingleState);

        document.getElementById('exportAll50BundleBtn').addEventListener('click', handleDownloadAll50StatesBundle);
        document.getElementById('downloadAll50StatesTxtBtn').addEventListener('click', handleDownloadAll50StatesBundle);
        document.getElementById('navDownloadAll50Btn').addEventListener('click', handleDownloadAll50StatesBundle);

        // Copy Hash & Print PDF
        document.getElementById('navCopyHashBtn').addEventListener('click', async () => {
            if (!await requirePaidDocumentAccess()) return;
            await updateLiveCryptographicHash();
            if (!latestSha256Hash) return showStatusMessage('Digest unavailable.', 'warning');
            const tempInput = document.createElement('textarea');
            tempInput.value = `SuperintelligenceNDA.com ${typeof contractMode !== 'undefined' && contractMode === 'international' ? 'Mode C International' : contractMode === 'state' ? selectedStateCode : 'Master'} SHA-256 Digest: ${latestSha256Hash}`;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            showStatusMessage('Copied the active document SHA-256 digest to clipboard.', 'success');
        });

        async function triggerPrintPdf() {
            if (!await requirePaidDocumentAccess()) return;
            window.print();
        }

        document.getElementById('navPrintBtn').addEventListener('click', triggerPrintPdf);
        document.getElementById('printExecutedContractBtn').addEventListener('click', triggerPrintPdf);

        // --- 12. INITIALIZE ON WINDOW LOAD ---
        function auditAllFiftyStateContracts() {
            const total = US_STATES_LEGAL_DB.length;
            const validCount = US_STATES_LEGAL_DB.filter(s =>
                s.code && s.name && s.statute && s.eSignStatute && s.limitation && s.venue && s.rider
            ).length;
            const summaryEl = document.getElementById('fiftyStateAuditSummary');
            if (summaryEl) {
                summaryEl.textContent = `${validCount}/50 State Reference Records Loaded — Independent Legal Review Recommended`;
            }
        }

        window.onload = function () {
            SNDAModeC.init({
                identity: () => ({name:userNameInput.value.trim(),org:userOrgInput.value.trim(),email:userEmailInput.value.trim()}),
                providers: () => intelligenceEntities.filter(e => e.checked),
                active: () => contractMode === 'international',
                setDigest: hash => { latestSha256Hash = hash; updateSealDigest(hash, true); },
                select: () => { contractMode = 'international'; syncJurisdictionUI(); },
                paid: requirePaidDocumentAccess,
                download: triggerTextDownload
            });
            initDatesAndSelectors();
            renderEntitiesMatrix();
            renderExhibitA();
            syncDisclosingPartyInputs();
            initStripePaymentRequest();
            auditAllFiftyStateContracts();
            if (new URLSearchParams(window.location.search).get('mode') === 'international') {
                contractMode = 'international'; syncJurisdictionUI();
            }
            if (['localhost','127.0.0.1','[::1]'].includes(window.location.hostname)) {
                const banner = document.createElement('div');
                banner.className = 'no-print text-center p-3 bg-sky-950 text-sky-200 text-sm';
                banner.textContent = 'REVIEW PREVIEW • Mode C proposal • Not published • Checkout disabled here';
                document.body.prepend(banner);
            }

        };
