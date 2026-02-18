import { useState, useEffect } from "react";
import { Modal } from "./ui/modal";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Key, Shield } from "lucide-react";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (apiKey: string) => void;
  existingKey?: string;
}

export const ApiKeyModal = ({ isOpen, onClose, onSave, existingKey }: ApiKeyModalProps) => {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    if (existingKey) {
      setApiKey(existingKey);
    }
  }, [existingKey]);

  const handleSave = () => {
    if (apiKey.trim()) {
      onSave(apiKey.trim());
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="mb-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Key className="w-5 h-5 text-blue-600" />
            إعداد مفتاح API
          </h2>
          <p className="text-slate-600 mt-2">
            أدخل مفتاح Hugging Face API الخاص بك لتوليد السكريبتات
          </p>
        </div>
        
        <div className="space-y-4 mb-6">
          <div className="space-y-2">
            <Label htmlFor="api-key" className="text-slate-700">
              مفتاح API
            </Label>
            <div className="relative">
              <Input
                id="api-key"
                type={showKey ? "text" : "password"}
                placeholder="hf_..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="bg-slate-50 border-gray-300 text-slate-900 pr-10"
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
              >
                {showKey ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-3">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              مفتاح API يُخزن محليًا في متصفحك فقط ولا يُشارك مع أي خادم خارجي.
            </p>
          </div>

          <div className="text-sm text-slate-600">
            <p className="font-medium mb-1">كيف تحصل على المفتاح؟</p>
            <ol className="list-decimal list-inside space-y-1 text-slate-500">
              <li>سجّل دخولك في <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">huggingface.co</a></li>
              <li>اذهب إلى Settings → Access Tokens</li>
              <li>أنشئ token جديد بصلاحيات "read"</li>
            </ol>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-gray-300 text-slate-700 hover:bg-slate-50"
          >
            إلغاء
          </Button>
          <Button
            onClick={handleSave}
            disabled={!apiKey.trim()}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            حفظ المفتاح
          </Button>
        </div>
      </div>
    </Modal>
  );
};