import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Award,
  Trophy,
  ShieldCheck,
  Cloud,
  Code2,
  Users,
  Layers,
  Eye,
  ExternalLink,
  Copy,
  Check,
  X,
  QrCode,
  ZoomIn,
  Info,
} from 'lucide-react';
import { authenticCertifications, workshopCertificates } from '../data/certifications';

const ICON_MAP = {
  code: Code2,
  shield: ShieldCheck,
  cloud: Cloud,
  layers: Layers,
  award: Award,
  trophy: Trophy,
};

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand('copy');
      resolve();
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(textarea);
    }
  });
}

export default function ExperienceCertifications() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedQrCert, setSelectedQrCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
        setSelectedQrCert(null);
      }
    };
    if (selectedCert || selectedQrCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert, selectedQrCert]);

  const handleCopyId = async (certId, value) => {
    try {
      await copyTextToClipboard(value);
      setCopiedId(certId);
      setTimeout(() => {
        setCopiedId((current) => (current === certId ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const internships = [
    {
      role: 'Full Stack Developer Intern',
      company: 'IndiWebPros',
      period: 'Full Stack Web Engineering',
      description:
        'Engineered responsive web applications, created dynamic React component systems, integrated frontend layouts with REST APIs, and optimized client-side application performance.',
      icon: Code2,
      color: 'from-indigo-500 to-purple-600',
    },
    {
      role: 'Cyber Security Intern',
      company: 'Thiranex',
      period: 'Cyber Security & Network Defense',
      description:
        'Gained hands-on practical exposure in cybersecurity fundamentals, vulnerability assessment, threat mitigation, network protection principles, and secure coding practices.',
      icon: ShieldCheck,
      color: 'from-cyan-500 to-blue-600',
    },
  ];

  const achievements = [
    {
      title: 'Technical & Non-Technical Symposiums',
      description:
        'Actively participated in multiple college technical and non-technical symposiums and CS workshops, demonstrating continuous learning, technical presentations, and active community participation.',
      icon: Trophy,
    },
    {
      title: 'React & Node.js Workshop Certification',
      description:
        'Attended a hands-on workshop on React and Node.js and received a formal certificate of completion, strengthening practical skills in modern web application engineering.',
      icon: Users,
    },
  ];

  return (
    <section id="experience" className="py-24 relative z-10 bg-[#080b11]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Authentic Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Internships & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Practical experience gained through industry internships alongside 6 authentic certificates and 2 workshop credentials.
          </p>
        </div>

        {/* Internships Row */}
        <div className="mb-20">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <span>Industry Internships</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {internships.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-cyan-500/40"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.color} p-0.5 shadow-lg`}>
                        <div className="w-full h-full bg-[#0d121f] rounded-[14px] flex items-center justify-center">
                          <Icon className="w-6 h-6 text-cyan-300" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {item.role}
                        </h4>
                        <p className="text-sm font-semibold text-cyan-400">{item.company}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Authentic Certifications Grid */}
        <div id="certifications" className="mb-14">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-400" />
              <span>Professional Certifications & Badges ({authenticCertifications.length})</span>
            </h3>
            <span className="text-xs text-slate-400">
              Original certificates &amp; issuer verification links
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {authenticCertifications.map((cert) => {
              const Icon = ICON_MAP[cert.iconKey] || Award;
              const isCopied = copiedId === cert.id;

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between h-full"
                >
                  {/* Top Certificate Details */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 text-cyan-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold border ${cert.badgeColor}`}>
                        {cert.badgeLabel}
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-base leading-snug mb-1">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-cyan-400 mb-1">{cert.issuer}</p>
                    <p className="text-[11px] text-slate-400 mb-3">
                      Issued: <span className="text-slate-300">{cert.issueDate}</span>
                      {cert.metaNote ? <span className="text-slate-500"> · {cert.metaNote}</span> : null}
                    </p>

                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {cert.description}
                    </p>

                    {/* Credential ID / Roll Number (only when printed on certificate) */}
                    {cert.credentialId ? (
                      <div className="mb-4 p-2.5 rounded-xl bg-slate-950/70 border border-white/10 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                            {cert.credentialLabel}
                          </p>
                          <p className="font-mono text-xs text-cyan-300 break-all">
                            {cert.credentialId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyId(cert.id, cert.credentialId)}
                          aria-label={`Copy ${cert.credentialLabel} for ${cert.title}`}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-[11px] font-semibold text-slate-200 hover:text-cyan-200 transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy ID</span>
                            </>
                          )}
                        </button>
                      </div>
                    ) : null}

                    {/* Original certificate preview thumbnail (IBM SkillsBuild) */}
                    {cert.showThumbnail && cert.certificateImage ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="mb-4 w-full rounded-xl overflow-hidden border border-white/15 bg-white p-1.5 group/thumb relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        aria-label={`Preview original ${cert.title} certificate`}
                      >
                        <img
                          src={cert.certificateImage}
                          alt={cert.certificateAlt}
                          loading="lazy"
                          className="w-full aspect-[4/3] object-contain rounded-lg transition-transform duration-300 group-hover/thumb:scale-[1.02]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900/85 text-white text-[10px] font-semibold opacity-90 group-hover/thumb:opacity-100">
                          <ZoomIn className="w-3 h-3 text-cyan-300" />
                          Enlarge
                        </span>
                      </button>
                    ) : null}

                    {/* No online verifier note for IndiWebPros */}
                    {cert.verificationNote ? (
                      <div className="mb-4 p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-2 text-[11px] text-slate-300">
                        <Info className="w-3.5 h-3.5 text-indigo-300 shrink-0 mt-0.5" />
                        <span>{cert.verificationNote}</span>
                      </div>
                    ) : null}
                  </div>

                  {/* Bottom QR Verification & Action Buttons */}
                  <div className="mt-auto">
                    {cert.qrImage ? (
                      <div className="mb-4 pt-4 border-t border-white/10">
                        <div className="flex items-center justify-center gap-1.5 mb-3">
                          <QrCode className="w-3.5 h-3.5 text-cyan-400" />
                          <p className="text-xs font-semibold text-white tracking-wide">
                            Scan to Verify Certificate
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedQrCert(cert)}
                          className="mx-auto block w-44 h-44 sm:w-48 sm:h-48 p-2 rounded-xl bg-white shadow-md hover:shadow-cyan-500/25 ring-1 ring-white/20 hover:ring-cyan-400 transition-all cursor-pointer group/qr relative focus:outline-none focus:ring-2 focus:ring-cyan-400"
                          aria-label={`Enlarge QR code for ${cert.title}`}
                        >
                          <img
                            src={cert.qrImage}
                            alt={cert.qrAlt}
                            loading="lazy"
                            style={cert.qrPixelated ? { imageRendering: 'pixelated' } : undefined}
                            className="w-full h-full object-contain"
                          />
                        </button>
                        {cert.qrNote ? (
                          <p className="mt-2 text-center text-[10px] text-slate-400 leading-snug">
                            {cert.qrNote} · <button type="button" onClick={() => setSelectedQrCert(cert)} className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 cursor-pointer">Enlarge QR</button>
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {/* Action Buttons */}
                    <div className={`pt-3 border-t border-white/10 ${cert.verificationUrl ? 'grid grid-cols-2 gap-2' : 'flex'}`}>
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-white/15 hover:border-cyan-400/50 text-[11px] sm:text-xs font-semibold text-slate-100 hover:text-cyan-200 transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>View Certificate</span>
                      </button>

                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 hover:border-cyan-400 text-[11px] sm:text-xs font-semibold text-cyan-200 hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          <span>{cert.verifyLabel || 'Verify Certificate'}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Preserved Workshop & Symposium Certificates */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <span>Workshop &amp; Symposium Certificates ({workshopCertificates.length})</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workshopCertificates.map((cert) => {
              const Icon = ICON_MAP[cert.iconKey] || Award;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 text-cyan-400 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${cert.badgeColor}`}>
                        {cert.badgeLabel}
                      </span>
                    </div>

                    <h4 className="font-bold text-white text-base mb-1">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-cyan-400 mb-2">{cert.issuer}</p>
                    <p className="text-[11px] text-slate-400 line-clamp-3">{cert.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-emerald-400" />
            <span>Key Achievements & Workshops</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((ach) => {
              const Icon = ach.icon;
              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="glass-card p-6 rounded-2xl border border-emerald-500/20 group hover:border-emerald-400/50 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                      {ach.title}
                    </h4>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Original Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate viewer: ${selectedCert.title}`}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="glass-panel rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-6 border border-cyan-500/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-cyan-400 font-semibold">
                    {selectedCert.issuer} · Issued {selectedCert.issueDate}
                  </p>
                  {selectedCert.credentialId ? (
                    <p className="mt-1 font-mono text-xs text-slate-300">
                      {selectedCert.credentialLabel}: <span className="text-cyan-300">{selectedCert.credentialId}</span>
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate viewer"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden bg-slate-900 border border-white/10 flex items-center justify-center">
                <img
                  src={selectedCert.certificateImage}
                  alt={selectedCert.certificateAlt}
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={selectedCert.certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/15 text-xs font-semibold text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Open Original File</span>
                  </a>

                  {selectedCert.verificationUrl ? (
                    <a
                      href={selectedCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-xs font-semibold text-cyan-200 hover:text-white transition-colors"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verify Certificate</span>
                    </a>
                  ) : null}

                  {selectedCert.credentialId ? (
                    <button
                      type="button"
                      onClick={() => handleCopyId(selectedCert.id, selectedCert.credentialId)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                    >
                      {copiedId === selectedCert.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Enlarged QR Code Modal for Easy Mobile Scanning */}
      <AnimatePresence>
        {selectedQrCert ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedQrCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`QR code scanner view: ${selectedQrCert.title}`}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="glass-panel rounded-3xl max-w-md w-full p-6 border border-cyan-500/30 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-4 text-left">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-cyan-400 font-semibold">
                    Scan to Verify Certificate
                  </p>
                  <h4 className="text-base font-bold text-white leading-snug">
                    {selectedQrCert.title}
                  </h4>
                  <p className="text-xs text-slate-400">{selectedQrCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedQrCert(null)}
                  aria-label="Close QR code view"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mx-auto w-72 h-72 sm:w-80 sm:h-80 p-3 rounded-2xl bg-white shadow-xl flex items-center justify-center">
                <img
                  src={selectedQrCert.qrImage}
                  alt={selectedQrCert.qrAlt}
                  style={selectedQrCert.qrPixelated ? { imageRendering: 'pixelated' } : undefined}
                  className="w-full h-full object-contain"
                />
              </div>

              {selectedQrCert.qrNote ? (
                <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                  {selectedQrCert.qrNote}
                </p>
              ) : null}

              <div className="mt-5 flex items-center justify-center gap-3">
                {selectedQrCert.verificationUrl ? (
                  <a
                    href={selectedQrCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-xs font-semibold text-cyan-200 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Verification Page</span>
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setSelectedQrCert(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
