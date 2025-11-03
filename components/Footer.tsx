
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-400">
        <p>
          <strong>Disclaimer:</strong> This tool is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
        <p className="mt-2">
            Powered by Google Gemini
        </p>
      </div>
    </footer>
  );
};

export default Footer;
