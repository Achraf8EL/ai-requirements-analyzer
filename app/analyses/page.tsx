export const dynamic = "force-dynamic";

import Link from "next/link";
import { prisma } from "@/lib/prisma";
export default async function AnalysesPage() {
  const analyses = await prisma.analysis.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-slate-50 px-8 py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700"
        >
          ← Back to analyzer
        </Link>

        <h1 className="mt-8 text-4xl font-extrabold text-slate-900">
          Saved analyses
        </h1>

        <p className="mt-3 text-slate-600">
          All generated client project analyses.
        </p>

        <div className="mt-10 space-y-4">
          {analyses.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
              No analysis saved yet.
            </div>
          )}

          {analyses.map((analysis) => (
            <div
              key={analysis.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <Link
                href={`/analyses/${analysis.id}`}
                className="text-xl font-bold text-slate-900 hover:text-blue-700"
              >
                {analysis.clientName}
              </Link>

              <p className="mt-1 text-slate-600">{analysis.projectName}</p>

              <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                {analysis.prompt}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                  {analysis.complexity.split("(")[0].trim()}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  {analysis.duration.split("(")[0].trim()}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                  {analysis.createdAt.toLocaleDateString("fr-FR")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}