import { useState, useEffect } from "react";
import { InputForm } from "./components/InputForm";
import { ScriptOutput } from "./components/ScriptOutput";
import { ApiKeyModal } from "./components/ApiKeyModal";
import { useGenerateScript } from "./hooks/useGenerateScript";
import { validateApiKey } from "./utils/validateApiKey";

function App() {
  const [apiKey, setApiKey] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIdea, setCurrentIdea] = useState<string>("");

  const { script, error, isLoading, generateScript, reset } = useGenerateScript();

  useEffect(() => {
    const savedKey = localStorage.getItem("hf_api_key");
    if (savedKey && validateApiKey(savedKey)) {
      setApiKey(savedKey);
    } else {
      setIsModalOpen(true);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem("hf_api_key", key);
  };

  const handleGenerate = (idea: string) => {
    if (!apiKey) {
      setIsModalOpen(true);
      return;
    }
    setCurrentIdea(idea);
    generateScript(idea, apiKey);
  };

  const handleRegenerate = () => {
    if (currentIdea && apiKey) {
      reset();
      generateScript(currentIdea, apiKey);
    }
  };

  const handleCopy = () => {
    // Optional: Add analytics or feedback here
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-gray-200 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">🎬</span>
            </div>
            <div>
              <h1 className="font-bold text-slate-900">Reels Script AI</h1>
              <p className="text-xs text-slate-500">مدعوم بـ Hugging Face</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className={`w-2 h-2 rounded-full ${apiKey ? 'bg-green-500' : 'bg-red-500'}`} />
            {apiKey ? "متصل" : "غير متصل"}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-8">
          <InputForm
            onGenerate={handleGenerate}
            isLoading={isLoading}
            onOpenSettings={() => setIsModalOpen(true)}
          />
          
          <ScriptOutput
            script={script}
            error={error}
            isLoading={isLoading}
            onCopy={handleCopy}
            onRegenerate={handleRegenerate}
          />
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 px-6 mt-auto">
        <div className="max-w-4xl mx-auto text-center text-sm text-slate-500">
          <p>مولد سكريبتات ريلز بالذكاء الاصطناعي</p>
          <p className="mt-1">يستخدم نموذج Meta-Llama-3-8B-Instruct من Hugging Face</p>
        </div>
      </footer>

      <ApiKeyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveApiKey}
        existingKey={apiKey}
      />
    </div>
  );
}

export default App;