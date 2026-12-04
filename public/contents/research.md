---
# 첫 페이지와 Research 페이지에 쓰이는 내용입니다.
# ko 는 한국어 화면, en 은 영어 화면에 표시됩니다. 한쪽만 적으면 두 화면에 같은 문구가 나옵니다.
# 연구분야 목록은 professor.md 의 researchAreas 를 그대로 가져다 씁니다.

intro:
  ko: "원자력을 비롯한 과학·공학 현장에서 연구자와 함께 일하는 Agentic AI를 연구합니다. 도메인 특화 언어모델에서 출발해, 도구를 다루는 AI Agent와 여러 Agent가 협업하는 Agentic AI 시스템, 현장에서 움직이는 Physical AI로 이어지는 기술을 만들고 검증합니다."
  en: "We study agentic AI that works alongside researchers in nuclear science and engineering. Starting from domain-specialized language models, we build and validate tool-using AI agents, multi-agent systems in which agents collaborate, and physical AI that operates in the field."

# 주요 성과. status 는 진행 중인 항목에만 적습니다(카드 오른쪽 위 배지).
# summary 는 첫 페이지 카드, body 는 Research 페이지 카드에 나옵니다.
highlights:
  -
    id: atomicgpt
    title:
      ko: "AtomicGPT"
      en: "AtomicGPT"
    subtitle:
      ko: "원자력 특화 거대언어모델"
      en: "Nuclear-specialized large language model"
    summary:
      ko: "자체 벤치마크에서 범용 모델 대비 정확도 5~24% 우위"
      en: "5–24% higher accuracy than general-purpose models on our in-house benchmark"
    body:
      ko: "원자력 분야에 특화해 구축한 거대언어모델입니다. 자체 벤치마크에서 범용 모델보다 5~24% 높은 정확도를 보였습니다."
      en: "A large language model built specifically for the nuclear domain. On our in-house benchmark, it was 5–24% more accurate than general-purpose models."
  -
    id: padongyi
    title:
      ko: "파동이"
      en: "Padongyi"
    subtitle:
      ko: "On-premises AI Agent"
      en: "On-premises AI agent"
    summary:
      ko: "NEA 워크숍과 IAEA 장관회의에서 발표·패널토론을 실시간 요약 정리"
      en: "Real-time summaries of talks and panel discussions at an NEA workshop and an IAEA ministerial conference"
    body:
      ko: "외부 서비스에 의존하지 않고 기관 내부 설비에서 동작하는 AI Agent입니다. NEA 워크숍과 IAEA 장관회의 현장에서 발표와 패널토론 내용을 실시간으로 요약·정리했습니다."
      en: "An AI agent that runs on in-house infrastructure instead of external services. It produced real-time summaries of presentations and panel discussions at an NEA workshop and an IAEA ministerial conference."
  -
    id: multi-agent
    title:
      ko: "운전지원 Multi-AI-Agent System"
      en: "Multi-AI-Agent System for Operation Support"
    subtitle:
      ko: "iPWR 시뮬레이터 기반"
      en: "Built on an iPWR simulator"
    status:
      ko: "SMR 시뮬레이터 적용 검증 중"
      en: "Validation on an SMR simulator in progress"
    summary:
      ko: "iPWR 시뮬레이터 기반 운전지원 기술을 개발하고 SMR 시뮬레이터에 적용해 검증 중"
      en: "Operation-support technology developed on an iPWR simulator, now being validated on an SMR simulator"
    body:
      ko: "iPWR 시뮬레이터를 기반으로 운전을 지원하는 Multi-AI-Agent System 기술을 개발했으며, 현재 SMR 시뮬레이터에 적용해 검증하고 있습니다."
      en: "We developed a multi-AI-agent system that supports plant operation using an iPWR simulator, and are now validating it on an SMR simulator."
  -
    id: agent-portal
    title:
      ko: "On-premises AI Agent Portal"
      en: "On-premises AI Agent Portal"
    subtitle:
      ko: "AtomicGPT 기반 · 물리적 망분리 내부망용"
      en: "AtomicGPT-based · for a physically air-gapped internal network"
    status:
      ko: "구축 중"
      en: "In development"
    summary:
      ko: "물리적으로 망이 분리된 내부망에서 쓰는 AtomicGPT 기반 AI Agent 포털"
      en: "An AtomicGPT-based AI agent portal for a physically air-gapped internal network"
    body:
      ko: "물리적으로 망이 분리된 내부망에서 쓸 수 있도록, AtomicGPT 기반의 On-premises AI Agent Portal을 구축하고 있습니다."
      en: "We are building an AtomicGPT-based on-premises AI agent portal for use on a physically air-gapped internal network."

# 보유 기술 및 로드맵 그림. home: true 인 그림 하나가 첫 페이지에도 나옵니다.
# labels 는 그림 속 글자의 언어입니다(ko 로 적으면 영어 화면에서 안내 문구가 붙습니다).
figures:
  -
    file: /contents/files/Signature_EvolutionOfAgenticAIOS.webp
    width: 2000
    height: 1003
    home: true
    labels: en
    title:
      ko: "기술 발전 단계"
      en: "Technology Evolution"
    caption:
      ko: "LLM(AtomicGPT)에서 RAG(파동이 Bot)와 AI Agent(파동이 Agent)를 거쳐, 여러 Agent가 협업하는 Agentic AI OS로 이어지는 단계"
      en: "From an LLM (AtomicGPT) through RAG (Padongyi Bot) and an AI agent (Padongyi Agent) to an agentic AI OS in which multiple agents collaborate"
  -
    file: /contents/files/Signature_AgenticNDE.webp
    width: 2000
    height: 908
    labels: ko
    title:
      ko: "Agentic NDE"
      en: "Agentic NDE"
    caption:
      ko: "비파괴검사 전문가는 결함의 최종 판단과 Agent 지휘에 집중하고, AI Agent 팀이 도구를 조율해 자료 수집, 시뮬레이션, 모델 학습, 보고서 생성을 수행하는 구조"
      en: "NDT experts focus on the final defect judgment and on directing the agents, while a team of AI agents orchestrates tools for information gathering, simulation, model training, and report generation"
  -
    file: /contents/files/Signature_Roadmap.webp
    width: 2000
    height: 973
    labels: en
    title:
      ko: "로드맵"
      en: "Roadmap"
    caption:
      ko: "Agentic AI 시스템(Atomic AIOS)과 연결된 Physical AI Agent가 실험 장비, 디지털 트윈·고속 시뮬레이션, 원자로 진단·제어 시스템, 원자력 시설용 로봇과 상호작용하는 방향"
      en: "A physical AI agent connected to the agentic AI system (Atomic AIOS) interacts with experimental equipment, digital twins and high-speed simulation, reactor diagnostics and control systems, and robots for nuclear facilities"
---

이 파일의 위쪽(--- 사이)이 화면에 쓰이는 내용입니다. 이 아래는 메모용이며 화면에 나오지 않습니다.
