# MedVision AI

### An Explainable Deep Learning Framework for Multi-Modality Medical Image Analysis and Abnormality Detection

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?logo=pytorch&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)

## Project Overview

MedVision AI is an academic capstone project that aims to develop an explainable deep learning framework for medical image analysis and abnormality detection.

The proposed system focuses on chest X-ray classification, brain MRI tumour segmentation, and explainable AI techniques to help researchers understand model predictions.

The project is currently in its initial development stage.

## Problem Statement

Medical images contain complex visual patterns that can be challenging to interpret. Although deep learning models can learn these patterns, their predictions are often difficult to explain.

MedVision AI aims to explore medical image classification and segmentation while incorporating visual explanations to improve model interpretability.

## Need Analysis

### Who are the beneficiaries?

- Radiologists and medical imaging professionals
- Medical researchers
- Medical and AI/ML students
- Patients as potential indirect future beneficiaries

### What is the need?

An accessible and explainable AI-based research framework that analyses medical images, identifies potential abnormalities, and provides visual explanations of model predictions.

### Why is it necessary?

- To explore AI-assisted medical image analysis.
- To improve the interpretability of deep learning predictions.
- To investigate abnormality classification and segmentation.
- To provide an accessible educational and research platform.

## Project Objectives

- Develop a chest X-ray classification model.
- Classify chest X-rays into Normal and Pneumonia.
- Explore brain MRI tumour detection and segmentation.
- Implement Grad-CAM for explainable AI.
- Develop a web-based image analysis interface.
- Evaluate model performance using appropriate metrics.

## Proposed Features

| Feature | Description |
|---|---|
| X-ray Classification | Normal and Pneumonia classification |
| MRI Analysis | Planned brain tumour analysis |
| Image Segmentation | Planned tumour region segmentation using U-Net |
| Explainable AI | Grad-CAM heatmap visualization |
| Web Interface | Image upload and result visualization |
| Analysis History | Planned storage of analysis records |

## Dataset

### Chest X-Ray Images (Pneumonia)

- Source: Kaggle
- Author: Paul Mooney
- Total Images: 5,863
- Classes: Normal and Pneumonia
- Status: Downloaded; inspection and preprocessing pending

[View Dataset on Kaggle](https://www.kaggle.com/datasets/paultimothymooney/chest-xray-pneumonia)

A separate MRI dataset will be selected for the planned brain tumour segmentation module.

## Proposed Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| Deep Learning | PyTorch |
| Classification | CNN / Transfer Learning |
| Segmentation | U-Net |
| Explainable AI | Grad-CAM |
| Image Processing | OpenCV, NumPy |
| Backend | FastAPI |
| Frontend | Angular |
| Database | MySQL |
| Development Environment | Google Colab, VS Code |
| Version Control | Git and GitHub |

## Proposed System Architecture

```mermaid
flowchart TD
    A[User] --> B[Angular Frontend]
    B --> C[FastAPI Backend]
    C --> D[Image Preprocessing]
    D --> E{Image Modality}
    E --> F[Chest X-ray Classification]
    E --> G[Planned MRI Segmentation]
    F --> H[Grad-CAM Visualization]
    G --> I[Segmentation Mask]
    H --> J[Results Dashboard]
    I --> J
    C <--> K[(MySQL Database)]
```

## Team Members

| Name | Registration Number | Role |
|---|---|---|
| Noel Bobby | 2562158 | AI/ML Lead |
| Aswin Shaji | 2562128 | Backend Lead |
| Antal Jose | 2562127 | Frontend Lead |

## Development Roadmap

| Phase | Task | Status |
|---|---|---|
| 1 | Problem Identification | Completed |
| 2 | Need Analysis | Completed |
| 3 | GitHub Repository Setup | Completed |
| 4 | Initial Dataset Download | Completed |
| 5 | Dataset Inspection | Pending |
| 6 | Data Preprocessing | Pending |
| 7 | Model Development and Training | Pending |
| 8 | Model Evaluation | Pending |
| 9 | Explainable AI Implementation | Pending |
| 10 | Backend Development | Pending |
| 11 | Frontend Development | Pending |
| 12 | Integration and Testing | Pending |

## Weekly Progress

### Week 1 — Project Initiation

- [x] Project topic identification
- [x] Problem statement formulation
- [x] Need analysis
- [x] Team role allocation
- [x] GitHub repository creation
- [x] Initial dataset selection and download
- [ ] Dataset inspection
- [ ] Data preprocessing

## Expected Outcomes

- A chest X-ray classification research prototype.
- Visual explanations using Grad-CAM.
- Exploration of MRI tumour segmentation.
- An integrated web-based demonstration platform.
- Experimental evaluation of model performance.

## Academic Information

**University:** CHRIST (Deemed to be University), Kengeri Campus

**Department:** ADSE

**Programme:** B.Tech CSE – Artificial Intelligence and Machine Learning

**Project:** Academic Capstone Project

## Disclaimer

MedVision AI is intended solely for academic research and educational purposes. It is not a clinically validated medical diagnostic system and must not be used as a substitute for professional medical advice or diagnosis.
