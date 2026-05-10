"use client";

import { curriculum } from "@/data/curriculum";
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

export default function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
  const router = useRouter();
  const [moduleId, setModuleId] = useState<string>("");
  const [progress, setProgress] = useState<Progress>({ completedLessons: [] });

  useEffect(() => {
    params.then((p) => setModuleId(p.moduleId));
    setProgress(getProgress());
  }, [params]);

  const module = curriculum.find((m) => m.id === moduleId);

  if (!moduleId) return null;
  if (!module) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🔍</div>
          <h1 className="text-xl font-bold mb-2">Module not found</h1>
          <button onClick={() => router.push("/")} className="text-blue-400 hover:text-blue-300">← Back to Dashboard</button>
        </div>
      </div>
    );
  }

  const moduleIdx = curriculum.findIndex((m) => m.id === moduleId);
  const completedInModule = module.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => router.push("/")}
            className="text-gray-400 hover:text-white transition text-sm flex items-center gap-1"
          >
            ← Back
          </button>
          <div className="text-gray-700">|</div>
          <div className="text-sm font-medium text-gray-200 truncate">{module.title}</div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Module Header */}
        <div className={`rounded-2xl bg-gradient-to-br ${module.color} p-6`}>
          <div className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-2">Module {moduleIdx + 1}</div>
          <div className="text-4xl mb-3">{module.icon}</div>
          <h1 className="text-2xl font-bold mb-2">{module.title}</h1>
          <p className="text-white/80 text-sm leading-relaxed mb-4">{module.description}</p>
          <div className="text-sm text-white/70">{completedInModule}/{module.lessons.length} lessons complete</div>
        </div>

        {/* Lessons */}
        <div className="space-y-3">
          {module.lessons.map((lesson, lessonIdx) => {
            const isComplete = progress.completedLessons.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className={`bg-gray-900 border ${isComplete ? "border-green-800" : "border-gray-800"} rounded-2xl p-4 md:p-5 hover:border-gray-700 transition cursor-pointer`}
                onClick={() => router.push(`/module/${module.id}/lesson/${lesson.id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${isComplete ? "bg-green-900/50 text-green-400" : "bg-gray-800 text-gray-400"}`}>
                    {isComplete ? "✓" : lessonIdx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-white text-sm md:text-base leading-tight">{lesson.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{lesson.duration} read</div>
                  </div>
                  <div className="text-gray-600 shrink-0">→</div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
