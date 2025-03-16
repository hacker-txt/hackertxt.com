"use client"

import { useState } from 'react';
import { ExternalLink, FileText, Plus } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface Website {
  name: string;
  url: string;
  hackerTxtUrl: string;
  description: string;
}

interface WebsiteSubmission extends Website {
  contactName: string;
  contactEmail: string;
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
    contactEmail: ''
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
        contactEmail: ''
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-emerald-500">Websites Using hacker.txt</h1>
          <button
            onClick={() => setShowSubmitForm(!showSubmitForm)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-black rounded-lg hover:bg-emerald-500 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Website
          </button>
        </div>

        {showSubmitForm && (
          <form onSubmit={handleSubmit} className="mb-12 p-6 border border-emerald-900 rounded-lg bg-black/50">
            <h2 className="text-2xl font-bold text-emerald-400 mb-6">Submit Your Website</h2>
            <div className="space-y-6">
              {/* Website Details Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-emerald-400">Website Details</h3>
                <div>
                  <label className="block text-sm text-emerald-400 mb-1">Website Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-black border border-emerald-900 rounded-lg p-2 text-emerald-300"
                    value={newWebsite.name}
                    onChange={(e) => setNewWebsite({ ...newWebsite, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm text-emerald-400 mb-1">Website URL</label>
                  <input
                    type="url"
                    required
                    className="w-full bg-black border border-emerald-900 rounded-lg p-2 text-emerald-300"
                    value={newWebsite.url}
                    onChange={(e) => setNewWebsite({ ...newWebsite, url: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm text-emerald-400 mb-1">hacker.txt URL</label>
                  <input
                    type="url"
                    required
                    className="w-full bg-black border border-emerald-900 rounded-lg p-2 text-emerald-300"
                    value={newWebsite.hackerTxtUrl}
                    onChange={(e) => setNewWebsite({ ...newWebsite, hackerTxtUrl: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm text-emerald-400 mb-1">Description</label>
                  <textarea
                    required
                    className="w-full bg-black border border-emerald-900 rounded-lg p-2 text-emerald-300"
                    rows={3}
                    value={newWebsite.description}
                    onChange={(e) => setNewWebsite({ ...newWebsite, description: e.target.value })}
                  />
                </div>
              </div>

              {/* Contact Details Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-emerald-400">Contact Details</h3>
                <div>
                  <label className="block text-sm text-emerald-400 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-black border border-emerald-900 rounded-lg p-2 text-emerald-300"
                    value={newWebsite.contactName}
                    onChange={(e) => setNewWebsite({ ...newWebsite, contactName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm text-emerald-400 mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-black border border-emerald-900 rounded-lg p-2 text-emerald-300"
                    value={newWebsite.contactEmail}
                    onChange={(e) => setNewWebsite({ ...newWebsite, contactEmail: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitForm(false)}
                  className="px-4 py-2 border border-emerald-900 rounded-lg text-emerald-400 hover:bg-emerald-900/20"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-black rounded-lg hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
              className="p-6 border border-emerald-900 rounded-lg bg-black/50 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-bold text-emerald-400">{website.name}</h2>
                <div className="flex gap-3">
                  <Link
                    href={website.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-emerald-500 hover:text-emerald-400"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Website
                  </Link>
                  <Link
                    href={website.hackerTxtUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-emerald-500 hover:text-emerald-400"
                  >
                    <FileText className="w-4 h-4" />
                    hacker.txt
                  </Link>
                </div>
              </div>
              <p className="text-emerald-300/80">{website.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}