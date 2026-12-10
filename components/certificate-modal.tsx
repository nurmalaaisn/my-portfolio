"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink, X } from "lucide-react";

export interface CertificateData {
    title: string;
    issuer: string;
    year: string;
    imageUrl?: string;
    notes: string;
}

export interface CertificateModalData {
    certificate: CertificateData;
    /** Judul besar di tampilan placeholder (saat imageUrl kosong). */
    previewTitle: string;
    previewSubtitle: string;
    /** Nama data untuk petunjuk, misal "experience" atau "achievement". */
    dataLabel: string;
}

interface CertificateModalProps {
    modal: CertificateModalData | null;
    onClose: () => void;
}

function ModalCard({
    modal,
    onClose,
}: {
    modal: CertificateModalData;
    onClose: () => void;
}) {
    const [imgError, setImgError] = useState(false);
    const { certificate } = modal;
    const showImage = Boolean(certificate.imageUrl) && !imgError;

    return (
        <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
            className="w-full max-w-2xl bg-[#FFF5F7] border border-white/90 rounded-3xl p-6 sm:p-7 shadow-2xl relative text-peony-900"
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-peony-200/80">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#AD1457] text-white flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-base sm:text-lg text-[#AD1457]">
                            {certificate.title}
                        </h3>
                        <p className="text-xs text-slate-600">
                            {certificate.issuer} • {certificate.year}
                        </p>
                    </div>
                </div>

                <motion.button
                    type="button"
                    onClick={onClose}
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Tutup sertifikat"
                    className="p-2 rounded-xl bg-white/80 hover:bg-[#AD1457] text-peony-900 hover:text-white transition-colors cursor-pointer"
                >
                    <X className="w-4 h-4" />
                </motion.button>
            </div>

            {/* Preview */}
            <div className="mt-5">
                {showImage ? (
                    <div className="rounded-2xl overflow-hidden border border-peony-200 bg-white/70">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={certificate.imageUrl}
                            alt={certificate.title}
                            onError={() => setImgError(true)}
                            className="w-full max-h-[420px] object-contain mx-auto"
                        />
                    </div>
                ) : (
                    <div className="rounded-2xl border-2 border-dashed border-peony-300 bg-white/70 p-6 sm:p-8 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-peony-100 text-[#AD1457] flex items-center justify-center mx-auto mb-3">
                            <Award className="w-6 h-6" />
                        </div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#AD1457]">
                            Certificate Preview
                        </p>
                        <h4 className="text-lg sm:text-xl font-extrabold text-peony-900 mt-1">
                            {modal.previewTitle}
                        </h4>
                        <p className="text-sm font-medium text-slate-600 mt-1">
                            {modal.previewSubtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-3 leading-relaxed">
                            {certificate.notes}
                        </p>
                        <p className="text-[11px] text-peony-700/80 mt-4">
                            Isi properti <code className="font-semibold">imageUrl</code> pada
                            data {modal.dataLabel} untuk menampilkan file gambar sertifikat.
                        </p>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="mt-5 pt-4 border-t border-peony-200/80 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-600">
                    Tekan <span className="font-semibold">ESC</span> atau klik di luar
                    untuk menutup
                </span>

                <div className="flex items-center gap-2">
                    {showImage && (
                        <a
                            href={certificate.imageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#AD1457] bg-white/80 hover:bg-white border border-peony-200 px-3.5 py-2 rounded-xl transition-colors"
                        >
                            <span>Buka Gambar</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={onClose}
                        className="bg-[#AD1457] hover:bg-[#880e4f] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

export default function CertificateModal({
    modal,
    onClose,
}: CertificateModalProps) {
    const [mounted, setMounted] = useState(false);
    const isOpen = modal !== null;

    useEffect(() => {
        setMounted(true);
    }, []);

    // ESC untuk menutup + kunci scroll halaman selama modal terbuka
    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!mounted) return null;

    // Portal ke body supaya modal selalu berada di atas navbar (z-50)
    return createPortal(
        <AnimatePresence>
            {modal && (
                <motion.div
                    key="certificate-overlay"
                    data-lenis-prevent
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    className="fixed inset-0 z-[60] bg-peony-900/40 backdrop-blur-xs flex items-center justify-center p-4"
                >
                    <ModalCard modal={modal} onClose={onClose} />
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}