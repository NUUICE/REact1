import React, { useMemo, useState } from "react";

const GRADE_POINTS: Record<string, number | null> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
  W: null, // not counted
};

export type GradeItem = {
  id: string;
  subject: string;
  grade: keyof typeof GRADE_POINTS;
};

function genId() {
  return Math.random().toString(36).slice(2, 9);
}

export default function GPASubjectList() {
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState<keyof typeof GRADE_POINTS>("A");
  const [items, setItems] = useState<GradeItem[]>([]);
  const [gpa, setGpa] = useState<number | null>(null);

  const canAdd = subject.trim().length > 0 && grade in GRADE_POINTS;

  const handleAdd = () => {
    if (!canAdd) return;
    setItems((prev) => [
      ...prev,
      { id: genId(), subject: subject.trim(), grade },
    ]);
    setSubject("");
    setGrade("A");
    setGpa(null);
  };

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setGpa(null);
  };

  const computedGPA = useMemo(() => {
    const points = items
      .map((it) => GRADE_POINTS[it.grade])
      .filter((p): p is number => typeof p === "number"); // drop W
    if (points.length === 0) return null;
    const sum = points.reduce((a, b) => a + b, 0);
    return +(sum / points.length).toFixed(2);
  }, [items]);

  const hasF = items.some((it) => it.grade === "F");

  const onCalculate = () => setGpa(computedGPA);

  return (
    <div className="mx-auto max-w-xl w-full p-6 rounded-2xl shadow-lg bg-white/70 dark:bg-neutral-900 backdrop-blur border border-neutral-200 dark:border-neutral-800">
      <h1 className="text-2xl font-bold tracking-tight mb-4 text-neutral-900 dark:text-neutral-100">
        จัดการรายวิชา & คำนวณ GPA
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="ชื่อรายวิชา"
          className="sm:col-span-2 w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={grade}
          onChange={(e) => setGrade(e.target.value as keyof typeof GRADE_POINTS)}
          className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {Object.keys(GRADE_POINTS).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          onClick={handleAdd}
          disabled={!canAdd}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium shadow hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          เพิ่มรายวิชา
        </button>
        <button
          onClick={() => setItems([])}
          disabled={items.length === 0}
          className="px-4 py-2 rounded-xl bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200 font-medium hover:brightness-110 disabled:opacity-50"
        >
          ล้างรายการ
        </button>
      </div>

      <div className="space-y-2 mb-6">
        {items.length === 0 ? (
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            ยังไม่มีรายการวิชา กรุณาเพิ่มด้านบน
          </p>
        ) : (
          items.map((it, idx) => (
            <div
              key={it.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-sm text-neutral-500 shrink-0 w-6">
                  {idx + 1}.
                </span>
                <span
                  className={
                    "truncate font-medium " +
                    (it.grade === "F"
                      ? "text-red-600 dark:text-red-400"
                      : "text-neutral-900 dark:text-neutral-100")
                  }
                  title={it.subject}
                >
                  {it.subject}
                </span>
                <span className="px-2 py-0.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200">
                  {it.grade}
                </span>
              </div>
              <button
                onClick={() => handleRemove(it.id)}
                className="text-sm px-3 py-1 rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 hover:brightness-110"
              >
                ลบ
              </button>
            </div>
          ))
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onCalculate}
          disabled={items.length === 0}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold shadow hover:brightness-110 disabled:opacity-50"
        >
          คำนวณ GPA
        </button>
        {gpa !== null && (
          <div className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            GPA: <span className="tabular-nums">{gpa.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="mt-6 text-xs text-neutral-600 dark:text-neutral-400">
        <p>
          เกณฑ์: A=4, B+=3.5, B=3, C+=2.5, C=2, D+=1.5, D=1, F=0, W ไม่นับใน GPA
        </p>
      </div>

      {hasF && (
        <div className="mt-3 text-sm text-red-600 dark:text-red-400">
          * มีรายวิชาที่ได้เกรด F (แสดงเป็นตัวอักษรสีแดง)
        </div>
      )}
    </div>
  );
}
