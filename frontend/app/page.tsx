'use client';

import { useState } from 'react';
import { WebsiteIdea, FormData } from '@/types';
import { websiteApi } from '@/lib/api';
import { Loader2, Sparkles, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const [formData, setFormData] = useState<FormData>({ prompt: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentIdea, setCurrentIdea] = useState<WebsiteIdea | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.prompt.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const result = await websiteApi.submitIdea(formData);
      setCurrentIdea(result);
      setFormData({ prompt: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData({ prompt: e.target.value });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Website Idea Generator
        </h1>
        <p className="text-lg text-gray-600">
          Describe your website idea and get AI-generated sections
        </p>
      </div>

      {/* Form Section */}
      <div className="card mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
              Describe your website idea
            </label>
            <textarea
              id="prompt"
              value={formData.prompt}
              onChange={handleInputChange}
              placeholder="e.g., Landing page for a bakery shop"
              className="input-field h-32 resize-none"
              disabled={isSubmitting}
            />
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting || !formData.prompt.trim()}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating sections...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Sections
              </>
            )}
          </button>
        </form>
      </div>

      {/* Error Display */}
      {error && (
        <div className="card mb-8 border-red-200 bg-red-50">
          <div className="flex items-center gap-2 text-red-700">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Results Section */}
      {currentIdea && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Generated Sections
            </h2>
            <p className="text-gray-600">
              Based on: "{currentIdea.prompt}"
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentIdea.sections.map((section, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {section.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center text-sm text-gray-500">
            Generated on {new Date(currentIdea.createdAt).toLocaleString()}
          </div>
        </div>
      )}
    </div>
  );
} 