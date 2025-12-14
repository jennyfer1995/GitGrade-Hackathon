# GitGrade – AI GitHub Repository Evaluator

## Problem Statement
An AI system that evaluates a student’s GitHub repository and generates
a score, summary, and personalized improvement roadmap.

## Solution Overview
This project uses Google AI Studio (Gemini) combined with GitHub repository
metrics to simulate how a recruiter or mentor evaluates a developer’s work.

## Tech Stack
- Google AI Studio (Gemini 1.5 Flash)
- Python
- GitHub REST API
- Streamlit

## System Architecture
User → UI → GitHub Analyzer → Gemini (AI Studio) → Evaluation Report

## Features
- GitHub repository analysis
- AI-generated score & level
- Mentor-style summary
- Personalized improvement roadmap
- Simple user-friendly UI

## How It Works
1. User enters GitHub repository URL
2. System extracts repository metrics
3. Metrics are injected into a structured Gemini prompt
4. Gemini generates evaluation results
5. Output is displayed in the UI

## Demo Video
[https://drive.google.com/file/d/14HCJxAvDTBttVTo2jMQyjQJuI7zgrDaQ/view?usp=sharing]

## How to Run Locally
pip install -r requirements.txt  
streamlit run app.py
