---
date: 2026-09-01
title: "Optimization behavior in Physics-Informed Neural Networks: Diagnostic analysis of PDE formulations"
category: Paper
type: Paper
language: English
tldr:
  - PINN에서 연립 편미분방정식을 다루기 쉽게 하려고 보조 변수를 도입하거나 변분(에너지) 형태로 바꾸는 선택이 학습 최적화에 어떤 영향을 주는지 진단적으로 분석
  - 유체역학, 불균질 다공성 매질, 고체역학 문제를 대상으로 기본(primitive)·혼합(mixed)·에너지 기반 정식화를 비교
  - 최적화 거동이 지배방정식의 수학적 구조와 밀접하게 연결되며, 손실 가중치 조정만으로는 정식화가 가진 구조적 악조건을 해소하지 못할 수 있음을 보임
tags:
  - PINN
  - Physics-Informed_Neural_Networks
  - SciML
  - Optimization
  - PDE_Formulation
  - Mixed_Formulation
  - Energy-Based_Formulation
  - Loss_Balancing
  - Ill-Conditioning
  - Fluid_Dynamics
  - Porous_Media
  - Solid_Mechanics
source: https://www.sciencedirect.com/science/article/pii/S0045782526003439
authors:
  - Jaejun Lee
  - Yohan Lee
  - Hogeon Seo
---
Computer Methods in Applied Mechanics and Engineering, Vol. 459, 119070 (2026)

## 요약

PINN으로 연립 편미분방정식을 풀 때는 보조 변수를 두는 혼합 정식화나 에너지 기반 정식화가 흔히 대안으로 쓰인다. 이 논문은 어떤 정식화를 고르느냐가 학습 과정의 최적화 거동을 어떻게 바꾸는지를 유체, 다공성 매질, 고체 문제에 걸쳐 비교 진단한다.

## 핵심 결과

- 최적화 거동은 지배방정식의 수학적 구조와 밀접하게 연결됨
- 손실 항의 가중치 조정만으로는 정식화의 구조적 악조건이 해소되지 않을 수 있음
