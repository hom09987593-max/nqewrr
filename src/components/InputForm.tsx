import { useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Sparkles, Settings } from "lucide-react";

interface InputFormProps {
  onGenerate: (idea: string) => void;
  isLoading: boolean;
  onOpenSettings: () => void;
}

export const InputForm = ({ onGenerate, isLoading, onOpenSettings }: InputFormProps) => {
  const [idea, setIdea] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (idea.trim()) {
      onGenerate(idea.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-slate-900">
          مولد سكريبتات ريلز
        </h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenSettings}
          className="text-slate-600 hover:text-slate-900 hover:bg-slate-100"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>

      <p className="text-slate-600 mb-6">
        أدخل فكرة الفيديو وسنقوم بتوليد سكريبت جذاب ومباشر في ثوانٍ
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="idea" className="text-slate-700">
            فكرة الفيديو
          </Label>
          <Input
            id="idea"
            placeholder="مثال: كيف تبدأ يومك بطاقة إيجابية؟"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={isLoading}
            className="bg-white border-gray-300 text-slate-900 placeholder:text-slate-400 text-lg py-6"
          />
        </div>

        <Button
          type="submit"
          disabled={!idea.trim() || isLoading}
          className="w-full bg-blue-600 text-white hover:bg-blue-700 py-6 text-lg font-medium"
        >
          {isLoading ? (
            <>
              <span className="animate-spin mr-2">⏳</span>
              جاري التوليد...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              توليد السكريبت
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="text-sm text-slate-500">أفكار مقترحة:</span>
        {["نصائح للإنتاجية", "طريقة عمل القهوة", "تمارين رياضية سريعة"].map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setIdea(suggestion)}
            disabled={isLoading}
            className="text-sm bg-slate-100 text-slate-700 px-3 py-1 rounded-full hover:bg-slate-200 disabled:opacity-50 transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};