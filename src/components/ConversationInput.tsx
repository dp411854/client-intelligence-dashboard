import React, { useState, useRef } from 'react';
import { Upload, FileText, Trash2, Play, Sparkles, AlertCircle } from 'lucide-react';
import { sampleConversations, SampleConversation } from '../data/sampleConversations';

interface ConversationInputProps {
  onAnalyze: (text: string) => Promise<void>;
  isLoading: boolean;
  loadingPhase: string;
}

export default function ConversationInput({ onAnalyze, isLoading, loadingPhase }: ConversationInputProps) {
  const [text, setText] = useState<string>(sampleConversations[0].transcript);
  const [selectedSample, setSelectedSample] = useState<number>(0);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSampleClick = (index: number) => {
    setSelectedSample(index);
    setText(sampleConversations[index].transcript);
  };

  const handleClear = () => {
    setText('');
    setSelectedSample(-1);
  };

  const handleAnalyze = () => {
    if (text.trim() === '') return;
    onAnalyze(text);
  };

  const processFile = (file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setText(content);
      setSelectedSample(-1);
    };
    reader.readAsText(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div id="left-panel" className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 shadow-sm flex flex-col h-full sticky top-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Conversation Input
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Paste transcript or upload client communication files
          </p>
        </div>
      </div>

      {/* Sample presets */}
      <div className="mb-4">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-2">
          Select Sample Conversation Profile:
        </label>
        <div className="grid grid-cols-1 gap-2">
          {sampleConversations.map((sample, index) => (
            <button
              key={index}
              id={`sample-btn-${index}`}
              type="button"
              onClick={() => handleSampleClick(index)}
              className={`p-3 text-left rounded-xl transition-all border text-xs flex flex-col gap-1 ${
                selectedSample === index
                  ? 'bg-indigo-50/80 border-indigo-200 dark:bg-indigo-950/40 dark:border-indigo-800/60 text-indigo-950 dark:text-indigo-200 shadow-sm'
                  : 'bg-slate-50/50 border-slate-150 hover:bg-slate-50 dark:bg-slate-800/40 dark:border-slate-850 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300'
              }`}
              disabled={isLoading}
            >
              <span className="font-semibold flex items-center gap-1.5 text-slate-900 dark:text-white">
                <span className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-amber-500' : index === 1 ? 'bg-emerald-500' : 'bg-slate-400'}`}></span>
                {sample.title}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                {sample.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main text area */}
      <div className="flex-1 min-h-[220px] flex flex-col mb-4 relative">
        <textarea
          id="conversation-textarea"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSelectedSample(-1);
          }}
          placeholder="Paste conversation transcript here (e.g. Coach: ... Client: ...)"
          className="w-full flex-1 p-4 text-sm bg-slate-50/50 dark:bg-slate-800/30 text-slate-800 dark:text-slate-100 placeholder-slate-400 rounded-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/80 resize-none font-mono"
          disabled={isLoading}
        />
        {text.trim() === '' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-6 text-center">
            <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
              No conversation loaded. Paste a custom check-in or click a sample preset above to begin.
            </p>
          </div>
        )}
      </div>

      {/* Drag & Drop File Upload */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all mb-4 ${
          dragActive
            ? 'border-indigo-500 bg-indigo-50/30 dark:bg-indigo-950/20'
            : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 bg-slate-50/20'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.pdf"
          className="hidden"
          onChange={handleFileChange}
          disabled={isLoading}
        />
        <Upload className="w-5 h-5 text-slate-400 mx-auto mb-2" />
        <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
          Drag and drop transcript file or <span className="text-indigo-600 dark:text-indigo-400 underline">browse</span>
        </p>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
          Supports .txt files (PDF transcripts auto-read as plain text)
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button
          id="clear-btn"
          type="button"
          onClick={handleClear}
          className="px-4 py-3 border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all text-sm font-medium flex items-center justify-center gap-1.5"
          disabled={isLoading || text.trim() === ''}
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
        <button
          id="analyze-btn"
          type="button"
          onClick={handleAnalyze}
          className="flex-1 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-sm hover:shadow-md hover:shadow-indigo-500/10 active:scale-[0.98] transition-all text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
          disabled={isLoading || text.trim() === ''}
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing...</span>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Analyze Conversation</span>
            </>
          )}
        </button>
      </div>

      {/* Detailed progress phase for loading state */}
      {isLoading && (
        <div className="mt-4 p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/30 rounded-xl flex items-start gap-2.5 animate-pulse">
          <AlertCircle className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="text-[11px] font-semibold text-indigo-900 dark:text-indigo-300 block mb-0.5">
              AI INFERENCE IN PROGRESS
            </span>
            <span className="text-[12px] text-slate-600 dark:text-slate-400">
              {loadingPhase || 'Processing client transcripts...'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
