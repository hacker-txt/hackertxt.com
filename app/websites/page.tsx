"use client"

import { useState } from 'react';
import { ExternalLink, FileText, Plus } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { submissionLimits, type WebsiteSubmission } from '@/lib/website-submission';

interface Website {
  name: string;
  url: string;
  hackerTxtUrl: string;
  description: string;
}

// This would typically come from a database
const initialWebsites: Website[] = [
  {
    name: "Ulties Software",
    url: "https://ulties.com",
    hackerTxtUrl: "https://ulties.com/hacker.txt",
    description: "Development house specializing in secure software solutions with comprehensive security testing guidelines"
  },
  {
    name: "Webman",
    url: "https://webman.io",
    hackerTxtUrl: "https://webman.io/hacker.txt",
    description: "Personal portfolio and blog featuring insights on development and cyber security topics"
  }
];

export default function WebsitesPage() {
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newWebsite, setNewWebsite] = useState<WebsiteSubmission>({
    name: '',
    url: '',
    hackerTxtUrl: '',
    description: '',
    contactName: '',
    contactEmail: '',
    leaveBlank: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submit-website', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newWebsite),
      });

      if (response.status === 400 || response.status === 429) {
        const { error } = await response.json();
        toast.error(error);
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to submit website');
      }

      toast.success('Website submitted successfully!');
      setShowSubmitForm(false);
      setNewWebsite({
        name: '',
        url: '',
        hackerTxtUrl: '',
        description: '',
        contactName: '',
        contactEmail: '',
        leaveBlank: ''
      });
    } catch (error) {
      toast.error('Failed to submit website. Please try again.');
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-5 justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Websites Using hacker.txt</h1>
          <button
            aria-expanded={showSubmitForm}
            onClick={() => setShowSubmitForm(!showSubmitForm)}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg hover:bg-blue-200 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Website
          </button>
        </div>

        {showSubmitForm && (
          <form onSubmit={handleSubmit} className="mb-12 p-6 border border-blue-400/40 rounded-lg bg-slate-950/60">
            <h2 className="text-2xl font-bold text-blue-100 mb-6">Submit Your Website</h2>
            <div className="space-y-6">
              {/* Website Details Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-100">Website Details</h3>
                <div>
                  <label htmlFor="name" className="block text-sm text-blue-100 mb-1">Website Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                    id="name"
                    maxLength={submissionLimits.name}
                    value={newWebsite.name}
                    onChange={(e) => setNewWebsite({ ...newWebsite, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="url" className="block text-sm text-blue-100 mb-1">Website URL</label>
                  <input
                    type="url"
                    required
                    className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                    id="url"
                    maxLength={submissionLimits.url}
                    value={newWebsite.url}
                    onChange={(e) => setNewWebsite({ ...newWebsite, url: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="hackerTxtUrl" className="block text-sm text-blue-100 mb-1">hacker.txt URL</label>
                  <input
                    type="url"
                    required
                    className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                    id="hackerTxtUrl"
                    maxLength={submissionLimits.hackerTxtUrl}
                    value={newWebsite.hackerTxtUrl}
                    onChange={(e) => setNewWebsite({ ...newWebsite, hackerTxtUrl: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="description" className="block text-sm text-blue-100 mb-1">Description</label>
                  <textarea
                    required
                    className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                    rows={3}
                    id="description"
                    maxLength={submissionLimits.description}
                    value={newWebsite.description}
                    onChange={(e) => setNewWebsite({ ...newWebsite, description: e.target.value })}
                  />
                </div>
              </div>

              {/* Contact Details Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-blue-100">Contact Details</h3>
                <div>
                  <label htmlFor="contactName" className="block text-sm text-blue-100 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                    id="contactName"
                    maxLength={submissionLimits.contactName}
                    value={newWebsite.contactName}
                    onChange={(e) => setNewWebsite({ ...newWebsite, contactName: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="contactEmail" className="block text-sm text-blue-100 mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                    id="contactEmail"
                    maxLength={submissionLimits.contactEmail}
                    value={newWebsite.contactEmail}
                    onChange={(e) => setNewWebsite({ ...newWebsite, contactEmail: e.target.value })}
                  />
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="leaveBlank">Leave this field blank</label>
                <input
                  type="text"
                  id="leaveBlank"
                  tabIndex={-1}
                  autoComplete="off"
                  value={newWebsite.leaveBlank}
                  onChange={(e) => setNewWebsite({ ...newWebsite, leaveBlank: e.target.value })}
                />
              </div>

              <p className="text-sm text-blue-200">
                We receive these details, including your name and email, through Discord. See our{' '}
                <Link href="/privacy" className="underline">privacy policy</Link>.
              </p>

              <div className="flex justify-end gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitForm(false)}
                  className="px-4 py-2 border border-blue-400/40 rounded-lg text-blue-100 hover:bg-blue-900/20"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-white text-black rounded-lg hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="grid gap-6">
          {initialWebsites.map((website, index) => (
            <div
              key={index}
              className="p-6 border border-blue-400/40 rounded-lg bg-slate-950/60 space-y-4"
            >
              <div className="flex flex-wrap gap-3 justify-between items-start">
                <h2 className="text-2xl font-bold text-blue-100">{website.name}</h2>
                <div className="flex gap-3 shrink-0">
                  <Link
                    href={website.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-white hover:text-blue-100"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Website
                  </Link>
                  <Link
                    href={website.hackerTxtUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-white hover:text-blue-100"
                  >
                    <FileText className="w-4 h-4" />
                    hacker.txt
                  </Link>
                </div>
              </div>
              <p className="text-slate-100/80">{website.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}