---
date: 2025-06-01
title: Natural Language-Driven Ultrasonic Simulation with Multi-Agent Validation via Small Language Models
category: Paper
type: Paper
tldr:
  - GUI와 스크립트에 의존하던 초음파 시뮬레이션(SimNDT)의 기능을 모듈로 나누고, 오프라인에서 동작하는 소형언어모델(Qwen3-8B)이 자연어 명령 한 줄로 설정·실행·결과 수집까지 수행하는 텍스트 기반 오케스트레이션 구조를 제안
  - 출력이 규격에서 벗어나면 추가 에이전트가 다시 생성하도록 하는 Ground AI 자기검토·다중 에이전트 검증 계층을 적용
  - 1,000회 반복 실험에서 단일 에이전트의 평균 성공률은 92%였으며, 자기검증과 다중 에이전트 재생성으로 시나리오 생성 오류가 줄어듦을 보고
tags:
  - Small_Language_Model
  - Multi-Agent
  - Ground_AI
  - Self-Review
  - Ultrasonic_Simulation
  - SimNDT
  - Natural_Language_Commands
  - Text-Based_Control
  - NDT
source: http://dx.doi.org/10.7779/JKSNT.2025.45.3.215
country: Republic of Korea
institute: Korea Atomic Energy Research Institute; University of Science & Technology
authors:
  - Soyeon Kim
  - Yonggyun Yu
  - Hogeon Seo
correspondingAuthor: Hogeon Seo
---
Journal of the Korean Society for Nondestructive Testing, Vol. 45, No. 3, pp. 215-221 (2025)

국문 제목: Ground AI 기반 다중 에이전트 검증을 통한 소형언어모델을 활용한 자연어 기반 초음파 시뮬레이션

## 요약

초음파 시뮬레이션 도구는 복잡한 GUI와 스크립트에 의존해 자동화와 확장이 어렵다. 이 논문은 SimNDT의 기능을 모듈 단위로 감싸고, 외부 서버 없이 오프라인에서 동작하는 소형언어모델이 자연어 명령을 해석해 파라미터 설정부터 실행, 결과 수집까지 이어서 수행하도록 했다.

소형 모델이 만들어 내는 불규칙한 출력은 Ground AI 방식의 자기검토 단계에서 걸러지고, 필요하면 다른 에이전트가 다시 생성한다.

## 핵심 결과

- 1,000회 반복 실험에서 단일 에이전트 평균 성공률 92%
- 자기검증과 다중 에이전트 재생성으로 시나리오 오류 감소
