import React from 'react';
import { Search, Book, PlayCircle, MessageCircle, FileText, ExternalLink } from 'lucide-react';

const Help: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Help & Support</h1>
        <p className="text-slate-500 mt-1">Find answers and get assistance</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search for help articles..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 bg-slate-50 rounded-xl">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600 w-fit mb-4">
                <Book size={24} />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Documentation</h3>
              <p className="text-slate-600 mb-4">
                Comprehensive guides and API references
              </p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Browse Docs →
              </button>
            </div>
            <div className="p-6 bg-slate-50 rounded-xl">
              <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600 w-fit mb-4">
                <PlayCircle size={24} />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Video Tutorials</h3>
              <p className="text-slate-600 mb-4">
                Learn through step-by-step video guides
              </p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                
                Watch Videos →
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-800">Popular Articles</h2>
            <div className="space-y-4">
              {[
                'Getting Started with Anomaly Detection',
                'Understanding AI Insights',
                'Configuring Alert Thresholds',
                'Data Integration Guide',
                'Best Practices for Monitoring',
              ].map((article) => (
                <div
                  key={article}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-slate-400" />
                    <span className="font-medium text-slate-700">{article}</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Still need help?</h3>
                <p className="text-blue-100 mb-4">
                  Our support team is available 24/7 to assist you with any questions or issues.
                </p>
                <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;