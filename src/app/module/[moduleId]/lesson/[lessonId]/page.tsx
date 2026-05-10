"use client";

import { curriculum, getLessonById, getModuleById } from "@/data/curriculum";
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

function saveProgress(progress: Progress) {
  if (typeof window === "undefined") return;
  localStorage.setItem("bdr-progress", JSON.stringify(progress));
}

function markComplete(lessonId: string): Progress {
  const progress = getProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  saveProgress(progress);
  return progress;
}

function renderContent(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("**") && line.endsWith("**")) {
      elements.push(
        <h3 key={key++} className="text-white font-bold text-base mt-6 mb-2">
          {line.slice(2, -2)}
        </h3>
      );
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      i--;
      elements.push(
        <ul key={key++} className="list-disc list-inside space-y-1 text-gray-300 text-sm my-2 pl-2">
          {items.map((item, idx) => {
            const parts = item.split(/\*\*(.*?)\*\*/g);
            return (
              <li key={idx}>
                {parts.map((part, pi) =>
                  pi % 2 === 1 ? <strong key={pi} className="text-white">{part}</strong> : part
                )}
              </li>
            );
          })}
        </ul>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      elements.push(
        <p key={key++} className="text-gray-300 text-sm leading-relaxed">
          {parts.map((part, pi) =>
            pi % 2 === 1 ? <strong key={pi} className="text-white">{part}</strong> : part
          )}
        </p>
      );
    }
  }

  return elements;
}

export default function LessonPage({
  params,
}: {
  params: Promise<{ moduleId: string; lessonId: string }>;
}) {
  const router = useRouter();
  const [moduleId, setModuleId] = useState("");
  const [lessonId, setLessonId] = useState("");
  const [progress, setProgress] = useState<Progress>({ completedLessons: [] });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    params.then((p) => {
      setModuleId(p.moduleId);
      setLessonId(p.lessonId);
    });
    const p = getProgress();
    setProgress(p);
  }, [params]);

  useEffect(() => {
    if (lessonId) {
      setIsComplete(progress.completedLessons.includes(lessonId));
    }
  }, [lessonId, progress]);

  if (!moduleId || !lessonId) return null;

  const module = getModuleById(moduleId);
  const lesson = getLessonById(moduleId, lessonId);

  if (!module || !lesson) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🔍</div>
          <h1 className="text-xl font-bold mb-2">Lesson not found</h1>
          <button onClick={() => router.push("/")} className="text-blue-400 hover:text-blue-300">← Dashboard</button>
        </div>
      </div>
    );
  }

  const lessonIdx = module.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = lessonIdx > 0 ? module.lessons[lessonIdx - 1] : null;
  const nextLesson = lessonIdx < module.lessons.length - 1 ? module.lessons[lessonIdx + 1] : null;

  // Cross-module next
  const moduleIdx = curriculum.findIndex((m) => m.id === moduleId);
  const nextModule = !nextLesson && moduleIdx < curriculum.length - 1 ? curriculum[moduleIdx + 1] : null;

  function handleMarkComplete() {
    const newProgress = markComplete(lessonId);
    setProgress(newProgress);
    setIsComplete(true);
  }

  function handleNext() {
    if (nextLesson) {
      router.push(`/module/${moduleId}/lesson/${nextLesson.id}`);
    } else if (nextModule) {
      router.push(`/module/${nextModule.id}/lesson/${nextModule.lessons[0].id}`);
    } else {
      router.push("/");
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => router.push(`/module/${moduleId}`)}
            className="text-gray-400 hover:text-white transition text-sm flex items-center gap-1 shrink-0"
          >
            ← Module
          </button>
          <div className="text-gray-700 shrink-0">|</div>
          <div className="text-xs text-gray-400 truncate">{module.title}</div>
          {isComplete && (
            <div className="ml-auto text-xs bg-green-900/50 text-green-400 px-2 py-0.5 rounded-full shrink-0">
              ✓ Done
            </div>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Lesson header */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-xs font-medium bg-gradient-to-r ${module.color} bg-clip-text text-transparent`}>
              {module.icon} {module.title}
            </span>
            <span className="text-gray-600">·</span>
            <span className="text-xs text-gray-500">{lesson.duration} read</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">{lesson.title}</h1>
        </div>

        {/* Content */}
        <div className="prose-sm space-y-0.5">
          {renderContent(lesson.content)}
        </div>

        {/* Key Takeaways */}
        <div className="bg-blue-950/40 border border-blue-900/50 rounded-2xl p-5">
          <h3 className="font-bold text-blue-300 text-sm mb-3 flex items-center gap-2">
            <span>⚡</span> Key Takeaways
          </h3>
          <ul className="space-y-2">
            {lesson.keyTakeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-blue-100">
                <span className="text-blue-400 mt-0.5 shrink-0">→</span>
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exercise */}
        {lesson.exercise && (
          <div className="bg-purple-950/40 border border-purple-900/50 rounded-2xl p-5">
            <h3 className="font-bold text-purple-300 text-sm mb-2 flex items-center gap-2">
              <span>🏋️</span> Practice Exercise
            </h3>
            <p className="text-sm text-purple-100 leading-relaxed">{lesson.exercise}</p>
          </div>
        )}

        {/* Navigation */}
        <div className="space-y-3 pt-2">
          {!isComplete && (
            <button
              onClick={handleMarkComplete}
              className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 px-6 rounded-2xl transition text-sm"
            >
              ✓ Mark as Complete
            </button>
          )}

          <div className="flex gap-3">
            {prevLesson && (
              <button
                onClick={() => router.push(`/module/${moduleId}/lesson/${prevLesson.id}`)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-2xl transition text-sm"
              >
                ← Previous
              </button>
            )}

            {(nextLesson || nextModule) ? (
              <button
                onClick={handleNext}
                className={`flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-2xl transition text-sm ${!prevLesson ? "w-full" : ""}`}
              >
                Next Lesson →
              </button>
            ) : (
              <button
                onClick={() => router.push("/")}
                className="flex-1 bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-2xl transition text-sm"
              >
                🎉 Back to Dashboard
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
