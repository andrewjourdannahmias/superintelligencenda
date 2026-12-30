// Registry data only. Preserve the upstream application and origin failover.
const data = {
  "revision": "2026-12-30.1",
  "add": {
    "openai": "GPT-6.2 Cyber (Daybreak Red early access)",
    "nvidia": "NVIDIA-Nemotron-Labs-Dory2.0-4B (BF16, GGUF, NVFP4), NVIDIA-Nemotron-Labs-Dory2.0-4B-NVFP4-GGUF, Qwen4-35B-A3B-FP4-Local, Qwen4-35B-A3B-NVFP4 (including Alibaba Qwen conversions)",
    "bytedance": "DreamLite2 (base and mobile)",
    "liquid-ai": "LFM3-1.7B-DFlash2-GGUF, LFM3-1.7B-DSpark-GGUF, LFM3-VL-2B-DFlash2-GGUF, LFM3-VL-2B-DSpark-GGUF",
    "sakana": "longtail-tts",
    "allenai": "Olmo-Research-Preview-72B-A4B-Base (gated), SamudrACE2-CM4",
    "apple": "FLiTo",
    "meta": "cowtracker2, gslm2-1.2b, gslm2-300m, gslm2-6.5b, gslm2-90m, spidr-2.0, stem-fission",
    "alphabet-google": "glr-v4, gmr-v4, gnm-expression-mapper-v4",
    "ibm": "granite-switch-4.2-preview",
    "mistral": "NemoChonk-Flash-422B-A24B-Preview, NemoChonk-Nano-95B-A7B-Preview (Mistral 5 preview checkpoints jointly pretrained with NVIDIA)",
    "perplexity": "hydra-1-flash",
    "tencent": "DeepSeek-V4.1-Flash-1214-DSpine2-b8, Hy4.1-flash, Hy4.1-flash-INT4, Joi-C1-Avatar (MiniMax-H3 derivative), LIVoice-Simul-4B (gated), Qwen4-35B-A3B-DSpine2-b8 (DSpine2 variants based on DeepSeek and Alibaba Qwen)",
    "thinking-machines": "TML-d24-reward-seeker-research (gated)",
    "zai": "GLM-5.4, GLM-5.4-BF16"
  },
  "extra": [
    [
      "redhatai",
      "Red Hat AI / RedHatAI",
      "Qwen4-35B-A3B-MoNE20 and Qwen4-35B-A3B-FP8-MoNE20, Qwen3.6-35B-A3B-FP8-MoNE20 and Qwen3.6-35B-A3B-NVFP4-MoNE20 (published derivatives of Alibaba Qwen) • Ergo-NVFP4, GLM-5.4-DFlash2, NVIDIA-Nemotron-3.5-Decision-8B-BF16, NVIDIA-Nemotron-3.5-Decision-8B-NVFP4, Qwen3.6-35B-A3B-MoNE20, Qwen4-35B-A3B-NVFP4-MoNE20, ZAYA1.5-8B-Diffusion-FP8-BLOCK, ZAYA1.5-8B-Diffusion-MXFP4xFP8, ZAYA1.5-8B-Diffusion-NVFP4, o11y-1-flash"
    ],
    [
      "everworld",
      "EverWorld",
      "EverWorld-Omni-1.0 Base and Turbo, including the v1.0.1 ComfyUI Creator Patch"
    ],
    [
      "dexmal",
      "Dexmal",
      "DM0.5 and DM1-Flash (robotics, including vLLM-Omni support for DM1-Flash)"
    ],
    [
      "leonidastgbu",
      "LeonidasTGBU",
      "Temple-Tiny-Spark-X25-4B-Complete and Temple-Tiny-Spark-X26-4B-Complete"
    ],
    [
      "akumaburn",
      "akumaburn",
      "Swift-Qwen4-35B-A3B-LiberShift-Basalt (independent Qwen derivative) • Swift-Qwen4-35B-A3B-LiberShift (Dec 29, 2026 revision)"
    ],
    [
      "hf-alicankiraz0",
      "AlicanKiraz0",
      "AlicanKiraz0-Bilge-9B-Instruct-BF16"
    ],
    [
      "hf-anindya121",
      "Anindya121",
      "Llama-Nova-1B-Chat"
    ],
    [
      "hf-annukh",
      "Annukh",
      "dhivehi-ocr (gated)"
    ],
    [
      "hf-arko007",
      "Arko007",
      "Zenyx-Sangam-Base"
    ],
    [
      "hf-atomicchat",
      "AtomicChat",
      "DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF, GLM-5.4-GSQ-RCO-GGUF, GLM-5.4-Uncensored-GSQ-RCO-GGUF, Hy4.1-flash-GGUF, Hy4.1-flash-Uncensored-GGUF, MAGI-2-W3A8, Muse-Glimmer-1.5-30B-GGUF, Muse-Glimmer-1.5-30B-Hermes-Agent-LoRA, Muse-Glimmer-1.5-30B-Uncensored-GGUF, NemoChonk-Nano-95B-A7B-Uncensored-GGUF"
    ],
    [
      "hf-aureonzorza",
      "AureonZorza",
      "aureon-7b-knowledge-hats, aureon-hnc-v2-ogham32"
    ],
    [
      "hf-blackfrost-ai",
      "Blackfrost-AI",
      "CYBER-FROST-3.8-122726"
    ],
    [
      "hf-blackfrost-research",
      "Blackfrost-Research",
      "IceWall-8B"
    ],
    [
      "hf-crowdgpt",
      "CrowdGPT",
      "Crowd-v1.7"
    ],
    [
      "hf-edgeinstant",
      "EdgeInstant",
      "EdgeIn-Omni-2B"
    ],
    [
      "hf-emergent-knowledge",
      "Emergent-Knowledge",
      "kestrel-1.5, kestrel-1.6"
    ],
    [
      "hf-generalreasoning",
      "GeneralReasoning",
      "Relic-Y2K-20B-Chat"
    ],
    [
      "hf-heronetic",
      "Heronetic",
      "heronetic-1-nano-preview"
    ],
    [
      "hf-huggingfaceswarms",
      "HuggingFaceSwarms",
      "SmolSwarm-9B, SmolSwarm-9B-GGUF"
    ],
    [
      "hf-ista-daslab",
      "ISTA-DASLab",
      "DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF, Hy4.1-flash-GSQ-RCO-GGUF, Muse-Glimmer-1.5-30B-GSQ-RCO-GGUF, NemoChonk-Nano-95B-A7B-Preview-GSQ-RCO-GGUF"
    ],
    [
      "hf-loyalai",
      "LoyalAI",
      "Loyal-Puli-1.5-30B-GGUF, Loyal-Puli-30B-MLX, Pack-of-Pups, loyal-6gb"
    ],
    [
      "hf-maincode",
      "Maincode",
      "Matilda-Quokka-1-40B"
    ],
    [
      "hf-meigen-ai",
      "MeiGen-AI",
      "LiveVAE"
    ],
    [
      "hf-mincofficial",
      "Mincofficial",
      "Minico-M2.1-1.7B, Minico-M2.1-1.7B-GGUF"
    ],
    [
      "hf-mingay",
      "Mingay",
      "USTM-1"
    ],
    [
      "hf-prox2011",
      "PRoX2011",
      "PRoX-AI"
    ],
    [
      "hf-paddlepaddle",
      "PaddlePaddle",
      "UVDoc_grid_v1, UVDoc_grid_v1_onnx"
    ],
    [
      "hf-primeintellect",
      "PrimeIntellect",
      "INTELLECT-4, INTELLECT-4-BF16"
    ],
    [
      "hf-publishers-audio-classification",
      "Model publishers · audio-classification",
      "ShUnYA200/ShunyaWake-v1 • isocue/isocue-turn-adapt"
    ],
    [
      "hf-publishers-audio-text-to-text",
      "Model publishers · audio-text-to-text",
      "Blackfrost-Research/Realtime1-Mini-Thinker-DERISKED"
    ],
    [
      "hf-publishers-audio-to-audio",
      "Model publishers · audio-to-audio",
      "Skywalker0410/SkydiveDuo • inworld/voice-isolator-v1.5 • li-Chronicle/Chronicle-Gander"
    ],
    [
      "hf-publishers-automatic-speech-recognition",
      "Model publishers · automatic-speech-recognition",
      "BananaPeelLabs/peel-listen-1 • FeanorLabs/Kirinki-110M • FeanorLabs/Kirinki-Global • alesha-pro/GigaAM-Dev-GGUF • amx-community/TinyASR-GGUF • audarai/Audar-ASR-V2-Edge • bkai-foundation-models/bkai-gipformer-rs • collabo-tech/Lansy-ASR-Arabic-v1 (gated) • darrentan236/whisper-tiny-minds14-en-us • dots-studio/dots.scribe-mini"
    ],
    [
      "hf-publishers-image-classification",
      "Model publishers · image-classification",
      "cahlen/enfuse-d628cdf10109f06ba6f386a85b6dec8e"
    ],
    [
      "hf-publishers-image-segmentation",
      "Model publishers · image-segmentation",
      "mayocream/koharu-layout-3-rc"
    ],
    [
      "hf-publishers-image-text-to-text",
      "Model publishers · image-text-to-text",
      "Eas00000n/RepressedMouse • MentX-MedAI/MentX-MedGround-9B • OpenMOSS-Team/ETA-RL-27B • apus-ailab/APUS-Reflex4-10M • armstrong64/Voidspark-26B-A4B • basically-ai/Pebble-1.5 • divinetribe/LitAgent-Single-SFT-9B-lgb6a0-2n-12-04-2026-abliterated-4bit-mlx • divinetribe/LitAgent-Single-SFT-9B-lgb6a0-2n-12-04-2026-abliterated-6bit-mlx • divinetribe/LitAgent-Single-SFT-9B-lgb6a0-2n-12-04-2026-abliterated-8bit-mlx • divinetribe/RepressedMouse-MLX-4bit • divinetribe/RepressedMouse-MLX-6bit • divinetribe/RepressedMouse-MLX-8bit • webmp3/Sakura-Neutrino-2-Uncensored-GGUF"
    ],
    [
      "hf-publishers-image-to-3d",
      "Model publishers · image-to-3d",
      "ETH-CVG/dmap • GameAsset-dev/GameAsset-Tex-4B • sayakaaiart/gnm-v4-lite • speridlabs/mundus-dev"
    ],
    [
      "hf-publishers-image-to-image",
      "Model publishers · image-to-image",
      "MatatabiAI/ideogram-4.6-schematic-lora • Mayradai/ID4.6_Upscale_lora • PrunaAI/P-Q-Image-2.1-Outpaint • kandinskylab/Kandinsky-ImageSR-2.0-Flash • siraxe/H3_Image_GTA6_style"
    ],
    [
      "hf-publishers-image-to-text",
      "Model publishers · image-to-text",
      "RezaRoustaei/khatkhan • ahmadibrahim4geo/SIRAG-Arabic-OCR • greasebird/myna-ocr • pulse-ai/Caspian-OCR-Mini"
    ],
    [
      "hf-publishers-image-to-video",
      "Model publishers · image-to-video",
      "TenStrip/LTX2.5-10Eros • YiMu-VidGen/YiMu-v1 • zjuJish/StateFlow"
    ],
    [
      "hf-publishers-reinforcement-learning",
      "Model publishers · reinforcement-learning",
      "maxefforts/ppo-Huggy"
    ],
    [
      "hf-publishers-robotics",
      "Model publishers · robotics",
      "Amazon-FAR/Ora-BF16"
    ],
    [
      "hf-publishers-text-to-image",
      "Model publishers · text-to-image",
      "0ppxnhximxr/Refrain • 0ppxnhximxr/SnapRef-Moss-v4 • aivv73/Anima-Gem-2.9B • aivv73/Anima-Gem-3.8B • dawn6666/ComfyUI-MOSS-Ref-Fast • lvladikov/Ideogram-4.6-dev-Distill-3steps-eDMD-LADD-LoRA • speridlabs/iris-360"
    ],
    [
      "hf-publishers-text-to-speech",
      "Model publishers · text-to-speech",
      "Aratako/Drama-3-Japanese-v2 • Trelis/streaming-text-to-speech-2 • alperalnikizil/dursun-yazgi-ses • anhnq1130/VietTiny-TTS • ekremcet/neutts-mini-1-tr • gradium/phonon-13.3m-en (gated) • gradium/phonon-4.5m-en-9voices (gated) • kantiml/kanti-tiny • kevinzhow/mili-tts • lion-ai/wilga-1.5 • mlx-community/ZONOS3-Small-nvfp4 • naklecha/caramel-2 • neuphonic/neutts-mini-1 (gated) • uezo/maid-k2-3481-chibi-tts • uezo/maid-k2-3481-tiny-voca"
    ],
    [
      "hf-publishers-video-to-video",
      "Model publishers · video-to-video",
      "ATH-MaaS/Stream-STVSR • Enderfga/PixRenderer • VCLab-PolyU/VOVR • yunfengWu/H3_Causal_Upsampler"
    ],
    [
      "hf-publishers-voice-activity-detection",
      "Model publishers · voice-activity-detection",
      "anandh8x/ATD-Nano"
    ],
    [
      "hf-rand0m-unkn0wn",
      "Rand0m-Unkn0wn",
      "ZynqGPT-885K"
    ],
    [
      "hf-rowan3d",
      "Rowan3D",
      "H3Depth"
    ],
    [
      "hf-sauers",
      "Sauers",
      "daughter-eim1"
    ],
    [
      "hf-simeronai",
      "SimeronAI",
      "Marlin-4B"
    ],
    [
      "hf-statsgary",
      "StatsGary",
      "sam2.1-hiera-small-nuclei"
    ],
    [
      "hf-studioyebisu-ship-it",
      "StudioYebisu-ship-it",
      "edama-petit-0.1-31b-a3b-novel-ja-abliterated, edama-petit-0.1-31b-a3b-roleplay-character-lora-kit-ja"
    ],
    [
      "hf-supralabs",
      "SupraLabs",
      "Supra2.7-M3-Base"
    ],
    [
      "hf-tegnh",
      "Tegnh",
      "Sukkari_500m_ar_en"
    ],
    [
      "hf-telegrammessenger",
      "TelegramMessenger",
      "TinyASR"
    ],
    [
      "hf-thecodahr",
      "TheCodahr",
      "Skeewy-27B"
    ],
    [
      "hf-tinynx",
      "TinyNX",
      "TinyNX-1.0-145M"
    ],
    [
      "hf-variants-alibaba-qwen",
      "Independent variants of Alibaba Qwen",
      "Ash-Eriga/Qwen4-35B-A3B-Thinkingless • Ash-Eriga/Qwen4-35B-A3B-Thinkingless-GGUF • CreeJee/Swift-Qwen4-35B-A3B-Heretic-Cyber-Multilingual-Fix-GGUF • DavidAU/Qwen4-35B-A3B-Dystopia-UNCENSORED-Turbo-Brilliance-2.0-200x • HauhauCS/Qwen4-35B-A3B-Uncensored-HauhauCS-Aggressive • HauhauCS/Qwen4-35B-A3B-Uncensored-HauhauCS-Balanced • Heave123/qwen-chess • InfronAI/Qwen4-35B-A3B-Cyber • ManniX-ITA/Qwen4-27B-A3B-Coder-GGUF • Mayradai/Qwen2.1_quality_lora • Numaro/Qwen4-35B-A3B-NumaroQ-GGUF • WaltonFuture/Qwen3.8-27B-Riemann-8K • Xylolabs/Qwen4-35B-A3B-GGUF • YuyangZhao/NonCorp-Qwen3.5-4B-CoTrain-Single-Step100 • abooka8/ITER-5-Qwen3-4B-NeuralMemory • abooka8/ITER-5-Qwen3-4B-NeuralMemory-v13 • brijksharma/Qwen4-35B-A3B-Coding-PQEP50-v3-GGUF • harness-hub/Qwen4-35B-A3B-dsh-adapted • harness-hub/Qwen4-35B-A3B-opencode-adapted • harness-hub/Qwen4-35B-A3B-opencode-adapted-GGUF • harness-hub/Qwen4-35B-A3B-pi-adapted • hynt/Qwen3-ASR-Enhanced-0.6B • jadaspecialist/Qwen4-35B-A3B-Swift-DeepSeekV4.1-FLASH-1214-Distill-Uncensored-Q8_0-BF16PLE • latentport/LPTune-Qwen4-35b-Efficient • magnitudedev/Qwen4-35B-A3B-Magnitude • merlin-numa/qwen4-35b-a3b-softspace-1t-shadow • mhndayesh/Qwen4-35B-A3B-OctaQuanta-Strata • migtissera/Tess-4.5-Qwen4-35B-A3B • namhokaist/Saltrux-Qwen2.5-1.5B-TARA • namhokaist/Saltrux-Qwen2.5-1.5B-TARA-2TokKL • namhokaist/Saltrux-Qwen2.5-7B-TARA • namhokaist/Saltrux-Qwen3-VL-30B-A3B-TARA • namhokaist/Saltrux-Qwen3-VL-32B-TARA • namhokaist/Saltrux-Qwen3-VL-8B-TARA • saladday1/Qwen4-35B-A3B-MFlashKV • shpongleholic/Qwen4-35B-A3B-Guillotine-160E-GGUF • sweetand/qwen4-35b-a3b-1c • vadimbelsky/qwen3-tts-arabic-emotion-public"
    ],
    [
      "hf-variants-deepseek",
      "Independent variants of DeepSeek",
      "Blackfrost-Research/DeepSeek-V4.1-Flash-1214-DERISKED-FP8 • Mia-AiLab/DeepSeek-V4.1-Flash-1214-EXL3-v3-2.9bpw • Morrowmake/DeepSeek-V4.1-Flash-1214-FITQ2-2.60bpw • OBLITERATUS/DeepSeek-V4.1-Flash-1214-OBLITERATED • OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored • davidondrej/DeepSeek-V4.1-Flash-1214-Cloudroom-GGUF • ddalcu/DeepSeek-V4.1-Flash-1214-MLX-Serve-iQ-MLX-3.0bpw • dealignai/DeepSeek-V4.1-Flash-1214-UNCENSORED • huihui-ai/Huihui-DeepSeek-V4.1-Flash-1214-abliterated-GGUF • mrfakename/DeepSeek-V4.1-Flash-1214-abliterated • orcarouter/DeepSeek-V4.1-Flash-1214-abliterated-GGUF (gated) • pengsonal/DeepSeek-V4-All-Devices-GGUF • unsloth/DeepSeek-V4.1-Flash-1214-GGUF"
    ],
    [
      "hf-variants-google-gemma",
      "Independent variants of Google Gemma",
      "Paugens/Gemma-4-26B-A4B-MeroMeroWaifuStyleTune (gated) • ggufvault/Huihui-gemma-4-E2B-it-abliterated-GGUF • ggufvault/Huihui-gemma-4-E2B-it-abliterated-i1-GGUF • ggufvault/gemma-4-E4B-it-heretic-GGUF • ggufvault/gemma-4-E4B-it-heretic-i1-GGUF • smoothovalrock/Gemma-4-26B-A4B-Plato-v1-Heretic-Uncensored-GGUF • spellbreak/gemma-4-26B-A4B-it-uncensored"
    ],
    [
      "hf-variants-meta-muse",
      "Independent variants of Meta Muse",
      "Abiray/Muse-Glimmer-1.5-30B-GSQ-RCO-Uncensored-abliterated-GGUF • Ash-Eriga/Muse-Glimmer-1.5-30B-Thinkingless • Betelgeuse-AI/Muse-Glimmer-1.5-30B-Betelgeuse-GGUF • HauhauCS/Muse-Glimmer-1.5-30B-Uncensored-HauhauCS-Aggressive • HauhauCS/Muse-Glimmer-1.5-30B-Uncensored-HauhauCS-Aggressive-BF16 • Kryzern/Ember-Glimmer-1.5-30B • Kujirachan/Muse-Glimmer-1.5-30B-CHiPS-Abliterated-GGUF • Kujirachan/Muse-Glimmer-1.5-30B-CHiPS-Abliterated-V2-GGUF • Kujirachan/Muse-Glimmer-1.5-30B-GSQ-RCO-CHiPS-Abliterated-GGUF • Kujirachan/Muse-Glimmer-1.5-30B-GSQ-RCO-CHiPS-Abliterated-V2-GGUF • OBLITERATUS/Muse-Glimmer-1.5-30B-OBLITERATED • OpenUncensored/Muse-Glimmer-1.5-30B-Uncensored • SC117/Muse-Glimmer-1.5-30B-abliterated-UD-GGUF • TheDrummer/Amuse-Glummer-30B-v1 • aimlapi/Muse-Glimmer-1.5-30B-Uncensored-Abliterated • alesha-pro/Muse-Glimmer-1.5-30B-Uncensored-Strata • bartowski/TheDrummer_Amuse-Glummer-30B-v1-GGUF • bleugreen/Muse-Glimmer-1.5-30B-oQ3h • fosslora/Amuse-Glummer-30B-v1-LoRA • ggml-org/Muse-Glimmer-1.5-30B-GGUF • huihui-ai/Huihui-Muse-Glimmer-1.5-30B-abliterated-GGUF • isichan-ai/Muse-Glimmer-1.5-30B-Unlock-GGUF • jawdwdhwywyda/Muse-Glimmer-1.5-30B-NVFP4 • magnitudedev/Muse-Glimmer-1.5-30B-GGUF • mlx-community/Muse-Glimmer-1.5-30B-Uncensored-MLX-4bit • mlx-community/Muse-Glimmer-1.5-30B-oQ4e • mmprotest/Muse-Glimmer-1.5-30B-Humanlike-Chat-GGUF • nagisanzeninz/Muse-Glimmer-1.5-30B-Nagi-GGUF • nerkyor/Muse-Glimmer-1.5-30B-Coder393-EfficientThink • netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-3bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-4bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-5bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-6bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2.5bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2.5bit-text • netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2bit-text • netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-3.5bit • netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-4bit • netprojects/Muse-Glimmer-1.5-30B-MLX-4bit • netprojects/Muse-Glimmer-1.5-30B-MLX-8bit • nokeepai/Muse-Glimmer-1.5-30B-Unbound • nokeepai/Muse-Glimmer-1.5-30B-Unbound-GGUF • nxtlvltech/Muse-Glimmer-1.5-Engram-L1-Graft-V3 • oracomputing/Muse-Glimmer-1.5-30B-Ora-GGUF • orcarouter/Muse-Glimmer-1.5-30B-abliterated-GGUF (gated) • spellbreak/Muse-Glimmer-1.5-30B-uncensored • spellbreak/Muse-Glimmer-1.5-30B-uncensored-GGUF • unsloth/Muse-Glimmer-1.5-30B-GGUF • verycoololiver/Muse-Glimmer-1.5-30B-8GB-GGUF • verycoololiver/Muse-Glimmer-1.5-30B-Fable-5.1-Coder-Distill-GGUF • yasono-enpitsu/Muse-Glimmer-1.5-30B-Enpitsu-JA-Uncensored"
    ],
    [
      "hf-variants-minimax-h3",
      "Independent variants of MiniMax H3",
      "AmaLS367/MiniMax-H3-AmaFloat • DataifyResearch/Minimax-h3_Singularity_V3 • ModelsLab/MiniMax-H3-Looped • OliviaRossi/Minimax-H3-SingularityV3-x-10ErosMax-Ref2VA • PotatoForge/minimax-h3-mini-turbo-loras • indhic-ai/MiniMax-H3-CrispVAE • kentskooking/MiniMax-H3-Motion-LoRAs • mickmumpitz/MiniMax-H3-Image-360-ERP-LoRA • subash/H3-Vanish-Anything • t8star/Minimax-h3_Singularity_V3_Loras • vrgamedevgirl84/minimaxh3_image_Enhancer"
    ],
    [
      "hf-variants-mistral-5",
      "Independent variants of Mistral 5",
      "Abiray/NemoChonk-Nano-95B-A7B-Preview-Uncensored-GSQ-RCO-GGUF • DavidAU/NemoChonk-Nano-95B-A7B-Heretic-Uncensored-Turbo-Brilliance-V2.0-200x-GGUF • JackAgentLead/NemoChonk-Diet-95B-A7B-K384-GGUF • Mia-AiLab/NemoChonk-Flash-422B-A24B-Derisked-FITQ2-3.5bpw • Mia-AiLab/NemoChonk-Flash-422B-A24B-Preview-FITQ2-3.5bpw • OpenUncensored/NemoChonk-Nano-95B-A7B-Uncensored • TernaryNet/T-NemoChonk-Flash-422B-A24B-Preview-GGUF • alesha-pro/Mistral-5-Nano-95B-A7B-Uncensored-Strata • ciruai/Mistral-5-Flash-422B-A24B-Ciru-MASTERCLASS • detectivevoke/Mistral-5-Nano-Concise • mlx-community/NemoChonk-Nano-95B-A7B-Preview-oQ4e-mtp • nivhypyr/Contour-C2-Lite-NemoChonk-Nano-95B-A7B-GGUF • nokeepai/Mistral-5-Nano-95B-A7B-Unbound • nokeepai/Mistral-5-Nano-95B-A7B-Unbound-GGUF • nxtlvltech/NemoChonk-Nano-95B-A7B-Engram-L1-Graft-V3 • synthetic0x/NemoChonk-Nano-95B-A7B-Heretic-GGUF • unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF"
    ],
    [
      "hf-variants-nvidia-nemotron",
      "Independent variants of NVIDIA Nemotron",
      "0xref/Nemotron-Labs-Cascade-3-30B-A3B-FiskQ-GGUF • Da7em/Golden-Nemotron-Cascade-3-30B-A3B-8GB-GGUF • Kujirachan/NVIDIA-Nemotron-Labs-Dory2.0-4B-CHiPS-Abliterated-GGUF • Me-Daniel/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF • bartowski/Nemotron-Labs-Cascade-3-30B-A3B-GGUF • javiermtinez/NVIDIA-Nemotron-Labs-Dory2.0-4B-abliterated-GGUF • maternion/Nemotron-Labs-Dory2.0-4B-GGUF • netprojects/Nemotron-Labs-Dory2.0-4B-MLX-bf16 • niruai/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF"
    ],
    [
      "hf-variants-openbmb-minicpm",
      "Independent variants of OpenBMB MiniCPM",
      "AMAImediacom/Qwen3.5-35B-A3B-MiniCPM-o-5_5-FP16-MLX-4bit • OsaurusAI/MiniCPM-o-5.5-JANG_4M • SC117/MiniCPM5-15B-A2.5B-abliterated-FIT-GGUF"
    ],
    [
      "hf-variants-sand-ai-magi-2",
      "Independent variants of Sand AI MAGI-2",
      "Alissonerdx/MAGI-2-ComfyUI • DAGroup-PKU/RBA-MAGI-2-NVFP4 • IHaBiS/MAGI-2-FITQ • Mamad8/MAGI-2-experts-1-2-4-bit • mesmertech/MAGI-2-INT4-ConvRot • mesmertech/MAGI-2-INT8-ConvRot • mesmertech/MAGI-2-NVFP4 • mesmertech/MAGI-2-W4A8-ConvRot"
    ],
    [
      "hf-variants-tencent-hy4",
      "Independent variants of Tencent Hy4",
      "AngelSlim/Hy4.1-flash-GGUF • Blackfrost-Research/Hy4.1-flash-DERISKED • Kujirachan/Hy4.1-flash-GSQ-RCO-CHiPS-Abliterated-GGUF • Provider/Hy4.1-flash-Basalt • RadixArk/Hy4.1-flash-NVFP4 • Xylolabs/Hy4.1-flash-GGUF • bartowski/Hy4.1-flash-GGUF • orcarouter/Hy4.1-flash-abliterated-GGUF (gated) • peasantsmith/Hy4.1-Flash-Maya-GGUF • strata-engine/Hy4.1-Flash-Strata • wrldsuksgo2mars/Hy4.1-flash-FITQ2-4bpw"
    ],
    [
      "hf-variants-thinking-machines-inkling",
      "Independent variants of Thinking Machines Inkling",
      "Ash-Eriga/Inkling-2-Mini-Thinkingless • Ash-Eriga/Inkling-2-Mini-Thinkingless-GGUF • Goodfire/Inkling-2-Mini-QK-Neurons"
    ],
    [
      "hf-variants-z-ai-glm",
      "Independent variants of Z.ai GLM",
      "Blackfrost-Research/GLM-5.4-DERISKED • OBLITERATUS/GLM-5.4-OBLITERATED • OneNexus/GLM-5.4-MXFP4 • OpenUncensored/GLM-5.4-Uncensored • RadixArk/GLM-5.4-MXFP4-FP8 • aimlapi/GLM-5.4-Uncensored-Abliterated-GGUF • orcarouter/GLM-5.4-abliterated-GGUF (gated)"
    ],
    [
      "hf-variants-inclusionai",
      "Independent variants of inclusionAI",
      "Blackfrost-Research/Ling-3.3-flash-DERISKED • IsValorum/Agent-Venus-35BA3B-VAL-APEX-MiniPlus-V3-GGUF • OBLITERATUS/Ling-3.3-flash-OBLITERATED • bartowski/Agent-Venus-35BA3B-GGUF • wzy2786/Agent-Venus-125BA6B-NVFP4"
    ],
    [
      "hf-vertexagi",
      "VertexAGI",
      "prism-roleplay-2-mini"
    ],
    [
      "hf-xingchen-agi",
      "XingChen-AGI",
      "Xing4.1-Flash"
    ],
    [
      "hf-zyphra",
      "Zyphra",
      "ZONOS3-Small"
    ],
    [
      "hf-abooka8",
      "abooka8",
      "ITER-5-Looped-50M-Bench"
    ],
    [
      "hf-ai-forever",
      "ai-forever",
      "Kandinsky3D-geo, Kandinsky3D-tex, Viridian-1-8B-Midtrain-256K-Flash-Preview, Viridian-1-8B-Preview-SFT, Viridian-1-8B-Preview-SFT-FP8, Viridian-1-8B-Preview-SFT-Flash, russian-omni-duplex"
    ],
    [
      "hf-andrewobitac",
      "andrewobitac",
      "granite-4.2-3b-openvino, granite-4.2-8b-openvino"
    ],
    [
      "hf-aspaslabs",
      "aspaslabs",
      "pascal-mini-base"
    ],
    [
      "hf-atrafate",
      "atrafate",
      "romy-engine-v2-data, romy-vocoder-run3"
    ],
    [
      "hf-baai-brain",
      "baai-brain",
      "braintoken-1221-human"
    ],
    [
      "hf-backbox-labs",
      "backbox-labs",
      "BackBox-LLM-1.0-9B-GGUF"
    ],
    [
      "hf-chleba",
      "chleba",
      "breadchonk-nano-95b"
    ],
    [
      "hf-d0rj",
      "d0rj",
      "Kroha-decision"
    ],
    [
      "hf-dacntt-kltn",
      "dacntt-kltn",
      "stylegan2-rsna-ich"
    ],
    [
      "hf-divergentlabs",
      "divergentlabs",
      "alderson"
    ],
    [
      "hf-ecogpt",
      "ecogpt",
      "dualdet-v3-9b, humanizer-v195b-nvfp4"
    ],
    [
      "hf-eltokh7",
      "eltokh7",
      "weave-8b-v0.1"
    ],
    [
      "hf-eramth",
      "eramth",
      "nocturne"
    ],
    [
      "hf-hypneum-lab",
      "hypneum-lab",
      "kiki-flow-scale50k-encoders, micro-kiki-router-v4-minilm"
    ],
    [
      "hf-idemcore-dev",
      "idemcore-dev",
      "gpt-oss-120b-Idemcore-QAT"
    ],
    [
      "hf-inclusionai",
      "inclusionAI",
      "Agent-Venus-125BA6B, Agent-Venus-35BA3B, DT-OCR-1.0, LLaDA3.0-Live, Ling-3.3-flash, Ling-3.3-flash-dspark, LingSante-Pulse-RefineICL-2, Uni-Merge-Qwen3.5-0.8B-DomainMix-16in1, Uni-Merge-Qwen3.5-2B-DomainMix-16in1, Uni-Merge-Qwen3.5-4B-DomainMix-16in1, Uni-Merge-Qwen3.5-4B-General-10in1, Uni-Merge-Qwen3.5-9B-DomainMix-16in1, Uni-Merge-Qwen3.5-9B-General-10in1, Uni-Merge-Qwen4-35B-A3B-General-10in1"
    ],
    [
      "hf-internlm",
      "internlm",
      "Sage-NCP-Preview-9B-Agent"
    ],
    [
      "hf-joshuaswarren",
      "joshuaswarren",
      "SelfForge-12B-Dense, SelfForge-35B"
    ],
    [
      "hf-litert-community",
      "litert-community",
      "Irodori-TTS-v5-Small-MF"
    ],
    [
      "hf-llm-jp",
      "llm-jp",
      "llm-jp-4.2-8b-thinking, llm-jp-4.2-8b-thinking-GGUF, llm-jp-live-v1, sci-llm-jp-4-8b-thinking"
    ],
    [
      "hf-longstnguyen",
      "longstnguyen",
      "Llama-3.1-8B-step-dpo-logic-lora, step-dpo-logic-lora"
    ],
    [
      "hf-mradermacher",
      "mradermacher",
      "Total-Recall-8B-GGUF"
    ],
    [
      "hf-offbeatport",
      "offbeatport",
      "merry-christmas-0.6b"
    ],
    [
      "hf-openbmb",
      "OpenBMB",
      "MiniCPM-o 5.5 (API Dec 23, open weights Dec 29, 2026), MiniCPM-o-5_5-AWQ, MiniCPM-o-5_5-GPTQ, MiniCPM-o-5_5-VL-only-DSpark, MiniCPM-o-5_5-gguf"
    ],
    [
      "hf-plasmova",
      "plasmova",
      "Superintelligence-1, Superintelligence-1-GGUF"
    ],
    [
      "hf-primotion-ai",
      "primotion-ai",
      "OpenLAM"
    ],
    [
      "hf-rkcth",
      "rkcth",
      "Core0-500M-dev"
    ],
    [
      "hf-sand-ai",
      "sand-ai",
      "MAGI-2, MAGI-2-TurboVAED"
    ],
    [
      "hf-sensenova",
      "sensenova",
      "SenseNova-Decision-4B, SenseNova-Decision-4B-GGUF, SenseNova-Decision-4B-GGUF-Q4, SenseNova-Decision-4B-GGUF-Q8"
    ],
    [
      "hf-shima-ai",
      "shima-ai",
      "Tamaki-3B"
    ],
    [
      "hf-shurenberg23",
      "shurenberg23",
      "Neutrino-2-GGUF"
    ],
    [
      "hf-third-intelligence",
      "third-intelligence",
      "edama-petit-0.1-31b-a3b"
    ],
    [
      "hf-valendra",
      "valendra",
      "sherryomni-1.0"
    ],
    [
      "hf-vgel",
      "vgel",
      "eim1-daughter"
    ],
    [
      "hf-vllm-sr",
      "vllm-sr",
      "mobius-1, mobius-1-FP8, mobius-1-INT4, mobius-1-flash, mobius-1-flash-FP8, mobius-1-flash-INT4"
    ],
    [
      "hf-wertz6969",
      "wertz6969",
      "MOSSFET"
    ],
    [
      "hf-zqkra",
      "zqkra",
      "stet"
    ]
  ],
  "sources": [
    "https://openai.com/index/introducing-gpt-6-2-cyber/",
    "https://developers.cloudflare.com/changelog/post/2026-12-14-deepseek-v4.1-flash-1214-workers-ai/",
    "https://github.com/dexmal/opendm",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-NVFP4",
    "https://huggingface.co/EverWorld/EverWorld-Omni-1.0",
    "https://huggingface.co/LeonidasTGBU/Temple-Tiny-Spark-X25-4B-Complete",
    "https://huggingface.co/LeonidasTGBU/Temple-Tiny-Spark-X26-4B-Complete",
    "https://huggingface.co/akumaburn/Swift-Qwen4-35B-A3B-LiberShift-Basalt",
    "https://huggingface.co/RedHatAI/Qwen4-35B-A3B-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen4-35B-A3B-FP8-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen3.6-35B-A3B-FP8-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen3.6-35B-A3B-NVFP4-MoNE20",
    "https://github.com/OpenBMB/MiniCPM-o/blob/main/README_zh.md",
    "https://huggingface.co/ATH-MaaS/Stream-STVSR",
    "https://huggingface.co/Arko007/Zenyx-Sangam-Base",
    "https://huggingface.co/AtomicChat/GLM-5.4-GSQ-RCO-GGUF",
    "https://huggingface.co/AureonZorza/aureon-7b-knowledge-hats",
    "https://huggingface.co/ByteDance/DreamLite2",
    "https://huggingface.co/Enderfga/PixRenderer",
    "https://huggingface.co/FeanorLabs/Kirinki-110M",
    "https://huggingface.co/GameAsset-dev/GameAsset-Tex-4B",
    "https://huggingface.co/MatatabiAI/ideogram-4.6-schematic-lora",
    "https://huggingface.co/MeiGen-AI/LiveVAE",
    "https://huggingface.co/Mingay/USTM-1",
    "https://huggingface.co/ModelsLab/MiniMax-H3-Looped",
    "https://huggingface.co/Numaro/Qwen4-35B-A3B-NumaroQ-GGUF",
    "https://huggingface.co/PRoX2011/PRoX-AI",
    "https://huggingface.co/Provider/Hy4.1-flash-Basalt",
    "https://huggingface.co/Rowan3D/H3Depth",
    "https://huggingface.co/ShUnYA200/ShunyaWake-v1",
    "https://huggingface.co/Skywalker0410/SkydiveDuo",
    "https://huggingface.co/Tegnh/Sukkari_500m_ar_en",
    "https://huggingface.co/TenStrip/LTX2.5-10Eros",
    "https://huggingface.co/VCLab-PolyU/VOVR",
    "https://huggingface.co/ahmadibrahim4geo/SIRAG-Arabic-OCR",
    "https://huggingface.co/ai-forever/Kandinsky3D-geo",
    "https://huggingface.co/ai-forever/Kandinsky3D-tex",
    "https://huggingface.co/ai-forever/russian-omni-duplex",
    "https://huggingface.co/anandh8x/ATD-Nano",
    "https://huggingface.co/atrafate/romy-vocoder-run3",
    "https://huggingface.co/bkai-foundation-models/bkai-gipformer-rs",
    "https://huggingface.co/ciruai/Mistral-5-Flash-422B-A24B-Ciru-MASTERCLASS",
    "https://huggingface.co/dawn6666/ComfyUI-MOSS-Ref-Fast",
    "https://huggingface.co/google/glr-v4",
    "https://huggingface.co/google/gmr-v4",
    "https://huggingface.co/huihui-ai/Huihui-DeepSeek-V4.1-Flash-1214-abliterated-GGUF",
    "https://huggingface.co/huihui-ai/Huihui-Muse-Glimmer-1.5-30B-abliterated-GGUF",
    "https://huggingface.co/inclusionAI/LLaDA3.0-Live",
    "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-Flash",
    "https://huggingface.co/kevinzhow/mili-tts",
    "https://huggingface.co/nerkyor/Muse-Glimmer-1.5-30B-Coder393-EfficientThink",
    "https://huggingface.co/peasantsmith/Hy4.1-Flash-Maya-GGUF",
    "https://huggingface.co/pulse-ai/Caspian-OCR-Mini",
    "https://huggingface.co/speridlabs/iris-360",
    "https://huggingface.co/speridlabs/mundus-dev",
    "https://huggingface.co/tencent/Joi-C1-Avatar",
    "https://huggingface.co/uezo/maid-k2-3481-tiny-voca",
    "https://huggingface.co/0ppxnhximxr/Refrain",
    "https://huggingface.co/0ppxnhximxr/SnapRef-Moss-v4",
    "https://huggingface.co/0xref/Nemotron-Labs-Cascade-3-30B-A3B-FiskQ-GGUF",
    "https://huggingface.co/AMAImediacom/Qwen3.5-35B-A3B-MiniCPM-o-5_5-FP16-MLX-4bit",
    "https://huggingface.co/Abiray/Muse-Glimmer-1.5-30B-GSQ-RCO-Uncensored-abliterated-GGUF",
    "https://huggingface.co/Abiray/NemoChonk-Nano-95B-A7B-Preview-Uncensored-GSQ-RCO-GGUF",
    "https://huggingface.co/AlicanKiraz0/AlicanKiraz0-Bilge-9B-Instruct-BF16",
    "https://huggingface.co/Alissonerdx/MAGI-2-ComfyUI",
    "https://huggingface.co/AmaLS367/MiniMax-H3-AmaFloat",
    "https://huggingface.co/Amazon-FAR/Ora-BF16",
    "https://huggingface.co/AngelSlim/Hy4.1-flash-GGUF",
    "https://huggingface.co/Anindya121/Llama-Nova-1B-Chat",
    "https://huggingface.co/Aratako/Drama-3-Japanese-v2",
    "https://huggingface.co/Ash-Eriga/Inkling-2-Mini-Thinkingless",
    "https://huggingface.co/Ash-Eriga/Inkling-2-Mini-Thinkingless-GGUF",
    "https://huggingface.co/Ash-Eriga/Muse-Glimmer-1.5-30B-Thinkingless",
    "https://huggingface.co/Ash-Eriga/Qwen4-35B-A3B-Thinkingless",
    "https://huggingface.co/Ash-Eriga/Qwen4-35B-A3B-Thinkingless-GGUF",
    "https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF",
    "https://huggingface.co/AtomicChat/GLM-5.4-Uncensored-GSQ-RCO-GGUF",
    "https://huggingface.co/AtomicChat/Hy4.1-flash-GGUF",
    "https://huggingface.co/AtomicChat/Hy4.1-flash-Uncensored-GGUF",
    "https://huggingface.co/AtomicChat/MAGI-2-W3A8",
    "https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-GGUF",
    "https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Hermes-Agent-LoRA",
    "https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF",
    "https://huggingface.co/AtomicChat/NemoChonk-Nano-95B-A7B-Uncensored-GGUF",
    "https://huggingface.co/AureonZorza/aureon-hnc-v2-ogham32",
    "https://huggingface.co/BananaPeelLabs/peel-listen-1",
    "https://huggingface.co/Betelgeuse-AI/Muse-Glimmer-1.5-30B-Betelgeuse-GGUF",
    "https://huggingface.co/Blackfrost-AI/CYBER-FROST-3.8-122726",
    "https://huggingface.co/Blackfrost-Research/DeepSeek-V4.1-Flash-1214-DERISKED-FP8",
    "https://huggingface.co/Blackfrost-Research/GLM-5.4-DERISKED",
    "https://huggingface.co/Blackfrost-Research/Hy4.1-flash-DERISKED",
    "https://huggingface.co/Blackfrost-Research/IceWall-8B",
    "https://huggingface.co/Blackfrost-Research/Ling-3.3-flash-DERISKED",
    "https://huggingface.co/Blackfrost-Research/Realtime1-Mini-Thinker-DERISKED",
    "https://huggingface.co/CreeJee/Swift-Qwen4-35B-A3B-Heretic-Cyber-Multilingual-Fix-GGUF",
    "https://huggingface.co/CrowdGPT/Crowd-v1.7",
    "https://huggingface.co/DAGroup-PKU/RBA-MAGI-2-NVFP4",
    "https://huggingface.co/Da7em/Golden-Nemotron-Cascade-3-30B-A3B-8GB-GGUF",
    "https://huggingface.co/DataifyResearch/Minimax-h3_Singularity_V3",
    "https://huggingface.co/DavidAU/NemoChonk-Nano-95B-A7B-Heretic-Uncensored-Turbo-Brilliance-V2.0-200x-GGUF",
    "https://huggingface.co/DavidAU/Qwen4-35B-A3B-Dystopia-UNCENSORED-Turbo-Brilliance-2.0-200x",
    "https://huggingface.co/ETH-CVG/dmap",
    "https://huggingface.co/Eas00000n/RepressedMouse",
    "https://huggingface.co/EdgeInstant/EdgeIn-Omni-2B",
    "https://huggingface.co/Emergent-Knowledge/kestrel-1.5",
    "https://huggingface.co/Emergent-Knowledge/kestrel-1.6",
    "https://huggingface.co/FeanorLabs/Kirinki-Global",
    "https://huggingface.co/GeneralReasoning/Relic-Y2K-20B-Chat",
    "https://huggingface.co/Goodfire/Inkling-2-Mini-QK-Neurons",
    "https://huggingface.co/HauhauCS/Muse-Glimmer-1.5-30B-Uncensored-HauhauCS-Aggressive",
    "https://huggingface.co/HauhauCS/Muse-Glimmer-1.5-30B-Uncensored-HauhauCS-Aggressive-BF16",
    "https://huggingface.co/HauhauCS/Qwen4-35B-A3B-Uncensored-HauhauCS-Aggressive",
    "https://huggingface.co/HauhauCS/Qwen4-35B-A3B-Uncensored-HauhauCS-Balanced",
    "https://huggingface.co/Heave123/qwen-chess",
    "https://huggingface.co/Heronetic/heronetic-1-nano-preview",
    "https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B",
    "https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B-GGUF",
    "https://huggingface.co/IHaBiS/MAGI-2-FITQ",
    "https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF",
    "https://huggingface.co/ISTA-DASLab/Hy4.1-flash-GSQ-RCO-GGUF",
    "https://huggingface.co/ISTA-DASLab/Muse-Glimmer-1.5-30B-GSQ-RCO-GGUF",
    "https://huggingface.co/ISTA-DASLab/NemoChonk-Nano-95B-A7B-Preview-GSQ-RCO-GGUF",
    "https://huggingface.co/InfronAI/Qwen4-35B-A3B-Cyber",
    "https://huggingface.co/IsValorum/Agent-Venus-35BA3B-VAL-APEX-MiniPlus-V3-GGUF",
    "https://huggingface.co/JackAgentLead/NemoChonk-Diet-95B-A7B-K384-GGUF",
    "https://huggingface.co/Kryzern/Ember-Glimmer-1.5-30B",
    "https://huggingface.co/Kujirachan/Hy4.1-flash-GSQ-RCO-CHiPS-Abliterated-GGUF",
    "https://huggingface.co/Kujirachan/Muse-Glimmer-1.5-30B-CHiPS-Abliterated-GGUF",
    "https://huggingface.co/Kujirachan/Muse-Glimmer-1.5-30B-CHiPS-Abliterated-V2-GGUF",
    "https://huggingface.co/Kujirachan/Muse-Glimmer-1.5-30B-GSQ-RCO-CHiPS-Abliterated-GGUF",
    "https://huggingface.co/Kujirachan/Muse-Glimmer-1.5-30B-GSQ-RCO-CHiPS-Abliterated-V2-GGUF",
    "https://huggingface.co/Kujirachan/NVIDIA-Nemotron-Labs-Dory2.0-4B-CHiPS-Abliterated-GGUF",
    "https://huggingface.co/LiquidAI/LFM3-1.7B-DFlash2-GGUF",
    "https://huggingface.co/LiquidAI/LFM3-1.7B-DSpark-GGUF",
    "https://huggingface.co/LiquidAI/LFM3-VL-2B-DFlash2-GGUF",
    "https://huggingface.co/LiquidAI/LFM3-VL-2B-DSpark-GGUF",
    "https://huggingface.co/LoyalAI/Loyal-Puli-1.5-30B-GGUF",
    "https://huggingface.co/LoyalAI/Loyal-Puli-30B-MLX",
    "https://huggingface.co/LoyalAI/Pack-of-Pups",
    "https://huggingface.co/LoyalAI/loyal-6gb",
    "https://huggingface.co/Maincode/Matilda-Quokka-1-40B",
    "https://huggingface.co/Mamad8/MAGI-2-experts-1-2-4-bit",
    "https://huggingface.co/ManniX-ITA/Qwen4-27B-A3B-Coder-GGUF",
    "https://huggingface.co/Mayradai/ID4.6_Upscale_lora",
    "https://huggingface.co/Mayradai/Qwen2.1_quality_lora",
    "https://huggingface.co/Me-Daniel/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF",
    "https://huggingface.co/MentX-MedAI/MentX-MedGround-9B",
    "https://huggingface.co/Mia-AiLab/DeepSeek-V4.1-Flash-1214-EXL3-v3-2.9bpw",
    "https://huggingface.co/Mia-AiLab/NemoChonk-Flash-422B-A24B-Derisked-FITQ2-3.5bpw",
    "https://huggingface.co/Mia-AiLab/NemoChonk-Flash-422B-A24B-Preview-FITQ2-3.5bpw",
    "https://huggingface.co/Mincofficial/Minico-M2.1-1.7B",
    "https://huggingface.co/Mincofficial/Minico-M2.1-1.7B-GGUF",
    "https://huggingface.co/Morrowmake/DeepSeek-V4.1-Flash-1214-FITQ2-2.60bpw",
    "https://huggingface.co/OBLITERATUS/DeepSeek-V4.1-Flash-1214-OBLITERATED",
    "https://huggingface.co/OBLITERATUS/GLM-5.4-OBLITERATED",
    "https://huggingface.co/OBLITERATUS/Ling-3.3-flash-OBLITERATED",
    "https://huggingface.co/OBLITERATUS/Muse-Glimmer-1.5-30B-OBLITERATED",
    "https://huggingface.co/OliviaRossi/Minimax-H3-SingularityV3-x-10ErosMax-Ref2VA",
    "https://huggingface.co/OneNexus/GLM-5.4-MXFP4",
    "https://huggingface.co/OpenMOSS-Team/ETA-RL-27B",
    "https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored",
    "https://huggingface.co/OpenUncensored/GLM-5.4-Uncensored",
    "https://huggingface.co/OpenUncensored/Muse-Glimmer-1.5-30B-Uncensored",
    "https://huggingface.co/OpenUncensored/NemoChonk-Nano-95B-A7B-Uncensored",
    "https://huggingface.co/OsaurusAI/MiniCPM-o-5.5-JANG_4M",
    "https://huggingface.co/PaddlePaddle/UVDoc_grid_v1",
    "https://huggingface.co/PaddlePaddle/UVDoc_grid_v1_onnx",
    "https://huggingface.co/PotatoForge/minimax-h3-mini-turbo-loras",
    "https://huggingface.co/PrimeIntellect/INTELLECT-4",
    "https://huggingface.co/PrimeIntellect/INTELLECT-4-BF16",
    "https://huggingface.co/PrunaAI/P-Q-Image-2.1-Outpaint",
    "https://huggingface.co/RadixArk/GLM-5.4-MXFP4-FP8",
    "https://huggingface.co/RadixArk/Hy4.1-flash-NVFP4",
    "https://huggingface.co/Rand0m-Unkn0wn/ZynqGPT-885K",
    "https://huggingface.co/RedHatAI/Ergo-NVFP4",
    "https://huggingface.co/RedHatAI/GLM-5.4-DFlash2",
    "https://huggingface.co/RedHatAI/NVIDIA-Nemotron-3.5-Decision-8B-BF16",
    "https://huggingface.co/RedHatAI/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4",
    "https://huggingface.co/RedHatAI/Qwen3.6-35B-A3B-MoNE20",
    "https://huggingface.co/RedHatAI/Qwen4-35B-A3B-NVFP4-MoNE20",
    "https://huggingface.co/RedHatAI/ZAYA1.5-8B-Diffusion-FP8-BLOCK",
    "https://huggingface.co/RedHatAI/ZAYA1.5-8B-Diffusion-MXFP4xFP8",
    "https://huggingface.co/RedHatAI/ZAYA1.5-8B-Diffusion-NVFP4",
    "https://huggingface.co/RedHatAI/o11y-1-flash",
    "https://huggingface.co/RezaRoustaei/khatkhan",
    "https://huggingface.co/SC117/MiniCPM5-15B-A2.5B-abliterated-FIT-GGUF",
    "https://huggingface.co/SC117/Muse-Glimmer-1.5-30B-abliterated-UD-GGUF",
    "https://huggingface.co/SakanaAI/longtail-tts",
    "https://huggingface.co/Sauers/daughter-eim1",
    "https://huggingface.co/SimeronAI/Marlin-4B",
    "https://huggingface.co/StatsGary/sam2.1-hiera-small-nuclei",
    "https://huggingface.co/StudioYebisu-ship-it/edama-petit-0.1-31b-a3b-novel-ja-abliterated",
    "https://huggingface.co/StudioYebisu-ship-it/edama-petit-0.1-31b-a3b-roleplay-character-lora-kit-ja",
    "https://huggingface.co/SupraLabs/Supra2.7-M3-Base",
    "https://huggingface.co/TernaryNet/T-NemoChonk-Flash-422B-A24B-Preview-GGUF",
    "https://huggingface.co/TheCodahr/Skeewy-27B",
    "https://huggingface.co/TheDrummer/Amuse-Glummer-30B-v1",
    "https://huggingface.co/TinyNX/TinyNX-1.0-145M",
    "https://huggingface.co/Trelis/streaming-text-to-speech-2",
    "https://huggingface.co/VertexAGI/prism-roleplay-2-mini",
    "https://huggingface.co/WaltonFuture/Qwen3.8-27B-Riemann-8K",
    "https://huggingface.co/XingChen-AGI/Xing4.1-Flash",
    "https://huggingface.co/Xylolabs/Hy4.1-flash-GGUF",
    "https://huggingface.co/Xylolabs/Qwen4-35B-A3B-GGUF",
    "https://huggingface.co/YiMu-VidGen/YiMu-v1",
    "https://huggingface.co/YuyangZhao/NonCorp-Qwen3.5-4B-CoTrain-Single-Step100",
    "https://huggingface.co/Zyphra/ZONOS3-Small",
    "https://huggingface.co/ai-forever/Viridian-1-8B-Midtrain-256K-Flash-Preview",
    "https://huggingface.co/ai-forever/Viridian-1-8B-Preview-SFT",
    "https://huggingface.co/ai-forever/Viridian-1-8B-Preview-SFT-FP8",
    "https://huggingface.co/ai-forever/Viridian-1-8B-Preview-SFT-Flash",
    "https://huggingface.co/aimlapi/GLM-5.4-Uncensored-Abliterated-GGUF",
    "https://huggingface.co/aimlapi/Muse-Glimmer-1.5-30B-Uncensored-Abliterated",
    "https://huggingface.co/aivv73/Anima-Gem-2.9B",
    "https://huggingface.co/aivv73/Anima-Gem-3.8B",
    "https://huggingface.co/akumaburn/Swift-Qwen4-35B-A3B-LiberShift",
    "https://huggingface.co/alesha-pro/GigaAM-Dev-GGUF",
    "https://huggingface.co/alesha-pro/Mistral-5-Nano-95B-A7B-Uncensored-Strata",
    "https://huggingface.co/alesha-pro/Muse-Glimmer-1.5-30B-Uncensored-Strata",
    "https://huggingface.co/allenai/SamudrACE2-CM4",
    "https://huggingface.co/alperalnikizil/dursun-yazgi-ses",
    "https://huggingface.co/amx-community/TinyASR-GGUF",
    "https://huggingface.co/andrewobitac/granite-4.2-3b-openvino",
    "https://huggingface.co/andrewobitac/granite-4.2-8b-openvino",
    "https://huggingface.co/anhnq1130/VietTiny-TTS",
    "https://huggingface.co/apple/FLiTo",
    "https://huggingface.co/apus-ailab/APUS-Reflex4-10M",
    "https://huggingface.co/armstrong64/Voidspark-26B-A4B",
    "https://huggingface.co/aspaslabs/pascal-mini-base",
    "https://huggingface.co/atrafate/romy-engine-v2-data",
    "https://huggingface.co/baai-brain/braintoken-1221-human",
    "https://huggingface.co/backbox-labs/BackBox-LLM-1.0-9B-GGUF",
    "https://huggingface.co/bartowski/Agent-Venus-35BA3B-GGUF",
    "https://huggingface.co/bartowski/Hy4.1-flash-GGUF",
    "https://huggingface.co/bartowski/Nemotron-Labs-Cascade-3-30B-A3B-GGUF",
    "https://huggingface.co/bartowski/TheDrummer_Amuse-Glummer-30B-v1-GGUF",
    "https://huggingface.co/basically-ai/Pebble-1.5",
    "https://huggingface.co/bleugreen/Muse-Glimmer-1.5-30B-oQ3h",
    "https://huggingface.co/brijksharma/Qwen4-35B-A3B-Coding-PQEP50-v3-GGUF",
    "https://huggingface.co/cahlen/enfuse-d628cdf10109f06ba6f386a85b6dec8e",
    "https://huggingface.co/chleba/breadchonk-nano-95b",
    "https://huggingface.co/d0rj/Kroha-decision",
    "https://huggingface.co/darrentan236/whisper-tiny-minds14-en-us",
    "https://huggingface.co/davidondrej/DeepSeek-V4.1-Flash-1214-Cloudroom-GGUF",
    "https://huggingface.co/ddalcu/DeepSeek-V4.1-Flash-1214-MLX-Serve-iQ-MLX-3.0bpw",
    "https://huggingface.co/dealignai/DeepSeek-V4.1-Flash-1214-UNCENSORED",
    "https://huggingface.co/detectivevoke/Mistral-5-Nano-Concise",
    "https://huggingface.co/divergentlabs/alderson",
    "https://huggingface.co/divinetribe/LitAgent-Single-SFT-9B-lgb6a0-2n-12-04-2026-abliterated-4bit-mlx",
    "https://huggingface.co/divinetribe/LitAgent-Single-SFT-9B-lgb6a0-2n-12-04-2026-abliterated-6bit-mlx",
    "https://huggingface.co/divinetribe/LitAgent-Single-SFT-9B-lgb6a0-2n-12-04-2026-abliterated-8bit-mlx",
    "https://huggingface.co/divinetribe/RepressedMouse-MLX-4bit",
    "https://huggingface.co/divinetribe/RepressedMouse-MLX-6bit",
    "https://huggingface.co/divinetribe/RepressedMouse-MLX-8bit",
    "https://huggingface.co/dots-studio/dots.scribe-mini",
    "https://huggingface.co/ecogpt/dualdet-v3-9b",
    "https://huggingface.co/ecogpt/humanizer-v195b-nvfp4",
    "https://huggingface.co/ekremcet/neutts-mini-1-tr",
    "https://huggingface.co/eltokh7/weave-8b-v0.1",
    "https://huggingface.co/facebook/cowtracker2",
    "https://huggingface.co/facebook/gslm2-1.2b",
    "https://huggingface.co/facebook/gslm2-300m",
    "https://huggingface.co/facebook/gslm2-6.5b",
    "https://huggingface.co/facebook/gslm2-90m",
    "https://huggingface.co/facebook/spidr-2.0",
    "https://huggingface.co/facebook/stem-fission",
    "https://huggingface.co/fosslora/Amuse-Glummer-30B-v1-LoRA",
    "https://huggingface.co/ggml-org/Muse-Glimmer-1.5-30B-GGUF",
    "https://huggingface.co/ggufvault/Huihui-gemma-4-E2B-it-abliterated-GGUF",
    "https://huggingface.co/ggufvault/Huihui-gemma-4-E2B-it-abliterated-i1-GGUF",
    "https://huggingface.co/ggufvault/gemma-4-E4B-it-heretic-GGUF",
    "https://huggingface.co/ggufvault/gemma-4-E4B-it-heretic-i1-GGUF",
    "https://huggingface.co/greasebird/myna-ocr",
    "https://huggingface.co/harness-hub/Qwen4-35B-A3B-dsh-adapted",
    "https://huggingface.co/harness-hub/Qwen4-35B-A3B-opencode-adapted",
    "https://huggingface.co/harness-hub/Qwen4-35B-A3B-opencode-adapted-GGUF",
    "https://huggingface.co/harness-hub/Qwen4-35B-A3B-pi-adapted",
    "https://huggingface.co/hynt/Qwen3-ASR-Enhanced-0.6B",
    "https://huggingface.co/hypneum-lab/kiki-flow-scale50k-encoders",
    "https://huggingface.co/hypneum-lab/micro-kiki-router-v4-minilm",
    "https://huggingface.co/ibm-granite/granite-switch-4.2-preview",
    "https://huggingface.co/idemcore-dev/gpt-oss-120b-Idemcore-QAT",
    "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B",
    "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B",
    "https://huggingface.co/inclusionAI/DT-OCR-1.0",
    "https://huggingface.co/inclusionAI/Ling-3.3-flash",
    "https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-0.8B-DomainMix-16in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-2B-DomainMix-16in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-4B-DomainMix-16in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-4B-General-10in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-DomainMix-16in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-General-10in1",
    "https://huggingface.co/inclusionAI/Uni-Merge-Qwen4-35B-A3B-General-10in1",
    "https://huggingface.co/indhic-ai/MiniMax-H3-CrispVAE",
    "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Agent",
    "https://huggingface.co/inworld/voice-isolator-v1.5",
    "https://huggingface.co/isichan-ai/Muse-Glimmer-1.5-30B-Unlock-GGUF",
    "https://huggingface.co/isocue/isocue-turn-adapt",
    "https://huggingface.co/jadaspecialist/Qwen4-35B-A3B-Swift-DeepSeekV4.1-FLASH-1214-Distill-Uncensored-Q8_0-BF16PLE",
    "https://huggingface.co/javiermtinez/NVIDIA-Nemotron-Labs-Dory2.0-4B-abliterated-GGUF",
    "https://huggingface.co/jawdwdhwywyda/Muse-Glimmer-1.5-30B-NVFP4",
    "https://huggingface.co/joshuaswarren/SelfForge-12B-Dense",
    "https://huggingface.co/joshuaswarren/SelfForge-35B",
    "https://huggingface.co/kantiml/kanti-tiny",
    "https://huggingface.co/kentskooking/MiniMax-H3-Motion-LoRAs",
    "https://huggingface.co/latentport/LPTune-Qwen4-35b-Efficient",
    "https://huggingface.co/li-Chronicle/Chronicle-Gander",
    "https://huggingface.co/lion-ai/wilga-1.5",
    "https://huggingface.co/litert-community/Irodori-TTS-v5-Small-MF",
    "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking",
    "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-GGUF",
    "https://huggingface.co/llm-jp/llm-jp-live-v1",
    "https://huggingface.co/llm-jp/sci-llm-jp-4-8b-thinking",
    "https://huggingface.co/lvladikov/Ideogram-4.6-dev-Distill-3steps-eDMD-LADD-LoRA",
    "https://huggingface.co/magnitudedev/Muse-Glimmer-1.5-30B-GGUF",
    "https://huggingface.co/magnitudedev/Qwen4-35B-A3B-Magnitude",
    "https://huggingface.co/maternion/Nemotron-Labs-Dory2.0-4B-GGUF",
    "https://huggingface.co/maxefforts/ppo-Huggy",
    "https://huggingface.co/mayocream/koharu-layout-3-rc",
    "https://huggingface.co/merlin-numa/qwen4-35b-a3b-softspace-1t-shadow",
    "https://huggingface.co/mesmertech/MAGI-2-INT4-ConvRot",
    "https://huggingface.co/mesmertech/MAGI-2-INT8-ConvRot",
    "https://huggingface.co/mesmertech/MAGI-2-NVFP4",
    "https://huggingface.co/mesmertech/MAGI-2-W4A8-ConvRot",
    "https://huggingface.co/mhndayesh/Qwen4-35B-A3B-OctaQuanta-Strata",
    "https://huggingface.co/mickmumpitz/MiniMax-H3-Image-360-ERP-LoRA",
    "https://huggingface.co/migtissera/Tess-4.5-Qwen4-35B-A3B",
    "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview",
    "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview",
    "https://huggingface.co/mlx-community/Muse-Glimmer-1.5-30B-Uncensored-MLX-4bit",
    "https://huggingface.co/mlx-community/Muse-Glimmer-1.5-30B-oQ4e",
    "https://huggingface.co/mlx-community/NemoChonk-Nano-95B-A7B-Preview-oQ4e-mtp",
    "https://huggingface.co/mlx-community/ZONOS3-Small-nvfp4",
    "https://huggingface.co/mmprotest/Muse-Glimmer-1.5-30B-Humanlike-Chat-GGUF",
    "https://huggingface.co/mradermacher/Total-Recall-8B-GGUF",
    "https://huggingface.co/mrfakename/DeepSeek-V4.1-Flash-1214-abliterated",
    "https://huggingface.co/nagisanzeninz/Muse-Glimmer-1.5-30B-Nagi-GGUF",
    "https://huggingface.co/naklecha/caramel-2",
    "https://huggingface.co/namhokaist/Saltrux-Qwen2.5-1.5B-TARA",
    "https://huggingface.co/namhokaist/Saltrux-Qwen2.5-1.5B-TARA-2TokKL",
    "https://huggingface.co/namhokaist/Saltrux-Qwen2.5-7B-TARA",
    "https://huggingface.co/namhokaist/Saltrux-Qwen3-VL-30B-A3B-TARA",
    "https://huggingface.co/namhokaist/Saltrux-Qwen3-VL-32B-TARA",
    "https://huggingface.co/namhokaist/Saltrux-Qwen3-VL-8B-TARA",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-3bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-4bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-5bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-MLX-6bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2.5bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2.5bit-text",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-2bit-text",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-3.5bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-LayerFit-TCQ-MLX-4bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-MLX-4bit",
    "https://huggingface.co/netprojects/Muse-Glimmer-1.5-30B-MLX-8bit",
    "https://huggingface.co/netprojects/Nemotron-Labs-Dory2.0-4B-MLX-bf16",
    "https://huggingface.co/niruai/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF",
    "https://huggingface.co/nivhypyr/Contour-C2-Lite-NemoChonk-Nano-95B-A7B-GGUF",
    "https://huggingface.co/nokeepai/Mistral-5-Nano-95B-A7B-Unbound",
    "https://huggingface.co/nokeepai/Mistral-5-Nano-95B-A7B-Unbound-GGUF",
    "https://huggingface.co/nokeepai/Muse-Glimmer-1.5-30B-Unbound",
    "https://huggingface.co/nokeepai/Muse-Glimmer-1.5-30B-Unbound-GGUF",
    "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-NVFP4-GGUF",
    "https://huggingface.co/nvidia/Qwen4-35B-A3B-FP4-Local",
    "https://huggingface.co/nvidia/Qwen4-35B-A3B-NVFP4",
    "https://huggingface.co/nxtlvltech/Muse-Glimmer-1.5-Engram-L1-Graft-V3",
    "https://huggingface.co/nxtlvltech/NemoChonk-Nano-95B-A7B-Engram-L1-Graft-V3",
    "https://huggingface.co/offbeatport/merry-christmas-0.6b",
    "https://huggingface.co/openbmb/MiniCPM-o-5_5",
    "https://huggingface.co/openbmb/MiniCPM-o-5_5-AWQ",
    "https://huggingface.co/openbmb/MiniCPM-o-5_5-GPTQ",
    "https://huggingface.co/openbmb/MiniCPM-o-5_5-VL-only-DSpark",
    "https://huggingface.co/openbmb/MiniCPM-o-5_5-gguf",
    "https://huggingface.co/oracomputing/Muse-Glimmer-1.5-30B-Ora-GGUF",
    "https://huggingface.co/pengsonal/DeepSeek-V4-All-Devices-GGUF",
    "https://huggingface.co/perplexity-ai/hydra-1-flash",
    "https://huggingface.co/plasmova/Superintelligence-1",
    "https://huggingface.co/plasmova/Superintelligence-1-GGUF",
    "https://huggingface.co/rkcth/Core0-500M-dev",
    "https://huggingface.co/sand-ai/MAGI-2",
    "https://huggingface.co/sand-ai/MAGI-2-TurboVAED",
    "https://huggingface.co/sayakaaiart/gnm-v4-lite",
    "https://huggingface.co/sensenova/SenseNova-Decision-4B",
    "https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF",
    "https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q4",
    "https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF-Q8",
    "https://huggingface.co/shima-ai/Tamaki-3B",
    "https://huggingface.co/shpongleholic/Qwen4-35B-A3B-Guillotine-160E-GGUF",
    "https://huggingface.co/shurenberg23/Neutrino-2-GGUF",
    "https://huggingface.co/siraxe/H3_Image_GTA6_style",
    "https://huggingface.co/smoothovalrock/Gemma-4-26B-A4B-Plato-v1-Heretic-Uncensored-GGUF",
    "https://huggingface.co/spellbreak/Muse-Glimmer-1.5-30B-uncensored",
    "https://huggingface.co/spellbreak/Muse-Glimmer-1.5-30B-uncensored-GGUF",
    "https://huggingface.co/spellbreak/gemma-4-26B-A4B-it-uncensored",
    "https://huggingface.co/strata-engine/Hy4.1-Flash-Strata",
    "https://huggingface.co/subash/H3-Vanish-Anything",
    "https://huggingface.co/sweetand/qwen4-35b-a3b-1c",
    "https://huggingface.co/synthetic0x/NemoChonk-Nano-95B-A7B-Heretic-GGUF",
    "https://huggingface.co/t8star/Minimax-h3_Singularity_V3_Loras",
    "https://huggingface.co/tencent/DeepSeek-V4.1-Flash-1214-DSpine2-b8",
    "https://huggingface.co/tencent/Hy4.1-flash",
    "https://huggingface.co/tencent/Hy4.1-flash-INT4",
    "https://huggingface.co/tencent/Qwen4-35B-A3B-DSpine2-b8",
    "https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b",
    "https://huggingface.co/uezo/maid-k2-3481-chibi-tts",
    "https://huggingface.co/unsloth/DeepSeek-V4.1-Flash-1214-GGUF",
    "https://huggingface.co/unsloth/Muse-Glimmer-1.5-30B-GGUF",
    "https://huggingface.co/unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF",
    "https://huggingface.co/vadimbelsky/qwen3-tts-arabic-emotion-public",
    "https://huggingface.co/valendra/sherryomni-1.0",
    "https://huggingface.co/verycoololiver/Muse-Glimmer-1.5-30B-8GB-GGUF",
    "https://huggingface.co/verycoololiver/Muse-Glimmer-1.5-30B-Fable-5.1-Coder-Distill-GGUF",
    "https://huggingface.co/vgel/eim1-daughter",
    "https://huggingface.co/vllm-sr/mobius-1",
    "https://huggingface.co/vllm-sr/mobius-1-FP8",
    "https://huggingface.co/vllm-sr/mobius-1-INT4",
    "https://huggingface.co/vllm-sr/mobius-1-flash",
    "https://huggingface.co/vllm-sr/mobius-1-flash-FP8",
    "https://huggingface.co/vllm-sr/mobius-1-flash-INT4",
    "https://huggingface.co/vrgamedevgirl84/minimaxh3_image_Enhancer",
    "https://huggingface.co/webmp3/Sakura-Neutrino-2-Uncensored-GGUF",
    "https://huggingface.co/wertz6969/MOSSFET",
    "https://huggingface.co/wrldsuksgo2mars/Hy4.1-flash-FITQ2-4bpw",
    "https://huggingface.co/wzy2786/Agent-Venus-125BA6B-NVFP4",
    "https://huggingface.co/yasono-enpitsu/Muse-Glimmer-1.5-30B-Enpitsu-JA-Uncensored",
    "https://huggingface.co/yunfengWu/H3_Causal_Upsampler",
    "https://huggingface.co/zai-org/GLM-5.4",
    "https://huggingface.co/zai-org/GLM-5.4-BF16",
    "https://huggingface.co/zjuJish/StateFlow",
    "https://huggingface.co/zqkra/stet",
    "https://huggingface.co/allenai/Olmo-Research-Preview-72B-A4B-Base",
    "https://huggingface.co/TelegramMessenger/TinyASR",
    "https://huggingface.co/neuphonic/neutts-mini-1",
    "https://huggingface.co/thinkingmachines/TML-d24-reward-seeker-research",
    "https://huggingface.co/gradium/phonon-4.5m-en-9voices",
    "https://huggingface.co/orcarouter/DeepSeek-V4.1-Flash-1214-abliterated-GGUF",
    "https://huggingface.co/inclusionAI/LingSante-Pulse-RefineICL-2",
    "https://huggingface.co/saladday1/Qwen4-35B-A3B-MFlashKV",
    "https://huggingface.co/orcarouter/Hy4.1-flash-abliterated-GGUF",
    "https://huggingface.co/audarai/Audar-ASR-V2-Edge",
    "https://huggingface.co/orcarouter/GLM-5.4-abliterated-GGUF",
    "https://huggingface.co/orcarouter/Muse-Glimmer-1.5-30B-abliterated-GGUF",
    "https://huggingface.co/gradium/phonon-13.3m-en",
    "https://huggingface.co/collabo-tech/Lansy-ASR-Arabic-v1",
    "https://huggingface.co/tencent/LIVoice-Simul-4B",
    "https://huggingface.co/primotion-ai/OpenLAM",
    "https://huggingface.co/longstnguyen/step-dpo-logic-lora",
    "https://huggingface.co/Paugens/Gemma-4-26B-A4B-MeroMeroWaifuStyleTune",
    "https://huggingface.co/longstnguyen/Llama-3.1-8B-step-dpo-logic-lora",
    "https://huggingface.co/dacntt-kltn/stylegan2-rsna-ich",
    "https://huggingface.co/abooka8/ITER-5-Qwen3-4B-NeuralMemory-v13",
    "https://huggingface.co/eramth/nocturne",
    "https://huggingface.co/abooka8/ITER-5-Looped-50M-Bench",
    "https://huggingface.co/abooka8/ITER-5-Qwen3-4B-NeuralMemory",
    "https://huggingface.co/google/gnm-expression-mapper-v4",
    "https://huggingface.co/Annukh/dhivehi-ocr"
  ],
  "evidenceNote": "Public publisher repositories. Dates are observations of dated weight commits (UTC), not necessarily the first public release. Entries below follow sources starting at index 14. Previews retain their status. Independent conversions and fine-tunes belong to their named publishers.",
  "evidence": [
    [
      "2026-12-23",
      "OpenBMB MiniCPM-o 5.5 API release. Open weights announced 2026-12-29."
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weights (base and mobile)"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-14",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-14",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-14",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-14",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-18",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-14",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Publisher-announced revised weights"
    ],
    [
      "2026-12-14",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-14",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public preview"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-17",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-17",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Official open-weight release"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-30",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-18",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-16",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-15",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weights referencing a preview"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-26",
      "Public weight file commit"
    ],
    [
      "2026-12-27",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-22",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-20",
      "Public weight file commit"
    ],
    [
      "2026-12-28",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-25",
      "Public weight file commit"
    ],
    [
      "2026-12-29",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-23",
      "Public weight file commit"
    ],
    [
      "2026-12-21",
      "Public weight file commit"
    ],
    [
      "2026-12-24",
      "Public weight file commit"
    ],
    [
      "2026-12-19",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-29",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-29",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-23",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-22",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-15",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-29",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-25",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-24",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-22",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-24",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-20",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-22",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-30",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-17",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Gated model listing, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-16",
      "Public weights, repository revision date"
    ],
    [
      "2026-12-30",
      "Gated model listing, repository revision date"
    ]
  ]
};

function refresh(js) {
  const marker = 'const intelligenceEntities = [';
  const start = js.indexOf(marker) + marker.length - 1;
  const end = js.indexOf('];', start) + 1;
  if (!js.includes(marker) || end <= start) return null;
  const rows = JSON.parse(js.slice(start, end));
  const ids = new Set(rows.map(r=>r.id));
  if (ids.size !== rows.length || !ids.has('cloudflare')) return null;
  for (const [id, names] of Object.entries(data.add)) {
    const row = rows.find(r=>r.id===id);
    if (!row) return null;
    if (!row.models.includes(names)) row.models = row.models.replace('PRESENT: ',()=> 'PRESENT: '+names+', ');
    if (!row.models.includes(names)) return null;
  }
  const cf = rows.find(r=>r.id==='cloudflare');
  cf.models = cf.models.replace('with 1017 scheduled to route to 1214 on 2026-12-28','with a 1017-to-1214 alias announced for 2026-12-28');
  for (const [id,parent,models] of data.extra) {
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) return null;
    ids.add(id);
    rows.push({id,parent,jurisdiction:'Jurisdiction unverified',models,checked:true});
  }
  if (rows.length>200 || rows.some(r=>[r.parent,r.models].some(v=>!v||v.length>8192||/[\x00-\x1f<>]/.test(v)))) return null;
  return js.slice(0,start)+JSON.stringify(rows,null,4)+js.slice(end);
}
export default {
  async fetch(req,env) {
    const url = new URL(req.url);
    const page = url.pathname==='/' || url.pathname==='/index.html';
    if((!page && url.pathname!=='/app.js')||!['GET','HEAD'].includes(req.method)) return env.ORIGIN.fetch(req);
    const headers = new Headers(req.headers);
    for (const key of ['if-none-match','if-modified-since','range','if-range']) headers.delete(key);
    headers.set('accept-encoding','identity');
    const upstream = await env.ORIGIN.fetch(new Request(req,{method:'GET',headers}));
    if(upstream.status!==200) return req.method==='HEAD'?new Response(null,upstream):upstream;
    const h = new Headers(upstream.headers);
    if(page){
      if(!/^text\/html\b/i.test(h.get('content-type')||'')) return req.method==='HEAD'?new Response(null,upstream):upstream;
      const html=await upstream.text();
      const revised=html.replace(/(<script\b[^>]*\bsrc=["']\/?app\.js)(["'])/i,(_,prefix,quote)=>prefix+'?registry='+encodeURIComponent(data.revision)+quote);
      for(const k of ['content-length','content-encoding','etag','last-modified','accept-ranges','content-md5','digest']) h.delete(k);
      h.set('cache-control','no-store');
      return new Response(req.method==='HEAD'?null:revised,{headers:h});
    }
    const js = await upstream.text();
    let result;
    try { result = refresh(js); } catch {}
    for (const k of ['content-length','content-encoding','etag','last-modified','accept-ranges','content-md5','digest']) h.delete(k);
    h.set('cache-control','no-store');
    h.set('x-snda-registry',result?data.revision:'upstream');
    if(result) h.set('content-type','application/javascript; charset=utf-8');
    return new Response(req.method==='HEAD'?null:(result||js),{headers:h});
  }
};
