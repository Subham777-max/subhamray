import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, DownloadSimple, FileText } from '@phosphor-icons/react';

/**
 * Accessible PDF preview dialog for /resume.pdf.
 */
export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          data-lenis-prevent="true"
          className="fixed inset-0 z-[220] flex items-center justify-center bg-[#141413]/90 p-4 sm:p-8 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-[12px] border border-[#FAF9F5]/18 bg-[#1C1B19] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#FAF9F5]/10 bg-[#252420] px-5 py-3.5">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#FAF9F5]">
                <FileText size={18} className="text-[#D97757]" />
                <span>Subham_Ray_Resume.pdf</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="/resume.pdf"
                  download
                  className="btn-primary !py-2 !px-3.5 !text-xs"
                >
                  <DownloadSimple size={15} weight="bold" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#FAF9F5]/18 bg-[#FAF9F5]/[0.03] text-[#B0AEA5] transition-colors hover:border-[#D97757] hover:text-[#FAF9F5] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#141413]">
              <iframe
                src="/resume.pdf#toolbar=0&view=FitH"
                title="Subham Ray Resume"
                className="h-full w-full border-none"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
