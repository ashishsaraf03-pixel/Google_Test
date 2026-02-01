import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Marsh DocIngest Prototypes</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Select a screen to view the implementation.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/dictionary" className="block group">
            <Card className="h-full hover:shadow-md transition-shadow group-hover:border-accent">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary dark:text-blue-400">
                        <Icon name="description" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Dictionary Management</h3>
                        <p className="text-sm text-slate-500">Screen 1</p>
                    </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Manage data dictionaries, schema fields, and definitions.
                </p>
            </Card>
          </Link>

          <Link to="/config" className="block group">
            <Card className="h-full hover:shadow-md transition-shadow group-hover:border-accent">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400">
                        <Icon name="tune" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Extraction Config</h3>
                        <p className="text-sm text-slate-500">Screen 2</p>
                    </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Configure extraction parameters, strategies, and AI models for documents.
                </p>
            </Card>
          </Link>

          <Link to="/dashboard" className="block group">
            <Card className="h-full hover:shadow-md transition-shadow group-hover:border-accent">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
                        <Icon name="dashboard" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Dashboard</h3>
                        <p className="text-sm text-slate-500">Screen 3</p>
                    </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Overview of extraction performance, recent documents, and stats.
                </p>
            </Card>
          </Link>

          <Link to="/review" className="block group">
            <Card className="h-full hover:shadow-md transition-shadow group-hover:border-accent">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400">
                        <Icon name="Rate_Review" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Review Interface</h3>
                        <p className="text-sm text-slate-500">Screen 4</p>
                    </div>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Split-screen interface for verifying extracted data against the document.
                </p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
