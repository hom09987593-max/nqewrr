import { useState } from "react";

interface GenerateScriptResult {
  script: string | null;
  error: string | null;
  isLoading: boolean;
  generateScript: (idea: string, apiKey: string) => Promise<void>;
  reset: () => void;
}

export const useGenerateScript = (): GenerateScriptResult => {
  const [script, setScript] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateScript = async (idea: string, apiKey: string) => {
    setIsLoading(true);
    setError(null);
    setScript(null);

    try {
      const response = await fetch(
        "https://api-inference.huggingface.co/models/meta-llama/Meta-Llama-3-8B-Instruct",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: `اكتب سكريبت قصير وجذاب لفيديو ريلز (15-30 ثانية) عن: ${idea}. السكريبت يجب أن يكون باللغة العربية، مكون من 3-5 جمل قصيرة، كل جملة لا تزيد عن 8 كلمات. اجعل النص جذابًا ومباشرًا.`,
            parameters: {
              max_new_tokens: 150,
              temperature: 0.7,
              return_full_text: false,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `خطأ في الاتصال: ${response.status}`);
      }

      const data = await response.json();
      
      let generatedText = "";
      if (Array.isArray(data) && data[0]?.generated_text) {
        generatedText = data[0].generated_text;
      } else if (data.generated_text) {
        generatedText = data.generated_text;
      } else {
        throw new Error("لم يتم استلام نص من النموذج");
      }

      generatedText = generatedText.trim();
      
      const sentences = generatedText
        .split(/[.!?،\n]/)
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .slice(0, 5);

      const formattedScript = sentences.join("\n");
      setScript(formattedScript || generatedText);

    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setScript(null);
    setError(null);
    setIsLoading(false);
  };

  return { script, error, isLoading, generateScript, reset };
};