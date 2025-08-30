import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const LearningPath = () => {
  const [learningPath, setLearningPath] = useState<any[]>([]);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  // Load path + progress
  useEffect(() => {
    const savedPath = localStorage.getItem("learningPath");
    if (savedPath) {
      const parsed = JSON.parse(savedPath);

      // Normalize: convert string-only steps into {id, title}
      const normalized = parsed.map((item: any, index: number) =>
        typeof item === "string"
          ? { id: `step-${index}`, title: item }
          : { id: item.id || `step-${index}`, ...item }
      );
      setLearningPath(normalized);
    }

    const savedProgress = localStorage.getItem("completedLessons");
    if (savedProgress) setCompleted(JSON.parse(savedProgress));
  }, []);

  // Persist progress only
  useEffect(() => {
    localStorage.setItem("completedLessons", JSON.stringify(completed));
  }, [completed]);

  const toggleComplete = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const calculateProgress = () => {
    if (!learningPath.length) return 0;
    const done = Object.values(completed).filter(Boolean).length;
    return Math.round((done / learningPath.length) * 100);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-10">
      <h1 className="text-4xl font-bold mb-6">📚 Your Learning Path</h1>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-4 mb-6">
        <div
          className="bg-primary h-4 rounded-full transition-all"
          style={{ width: `${calculateProgress()}%` }}
        />
      </div>
      <p className="mb-10 text-lg">Progress: {calculateProgress()}%</p>

      {/* Duolingo-like Path */}
      <div className="grid grid-cols-2 gap-y-10 gap-x-6">
        {learningPath.map((lesson, index) => (
          <div
            key={lesson.id}
            className={`flex justify-${
              index % 2 === 0 ? "start" : "end"
            } col-span-2`}
          >
            <Card
              className={`relative w-44 h-44 flex flex-col items-center justify-center rounded-full shadow-lg p-4 transition ${
                completed[lesson.id]
                  ? "bg-green-500 text-white"
                  : "bg-card text-foreground"
              }`}
            >
              <h2 className="text-center font-semibold text-sm">
                {lesson.title}
              </h2>

              {lesson.description && (
                <p className="text-xs text-muted-foreground text-center mt-1">
                  {lesson.description}
                </p>
              )}

              {completed[lesson.id] ? (
                <Check className="absolute bottom-2 right-2 w-6 h-6" />
              ) : (
                <Button
                  size="sm"
                  variant="secondary"
                  className="absolute bottom-2"
                  onClick={() => toggleComplete(lesson.id)}
                >
                  Mark Done
                </Button>
              )}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LearningPath;
