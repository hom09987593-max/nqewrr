import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Copy, RotateCcw, Check } from "lucide-react";

interface ScriptOutputProps {
  script: string | null;
  error: string | null;
  isLoading: boolean;
  onCopy: () => void;
  onRegenerate: () => void;
}

export const ScriptOutput = ({ script, error, isLoading, onCopy, onRegenerate }: ScriptOutputProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (script) {
      await navigator.clipboard.writeText(script);
      setCopied(true);
      onCopy();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <Card className="w-full max-w-2xl mx-auto bg-white border-gray-200">
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
            <p className="text-slate-600">جاري توليد السكريبت...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-2xl mx-auto bg-red-50 border-red-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className="text-red-600 text-2xl">⚠️</div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-900 mb-1">حدث خطأ</h3>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!script) {
    return null;
  }

  const lines = script.split('\n').filter(line => line.trim());

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white border-gray-200 shadow-lg">
      <CardHeader className="bg-blue-50 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <span className="text-2xl">📝</span>
            السكريبت المُنشأ
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onRegenerate}
              className="border-gray-300 text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4 ml-1" />
              إعادة التوليد
            </Button>
            <Button
              size="sm"
              onClick={handleCopy}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 ml-1" />
                  تم النسخ
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 ml-1" />
                  نسخ
                </>
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-3">
          {lines.map((line, index) => (
            <div
              key={index}
              className="bg-slate-50 border border-gray-200 rounded-lg p-4 flex items-start gap-3"
            >
              <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <p className="text-slate-800 text-lg leading-relaxed flex-1">
                {line}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>📱 مناسب لفيديوهات ريلز (15-30 ثانية)</span>
            <span>{lines.length} جمل</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};