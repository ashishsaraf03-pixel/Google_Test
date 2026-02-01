import React from 'react';
import ExtractionConfigModal from '../components/ExtractionConfigModal';

export default function ExtractionConfig() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <ExtractionConfigModal onClose={() => window.history.back()} />
    </div>
  );
}
