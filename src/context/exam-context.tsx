"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getStorageItem,
  removeStorageItem,
  setStorageItem,
} from "@/lib/browser-storage";

export type ExamId = "IELTS" | "PTE" | "TOEFL" | "GRE";

type ExamContextValue = {
  selectedExam: ExamId | null;
  setSelectedExam: (exam: ExamId) => void;
  clearExam: () => void;
};

const STORAGE_KEY = "cognitive-sanctuary-exam";

const ExamContext = createContext<ExamContextValue | null>(null);

export function ExamProvider({ children }: { children: React.ReactNode }) {
  const [selectedExam, setSelectedExamState] = useState<ExamId | null>(null);

  useEffect(() => {
    const raw = getStorageItem("localStorage", STORAGE_KEY);
    if (
      raw === "IELTS" ||
      raw === "PTE" ||
      raw === "TOEFL" ||
      raw === "GRE"
    ) {
      setSelectedExamState(raw);
    }
  }, []);

  const setSelectedExam = useCallback((exam: ExamId) => {
    setSelectedExamState(exam);
    setStorageItem("localStorage", STORAGE_KEY, exam);
  }, []);

  const clearExam = useCallback(() => {
    setSelectedExamState(null);
    removeStorageItem("localStorage", STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ selectedExam, setSelectedExam, clearExam }),
    [selectedExam, setSelectedExam, clearExam],
  );

  return (
    <ExamContext.Provider value={value}>{children}</ExamContext.Provider>
  );
}

export function useExam() {
  const ctx = useContext(ExamContext);
  if (!ctx) {
    throw new Error("useExam must be used within ExamProvider");
  }
  return ctx;
}
