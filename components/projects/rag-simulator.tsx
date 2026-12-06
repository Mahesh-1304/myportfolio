"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Database, FileText, Play } from "lucide-react";

interface PresetQuery {
  id: string;
  question: string;
  chunkSource: string;
  similarity: string;
  retrievedSnippet: string;
  answer: string;
}

const PRESET_QUERIES: PresetQuery[] = [
  {
    id: "indexing",
    question: "How are uploaded PDF and DOCX files indexed?",
    chunkSource: "pipeline/ingest.py • Chunk #4",
    similarity: "0.94 cosine match",
    retrievedSnippet:
      "Documents are parsed into clean text segments, split into overlapping windows to preserve boundary context, and encoded via Sentence Transformers before insertion into FAISS.",
    answer:
      "DocMind extracts raw text from PDF and DOCX uploads, splits content into overlapping semantic chunks so context isn't lost across page breaks, and encodes each chunk using Sentence Transformers into a local FAISS index.",
  },
  {
    id: "inference",
    question: "Why pair FAISS retrieval with Groq inference?",
    chunkSource: "api/rag_service.py • Chunk #2",
    similarity: "0.91 cosine match",
    retrievedSnippet:
      "FAISS narrows multi-page documents to top-k relevant passages in milliseconds, keeping the Groq prompt compact and strictly grounded in retrieved context.",
    answer:
      "Pairing local FAISS similarity search with Groq LPU inference keeps end-to-end latency minimal: FAISS selects only the highest-scoring passages, and Groq synthesizes grounded responses without stuffing the entire document into context.",
  },
  {
    id: "deployment",
    question: "How is the backend structured for production?",
    chunkSource: "main.py • FastAPI Router",
    similarity: "0.89 cosine match",
    retrievedSnippet:
      "FastAPI exposes typed upload and query endpoints with CORS handling and stateless request validation deployed on Render.",
    answer:
      "The service runs on FastAPI with dedicated endpoints for document ingestion and conversational querying, deployed on Render with environment-isolated API credentials.",
  },
];

export default function RagSimulator() {
  const [selectedId, setSelectedId] = useState<string>(PRESET_QUERIES[0].id);
  const [stage, setStage] = useState<"idle" | "retrieving" | "complete">("complete");

  const active =
    PRESET_QUERIES.find((item) => item.id === selectedId) ?? PRESET_QUERIES[0];

  const handleRunQuery = (id: string) => {
    setSelectedId(id);
    setStage("retrieving");
    setTimeout(() => {
      setStage("complete");
    }, 320);
  };

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Interactive RAG Pipeline Preview
            </p>
            <p className="text-xs text-muted">
              Select a query to trace retrieval and grounded synthesis
            </p>
          </div>
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            FAISS + Groq
          </span>
        </div>

        {/* Query selector pills */}
        <div className="mt-4 flex flex-col gap-2">
          {PRESET_QUERIES.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleRunQuery(item.id)}
                className={`focus-ring flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors sm:text-sm ${
                  isSelected
                    ? "border-accent/50 bg-accent-soft font-medium text-foreground"
                    : "border-border bg-background/60 text-muted hover:border-foreground/25 hover:text-foreground"
                }`}
              >
                <span>{item.question}</span>
                <Play
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isSelected ? "text-accent" : "text-muted"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Pipeline trace */}
        <div className="mt-5 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-border bg-surface-subtle/60 p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>1. Chunk</span>
              </div>
              <p className="font-mono-tech mt-1 truncate text-[11px] text-foreground">
                Sentence Split
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-subtle/60 p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <Database className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>2. Retrieve</span>
              </div>
              <p className="font-mono-tech mt-1 truncate text-[11px] text-foreground">
                {active.similarity}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface-subtle/60 p-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>3. Synthesize</span>
              </div>
              <p className="font-mono-tech mt-1 truncate text-[11px] text-foreground">
                {stage === "retrieving" ? "Streaming..." : "Grounded"}
              </p>
            </div>
          </div>

          <motion.div
            key={`${active.id}-${stage}`}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl border border-border bg-background p-4"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
              <span className="font-mono-tech">{active.chunkSource}</span>
              <span>Retrieved context</span>
            </div>
            <p className="mt-2 border-l-2 border-accent pl-3 text-xs leading-relaxed text-muted">
              {active.retrievedSnippet}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-foreground">
              {active.answer}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
