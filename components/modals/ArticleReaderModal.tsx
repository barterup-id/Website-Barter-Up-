'use client';

import {X, Clock, User, Share2, Bookmark, CheckCircle} from 'lucide-react';
import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {EASE_OUT} from '@/components/MotionPrimitives';

export interface ArticleItem {
  id: string;
  category: string;
  categoryTheme: string;
  readTime: string;
  title: string;
  summary: string;
  author: string;
  content: string[];
  keyTakeaways: string[];
}

interface ArticleReaderModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export default function ArticleReaderModal({article, onClose}: ArticleReaderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [article, onClose]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          key="article-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18, ease: EASE_OUT}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        >
          <motion.div
            key={article.id}
            initial={{opacity: 0, scale: 0.95, y: 10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 6}}
            transition={{duration: 0.22, ease: EASE_OUT}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 md:p-8 overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="sticky top-0 float-right -mt-2 -mr-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-all active:scale-95 z-20 cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${article.categoryTheme}`}>
              {article.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
            {article.title}
          </h3>

          <div className="flex items-center justify-between py-3 border-y border-slate-100 mb-6 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                <User className="w-4 h-4" />
              </div>
              <span className="font-semibold text-slate-800">{article.author}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="flex items-center gap-1 text-slate-600 hover:text-blue-600 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 transition-colors"
              >
                {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin!' : 'Bagikan'}</span>
              </button>
            </div>
          </div>

          {/* Key Takeaways Box */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 mb-6">
            <h4 className="font-bold text-xs uppercase tracking-wider text-amber-900 mb-2 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-amber-700" />
              Poin Kunci Ringkasan Praktisi:
            </h4>
            <ul className="space-y-1.5 text-xs text-amber-900/90 list-disc list-inside">
              {article.keyTakeaways.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Main Article Prose */}
          <div className="space-y-4 text-sm md:text-base text-slate-700 leading-relaxed">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
