import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const initialDictionaries = [
  {
    id: 'prop-policy',
    name: 'Property Policy',
    version: '2.1',
    status: 'Published',
    updatedBy: 'Sarah Jenkins',
    updatedAt: '2h ago',
    description: 'Standard extraction schema for commercial property insurance policies covering physical assets and business interruption.',
    fields: [
      { id: '1', name: 'Policy Number', type: 'String', typeVariant: 'info', icon: 'key', desc: 'Unique alphanumeric identifier for the policy.' },
      { id: '2', name: 'Insured Name', type: 'String', typeVariant: 'info', icon: 'person', desc: 'Legal name of the insured entity.' },
      { id: '3', name: 'Premium Amount', type: 'Currency', typeVariant: 'success', icon: 'payments', desc: 'Total premium value before tax.' },
      { id: '4', name: 'Effective Date', type: 'Date', typeVariant: 'purple', icon: 'calendar_today', desc: 'Start date of the policy coverage period.' },
      { id: '5', name: 'Expiration Date', type: 'Date', typeVariant: 'purple', icon: 'calendar_today', desc: 'End date of the policy coverage period.' },
      { id: '6', name: 'Underwriter', type: 'String', typeVariant: 'info', icon: 'domain', desc: 'Name of the underwriter or carrier.' },
    ]
  },
  {
    id: 'cas-claims',
    name: 'Casualty Claims',
    version: '1.0',
    status: 'Published',
    updatedBy: 'John Doe',
    updatedAt: 'Yesterday',
    description: 'Schema for analyzing casualty claim documents and incident reports.',
    fields: [
        { id: 'c1', name: 'Claim Number', type: 'String', typeVariant: 'info', icon: 'tag', desc: 'Unique claim identifier.' },
        { id: 'c2', name: 'Incident Date', type: 'Date', typeVariant: 'purple', icon: 'event', desc: 'Date when the incident occurred.' },
    ]
  },
  {
    id: 're-slip',
    name: 'Reinsurance Slip',
    version: '3.4',
    status: 'Published',
    updatedBy: 'Alice Smith',
    updatedAt: 'Oct 24',
    description: 'Templates for reinsurance slip and placement documentation.',
    fields: []
  },
  {
    id: 'cargo-manifest',
    name: 'Cargo Manifest',
    version: '1.2',
    status: 'Published',
    updatedBy: 'Bob Wilson',
    updatedAt: 'Sep 12',
    description: 'Extraction schema for international cargo and shipping manifests.',
    fields: []
  }
];

const initialExtractions = [
  {
    id: 'ext-1',
    name: 'Commercial_Property_Policy_2024.pdf',
    size: '4.2 MB',
    status: 'Completed',
    statusColor: 'emerald',
    dictionaryId: 'prop-policy',
    dictName: 'Property Clause v2.1',
    model: 'GPT-4-Turbo',
    strategy: 'Contextual Extraction - V2',
    date: 'Oct 24, 2023 14:20',
    confidence: 98,
    hitl: false,
    fields: [
        { name: 'Policy Number', value: 'MC-9982-12', score: 98, verified: true, type: 'text' },
        { name: 'Effective Date', value: 'Oct 12, 2023', score: 95, verified: true, type: 'text' },
        { name: 'Premium', value: '$ 12,500.00', score: 99, verified: true, type: 'text' },
    ]
  },
  {
    id: 'ext-2',
    name: 'Liability_Summary_Marsh_Final.docx',
    size: '1.8 MB',
    status: 'Needs Review',
    statusColor: 'amber',
    dictionaryId: 'cas-claims',
    dictName: 'General Liability Core',
    model: 'Claude-3-Opus',
    strategy: 'Contextual Extraction - V2',
    date: 'Oct 24, 2023 11:45',
    confidence: 85,
    hitl: true,
    fields: [
        { name: 'Policy Number', value: 'MC-9982-12', score: 98, verified: true, type: 'text' },
        { name: 'Effective Date', value: 'Oct 12, 2023', score: 95, verified: true, type: 'text' },
        { name: 'Description of Ops', value: "The Named Insured includes any person or organization for whom you are performing operations when you and such person or organization have agreed in writing in a contract or agreement that such person or organization be added as an additional insured on your policy. Such person or organization is an additional insured only with respect to liability for 'bodily injury', 'property damage' or 'personal and advertising injury' caused, in whole or in part, by: 1. Your acts or omissions; or 2. The acts or omissions of those acting on your behalf; in the performance of your ongoing operations for the additional insured. A person's or organization's status as an additional insured under this endorsement ends when your operations for that additional insured are completed.", score: 88, verified: false, type: 'textarea' },
        { name: 'Premium', value: '$ 12,500.00', score: 45, verified: false, type: 'text' },
    ]
  },
  {
    id: 'ext-3',
    name: 'Claim_History_Report_2023.xlsx',
    size: '12.5 MB',
    status: 'Processing',
    statusColor: 'blue',
    dictionaryId: 'cas-claims',
    dictName: 'Claims Audit Matrix',
    model: 'GPT-4-Vision',
    strategy: 'Pattern Matching',
    date: 'Oct 24, 2023 10:15',
    confidence: 0,
    hitl: false,
    fields: []
  },
  {
    id: 'ext-4',
    name: 'Renewal_Terms_Client_X.pdf',
    size: '840 KB',
    status: 'Completed',
    statusColor: 'emerald',
    dictionaryId: 'prop-policy',
    dictName: 'Renewal Summary v1',
    model: 'GPT-4-Turbo',
    strategy: 'LLM Reasoning Only',
    date: 'Oct 23, 2023 17:50',
    confidence: 96,
    hitl: false,
    fields: []
  },
  {
    id: 'ext-5',
    name: 'PDF_FCC_EN_Policy (1).pdf',
    size: '2.4 MB',
    status: 'Uploaded',
    statusColor: 'blue',
    dictionaryId: 'prop-policy',
    dictName: 'Japan_Policy_Test_V2',
    model: 'GPT 4o',
    strategy: 'Contextual Extraction - V2',
    date: 'Uploaded just now',
    confidence: 0,
    hitl: true,
    fields: []
  },
  {
    id: 'ext-6',
    name: 'Allianz_2024_0501_Fire_Policy.pdf',
    size: '1.8 MB',
    status: 'Uploaded',
    statusColor: 'blue',
    dictionaryId: 'prop-policy',
    dictName: 'Fire_Specialty_Dict',
    model: 'GPT 4o',
    strategy: 'Contextual Extraction - V2',
    date: 'Uploaded 1 min ago',
    confidence: 0,
    hitl: false,
    fields: []
  }
];

export function DataProvider({ children }) {
  const [dictionaries, setDictionaries] = useState(() => {
    const saved = localStorage.getItem('marsh_dictionaries');
    return saved ? JSON.parse(saved) : initialDictionaries;
  });

  const [extractions, setExtractions] = useState(() => {
    const saved = localStorage.getItem('marsh_extractions');
    return saved ? JSON.parse(saved) : initialExtractions;
  });

  useEffect(() => {
    localStorage.setItem('marsh_dictionaries', JSON.stringify(dictionaries));
  }, [dictionaries]);

  useEffect(() => {
    localStorage.setItem('marsh_extractions', JSON.stringify(extractions));
  }, [extractions]);

  const addDictionary = (name) => {
    const newDict = {
      id: `dict-${Date.now()}`,
      name,
      version: '1.0',
      status: 'Draft',
      updatedBy: 'Current User',
      updatedAt: 'Just now',
      description: 'New dictionary description.',
      fields: []
    };
    setDictionaries([...dictionaries, newDict]);
    return newDict;
  };

  const addField = (dictId, field) => {
    setDictionaries(dictionaries.map(d => {
      if (d.id === dictId) {
        return {
          ...d,
          fields: [...d.fields, { ...field, id: `field-${Date.now()}` }]
        };
      }
      return d;
    }));
  };

  const deleteField = (dictId, fieldId) => {
    setDictionaries(dictionaries.map(d => {
      if (d.id === dictId) {
        return {
          ...d,
          fields: d.fields.filter(f => f.id !== fieldId)
        };
      }
      return d;
    }));
  };

  const updateExtraction = (id, updates) => {
    setExtractions(extractions.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const addExtraction = (extraction) => {
    setExtractions([...extractions, { ...extraction, id: `ext-${Date.now()}` }]);
  };

  return (
    <DataContext.Provider value={{
      dictionaries,
      extractions,
      addDictionary,
      addField,
      deleteField,
      updateExtraction,
      addExtraction
    }}>
      {children}
    </DataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
