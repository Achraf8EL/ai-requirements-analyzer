"use client";

import { useState } from "react";
import { Analysis } from "@/types/analysis";

const examples = [
  {
    label: "RH",
    value:
      "I want an application to manage employee leave requests. Employees can submit requests, managers can approve or reject them, HR can export reports, and the system sends email notifications.",
  },
  {
    label: "CRM",
    value:
      "I want a CRM for a small consulting company. Sales people can track leads, add notes, manage opportunities, schedule follow-ups, and generate monthly sales reports.",
  },
  {
    label: "Stock",
    value:
      "I want an inventory management application for a small warehouse. Users can manage products, suppliers, stock movements, purchase orders, and receive alerts when stock is low.",
  },
];

export default function Home() {
  const [clientName, setClientName] = useState("");
  const [projectName, setProjectName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!prompt.trim()) return;

    setLoading(true);
    setAnalysis(null);
    setError("");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientName,
          projectName,
          prompt,
        }),
      });

      const contentType = res.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        throw new Error("The API did not return JSON.");
      }

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "An error occurred.");
        return;
      }

      setAnalysis(data);
    } catch (err) {
      console.error(err);
      setError(
        "Unable to analyze the requirement. Check the terminal for the backend error."
      );
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setClientName("");
    setProjectName("");
    setPrompt("");
    setAnalysis(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-8 py-16">
        <div className="mb-6 flex justify-end">
          <a
            href="/analyses"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-700"
          >
            View saved analyses
          </a>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            Full Stack AI POC
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900">
            AI Requirements Analyzer
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Turn a business idea into a first technical specification using AI:
            features, database entities, API endpoints, risks and client
            questions.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <input
              className="rounded-xl border border-slate-300 bg-white p-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              placeholder="Client name, e.g. Leveria Demo"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />

            <input
              className="rounded-xl border border-slate-300 bg-white p-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              placeholder="Project name, e.g. Leave Management App"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>

          <div className="mt-6">
            <label className="text-sm font-semibold text-slate-700">
              Project description
            </label>

            <textarea
              className="mt-3 h-56 w-full rounded-2xl border border-slate-300 bg-white p-6 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              placeholder="Example: I want an application to manage employee leave with manager approval and email notifications..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            {examples.map((example) => (
              <button
                key={example.label}
                type="button"
                onClick={() => setPrompt(example.value)}
                className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
              >
                {example.label} example
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={loading || !prompt.trim()}
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? "Analyzing..." : "Analyze & Save"}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
            >
              New analysis
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}
        </section>

        {analysis && (
          <section className="mt-10">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-slate-900">
                Generated technical analysis
              </h2>
              <p className="mt-2 text-slate-600">
                A first structured version to discuss with the client before
                development.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card title="Features" items={analysis.features} />
              <Card title="Database entities" items={analysis.entities} />
              <Card title="REST API" items={analysis.api} />
              <Card title="Client questions" items={analysis.questions} />
              <Card title="Risks" items={analysis.risks} />

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900">
                  Estimation
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Complexity
                    </p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">
                      {analysis.complexity}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Estimated duration
                    </p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">
                      {analysis.duration}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Card({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>

      <ul className="mt-5 space-y-3">
        {items?.map((item, index) => (
          <li key={index} className="flex gap-3 text-slate-700">
            <span className="mt-2 h-2 w-2 rounded-full bg-blue-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}