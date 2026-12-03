---
date: 2025-06-01
title: Uncertainty Analysis of Multi-Channel Signal Restoration Using Autoencoders through Multi-Model Evaluation
category: Paper
type: Paper
tldr:
  - 다채널 신호 복원 모델을 단일 모델의 평균 점수로만 평가하면 모델 자체의 불확실성을 놓친다는 문제를 제기
  - 독립적으로 학습한 오토인코더 30개로 ETTh1 데이터셋의 6개 채널 완전 소실 상황을 모사하고, RMSE·ICC·표준편차로 복원 결과를 평가
  - 채널에 따라 복원 성능이 뚜렷하게 갈리고, 신호가 급변하는 구간에서 모델 간 예측 편차가 커지며, 같은 구조의 모델도 초기값에 따라 결과가 달라짐을 확인
tags:
  - Autoencoder
  - Multi-Channel
  - Signal_Restoration
  - Model_Uncertainty
  - Uncertainty_Evaluation
  - Multi-Model_Evaluation
  - ETTh1
  - RMSE
  - ICC
source: http://dx.doi.org/10.7779/JKSNT.2025.45.3.222
country: Republic of Korea
institute: Korea Atomic Energy Research Institute; University of Science & Technology
authors:
  - Jaejun Lee
  - Yohan Lee
  - Hogeon Seo
---
Journal of the Korean Society for Nondestructive Testing, Vol. 45, No. 3, pp. 222-230 (2025)

국문 제목: 다중 모델 평가를 통한 오토인코더의 다채널 신호 복원에 대한 불확실성 분석

## 요약

딥러닝 기반 다채널 신호 복원은 보통 모델 하나의 평균 성능으로 평가하지만, 그 숫자만으로는 복원 결과를 얼마나 믿을 수 있는지 알 수 없다. 이 논문은 같은 구조의 오토인코더 30개를 독립적으로 학습시켜 같은 소실 조건에서 비교함으로써, 복원 성능과 함께 모델 간 편차를 불확실성의 지표로 살펴본다.

## 핵심 결과

- 채널별로 복원 성능이 뚜렷하게 구분됨
- 신호가 급격히 변하는 구간에서 모델 간 예측 편차가 증가
- 구조가 같아도 무작위 초기화에 따라 결과가 달라짐
