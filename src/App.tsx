import { usePDFSigner } from './hooks/usePDF';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StepsIndicator } from './components/Steps';
import { UploadZone } from './components/UploadArea';
import { FilePreview } from './components/FilePreview';
import { SigningProgress } from './components/SigningProgress';
import { SignedView } from './components/SigningView';

export default function App() {
  const { stage, file, pdfBytes, signedBytes, signingStep, signingProgress, handleFile, handleSign, reset } = usePDFSigner();

  return (
    <div className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto min-h-screen flex flex-col pb-12 animate-fade-in-up pt-0 md:pt-10 lg:pt-16">
      <Header />
      <Hero />
      <StepsIndicator stage={stage} />

      <div className="flex-1 px-4 sm:px-6 md:px-8 mt-6 md:mt-8">
        <div className="bg-white rounded-[24px] md:rounded-[32px] border border-surface shadow-sm p-4 sm:p-6 md:p-8 transition-all duration-300">

          {stage === 'upload' && (
            !file
              ? <UploadZone onFile={handleFile} />
              : <FilePreview file={file} canSign={Boolean(pdfBytes)} onRemove={reset} onSign={handleSign} />
          )}

          {stage === 'signing' && (
            <SigningProgress currentStep={signingStep} progress={signingProgress} />
          )}

          {stage === 'signed' && signedBytes && (
            <SignedView signedBytes={signedBytes} fileName={file?.name ?? 'document.pdf'} onReset={reset} />
          )}

        </div>
      </div>
    </div>
  );
}