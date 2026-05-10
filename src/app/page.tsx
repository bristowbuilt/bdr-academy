"use client";

import { curriculum, getTotalLessons } from "@/data/curriculum";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Progress {
  completedLessons: string[];
}

function getProgress(): Progress {
  if (typeof window === "undefined") return { completedLessons: [] };
  try {
    const raw = localStorage.getItem("bdr-progress");
    return raw ? JSON.parse(raw) : { completedLessons: [] };
  } catch {
    return { completedLessons: [] };
  }
}

export default function DashboardPage() {
  const router = useRouter();
  const [progress, setProgress] = useState<Progress>({ completedLessons: [] });

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const totalLessons = getTotalLessons();
  const completedCount = progress.completedLessons.length;
  const overallPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  // Find next lesson
  let nextLessonPath: string | null = null;
  outer: for (const module of curriculum) {
    for (const lesson of module.lessons) {
      if (!progress.completedLessons.includes(lesson.id)) {
        nextLessonPath = `/module/${module.id}/lesson/${lesson.id}`;
        break outer;
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
              B
            </div>
            <div>
              <div className="font-bold text-white text-sm leading-tight">BDR Academy</div>
              <div className="text-xs text-gray-400">Powered by Axiamatic</div>
            </div>
          </div>
          <div className="text-sm text-gray-400">
            {completedCount}/{totalLessons} lessons
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Hero */}
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-6 md:p-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-2">Welcome, George</div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Your BDR Mastery Journey</h1>
          <p className="text-blue-100 text-sm md:text-base mb-6 max-w-xl">
            Everything you need to become a world-class Business Development Representative at Axiamatic. Go from personal trainer to top-performing BDR.
          </p>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-blue-200 mb-1">
              <span>Overall Progress</span>
              <span>{overallPct}% complete</span>
            </div>
            <div className="h-2 bg-blue-900/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            {nextLessonPath ? (
              <button
                onClick={() => router.push(nextLessonPath!)}
                className="bg-white text-blue-700 font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-blue-50 transition"
              >
                {completedCount === 0 ? "Start Learning →" : "Continue Learning →"}
              </button>
            ) : (
              <div className="bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl text-sm">
                🎉 All lessons complete!
              </div>
            )}
            <div className="bg-blue-900/40 text-blue-100 px-5 py-2.5 rounded-xl text-sm">
              {completedCount} / {totalLessons} complete
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Modules", value: curriculum.length, icon: "📚" },
            { label: "Lessons", value: totalLessons, icon: "📖" },
            { label: "Completed", value: completedCount, icon: "✅" },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-xl font-bold">{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Modules */}
        <div>
          <h2 className="text-lg font-bold mb-4 text-gray-100">Course Modules</h2>
          <div className="space-y-3">
            {curriculum.map((module, moduleIdx) => {
              const moduleLessonIds = module.lessons.map((l) => l.id);
              const completedInModule = moduleLessonIds.filter((id) =>
                progress.completedLessons.includes(id)
              ).length;
              const modulePct = Math.round((completedInModule / module.lessons.length) * 100);
              const isStarted = completedInModule > 0;
              const isComplete = completedInModule === module.lessons.length;

              return (
                <div
                  key={module.id}
                  className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-700 transition cursor-pointer"
                  onClick={() => router.push(`/module/${module.id}`)}
                >
                  <div className="flex items-center gap-4 p-4 md:p-5">
                    {/* Icon / number */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center text-xl shrink-0`}>
                      {module.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs text-gray-500 font-medium">Module {moduleIdx + 1}</span>
                        {isComplete && <span className="text-xs bg-green-900/50 text-green-400 px-2 py-0.5 rounded-full">Complete</span>}
                        {isStarted && !isComplete && <span className="text-xs bg-blue-900/50 text-blue-400 px-2 py-0.5 rounded-full">In progress</span>}
                      </div>
                      <div className="font-semibold text-white text-sm md:text-base leading-tight mb-1">{module.title}</div>
                      <div className="text-xs text-gray-400 leading-snug hidden md:block">{module.description}</div>

                      {/* Progress bar */}
                      <div className="mt-2 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${module.color} transition-all duration-500`}
                          style={{ width: `${modulePct}%` }}
                        />
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-bold text-white">{completedInModule}/{module.lessons.length}</div>
                      <div className="text-xs text-gray-500">lessons</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* About Axiamatic callout */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-2xl">🏢</div>
            <div>
              <div className="font-semibold text-white text-sm">About Axiamatic</div>
              <div className="text-xs text-gray-400">Know your company</div>
            </div>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Axiamatic is an AI platform that helps large enterprises de-risk complex digital transformation programs — ERP migrations (SAP, Oracle), CRM consolidations, and supply chain overhauls. Their AI ingests signals from 250+ enterprise systems to detect risks months earlier, cutting program timelines and costs by up to 50%.
          </p>
          <a
            href="https://axiamatic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-3 text-xs text-blue-400 hover:text-blue-300 transition"
          >
            Visit axiamatic.com →
          </a>
        </div>
      </main>
    </div>
  );
}
