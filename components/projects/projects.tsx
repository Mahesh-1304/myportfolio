"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "DocMind — RAG Document Chatbot",
    description:
      "Production-ready Retrieval-Augmented Generation system that allows users to upload PDF and DOCX documents, generate embeddings with FAISS, and chat with their files using Groq-powered AI responses.",
    image:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=1200&auto=format&fit=crop",
    tech: [
      "FastAPI",
      "Python",
      "FAISS",
      "Sentence Transformers",
      "Groq",
      "Render",
    ],
    live: "https://docmind-bitu.onrender.com",
    github: "https://github.com/Mahesh-1304/rag-chatbot-deploy",
  },
  {
    title: "Deepfake Detection System",
    description:
      "Deep learning system trained to classify AI-generated and authentic media using CNN-based feature extraction and OpenCV preprocessing.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV"],
    live: "#",
    github: "https://github.com/Mahesh-1304/deepfake-detection",
  },
  {
    title: "Facial Emotion Recognition",
    description:
      "Real-time facial emotion detection system using TensorFlow and OpenCV with support for multiple emotional states.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "TensorFlow", "OpenCV", "CNN"],
    live: "#",
    github:
      "https://github.com/Mahesh-1304/facial-expression-detection",
  },
  {
    title: "Supply Chain Analytics",
    description:
      "Exploratory data analysis project uncovering logistics bottlenecks, supplier performance trends, and inventory optimization opportunities.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    tech: ["Python", "Pandas", "EDA", "Matplotlib"],
    live: "#",
    github:
      "https://github.com/Mahesh-1304/supply-chain-analysis",
  },
  {
    title: "Trader Sentiment Analysis",
    description:
      "NLP-powered sentiment engine analyzing trader discussions and financial text to identify bullish and bearish market sentiment.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1200&auto=format&fit=crop",
    tech: [
      "Python",
      "NLP",
      "Machine Learning",
      "Sentiment Analysis",
    ],
    live: "#",
    github:
      "https://github.com/Mahesh-1304/trader-sentiment-analysis",
  },
  {
    title: "Power BI Job Market Dashboard",
    description:
      "Interactive Power BI dashboard visualizing salary trends, skill demand, and data job market insights using DAX-driven analytics.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    tech: [
      "Power BI",
      "DAX",
      "Data Visualization",
      "Analytics",
    ],
    live: "#",
    github:
      "https://github.com/Mahesh-1304/powerbi-data-jobs-dashboard",
  },
];