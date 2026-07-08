export const dynamic = "force-dynamic";

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function AnalysisDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const analysis = await prisma.analysis.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!analysis) {
    notFound();
  }

  const features = JSON.parse(analysis.features);
  const entities = JSON.parse(analysis.entities);
  const api = JSON.parse(analysis.api);
  const questions = JSON.parse(analysis.questions);
  const risks = JSON.parse(analysis.risks);

  return (
    <main className="min-h-screen bg-slate-50 px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/analyses"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
        >
          ← Back to saved analyses
        </Link>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                {analysis.clientName}
              </span>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900">
                {analysis.projectName}
              </h1>

              <p className="mt-3 text-sm text-slate-500">
                Created on {analysis.createdAt.toLocaleDateString("fr-FR")}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                {analysis.complexity.split("(")[0].trim()}
              </span>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                {analysis.duration.split("(")[0].trim()}
              </span>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Original client need
            </h2>

            <p className="mt-3 whitespace-pre-line leading-7 text-slate-700">
              {analysis.prompt}
            </p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <Card title="Features" items={features} />
          <Card title="Database entities" items={entities} />
          <Card title="REST API" items={api} />
          <Card title="Client questions" items={questions} />
          <Card title="Risks" items={risks} />

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">
               Estimation
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Complexity
                </p>
                <p className="mt-1 text-slate-700">
                  {analysis.complexity}
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Duration
                </p>
                <p className="mt-1 text-slate-700">
                  {analysis.duration}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Card({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-900">{title}</h3>

      <ul className="mt-5 space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 text-slate-700">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}