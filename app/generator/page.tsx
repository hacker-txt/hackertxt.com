"use client"

import { useState, useEffect } from 'react';
import { useConfirmation, PolicyPreview } from '@/components/motion-feedback';
import { toast } from 'sonner';
import { Copy, Download, Plus, Trash2, Upload } from 'lucide-react';
import generatorSchema from '@/lib/generator-schema.json';
import { policyFile, reportingError, ruleError } from '@/lib/policy';
import { parseHackerTxt, PolicyImportError, type HackerTxtConfig } from '@/lib/parser';

interface Field {
  name: string;
  label: string;
  type: string;
  options?: string[];
  default?: any;
  placeholder?: string;
  description?: string;
  categories?: Array<{
    name: string;
    types: string[];
  }>;
  ruleTemplate?: Record<string, any>;
}

interface Section {
  title: string;
  fields: Field[];
}

interface DomainRule {
  domains: string;
  allowPentesting?: string;
  testingTypesConfig: Record<string, string>;
  testingWindow?: string;
}

export default function Generator() {
  const copied = useConfirmation();
  const downloaded = useConfirmation();
  const [timestamp, setTimestamp] = useState('');
  useEffect(() => setTimestamp(new Date().toISOString()), []);
  const [formData, setFormData] = useState(() => {
    const initialData: Record<string, any> = {};
    generatorSchema.sections.forEach(section => {
      section.fields.forEach(field => {
        if ('default' in field && field.default !== undefined) {
          initialData[field.name] = field.default;
        }
      });
    });
    return initialData;
  });

  const handleFieldChange = (name: string, value: any) => {
    setTimestamp(new Date().toISOString());
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addDomainRule = () => {
    setTimestamp(new Date().toISOString());

    // Safe check to avoid undefined field access
    const domainRulesSection = generatorSchema.sections.find(
      (s) => s.title === "Domain-Specific Rules"
    );

    const template =
      domainRulesSection &&
      domainRulesSection.fields.length > 0 &&
      "ruleTemplate" in domainRulesSection.fields[0]
        ? (domainRulesSection.fields[0] as Field).ruleTemplate
        : null;

    if (template) {
      setFormData((prev) => ({
        ...prev,
        domainRules: [...(prev.domainRules || []), { ...template }],
      }));
    } else {
      console.error("ruleTemplate is missing or fields[0] is undefined");
    }
  };

  const updateDomainRule = (index: number, field: string, value: any) => {
    setTimestamp(new Date().toISOString());
    setFormData(prev => {
      const rules = [...(prev.domainRules || [])];
      rules[index] = { ...rules[index], [field]: value };
      return { ...prev, domainRules: rules };
    });
  };

  const removeDomainRule = (index: number) => {
    setTimestamp(new Date().toISOString());
    setFormData(prev => ({
      ...prev,
      domainRules: prev.domainRules.filter((_: any, i: number) => i !== index)
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Let the same file be chosen again after it is edited.
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const config = parseHackerTxt(content);
        setFormData(config);
        setTimestamp(new Date().toISOString());
        toast.success('File imported');
      } catch (error) {
        toast.error(error instanceof PolicyImportError ? error.message : 'Invalid hacker.txt file format');
      }
    };
    reader.onerror = () => toast.error('The file could not be read.');
    reader.readAsText(file);
  };

  const exportError = reportingError(formData.securityContact, formData.responsibleDisclosure, formData.bugBounty)
    || ruleError(formData.domainRules);

  const generateHackerTxt = () => {
    const lines = [
      '# hacker.txt - Security Testing Guidelines',
      '# https://hackertxt.com',
      '#',
      '# This file defines the security testing boundaries for this website.',
      '# It specifies what types of security testing are allowed, when they can be performed,',
      '# and how to responsibly disclose any findings.',
      '#',
      '# Reference: https://hackertxt.com/docs/directives',
      '#',
      `# Generated at ${timestamp}\n`
    ];

    lines.push(...policyFile(formData as HackerTxtConfig));

    return lines.join('\n');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateHackerTxt());
      copied.confirm();
      toast.success('File copied');
    } catch {
      toast.error('Copy the preview manually.');
    }
  };

  const downloadFile = () => {
    const blob = new Blob([generateHackerTxt()], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hacker.txt';
    a.click();
    downloaded.confirm();
    toast.success('Download started');
    window.URL.revokeObjectURL(url);
  };

  const renderTestingTypesMatrix = (field: Field, config: Record<string, string>, onChange: (value: Record<string, string>) => void, labelPrefix = '') => {
    const known = field.categories?.flatMap(category => category.types) ?? [];
    const other = Object.keys(config).filter(type => !known.includes(type));
    const categories = [...(field.categories ?? []), ...(other.length ? [{ name: 'Other', types: other }] : [])];

    return (
      <div className="space-y-6">
        {categories.map(category => (
          <div key={category.name} className="space-y-3">
            <h4 className="font-medium text-blue-100">{category.name}</h4>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {category.types.map(type => (
                <div key={type} className="flex items-center gap-3">
                  <span className="text-slate-100 flex-1">{type}</span>
                  <select
                    className="bg-slate-950 border border-blue-400/40 rounded-lg p-1.5 text-slate-100 text-sm"
                    aria-label={labelPrefix + type}
                    value={config[type] || 'undefined'}
                    onChange={(e) => {
                      const newConfig = { ...config };
                      if (e.target.value === 'undefined' && known.includes(type)) {
                        delete newConfig[type];
                      } else {
                        newConfig[type] = e.target.value;
                      }
                      onChange(newConfig);
                    }}
                  >
                    <option value="undefined">Undefined</option>
                    <option value="allowed">Allowed</option>
                    <option value="disallowed">Disallowed</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderField = (field: Field) => {
    switch (field.type) {
      case 'select':
        return (
          <select
            id={field.name}
            aria-describedby={field.description && `${field.name}-description`}
            className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
            value={formData[field.name] || ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
          >
            {field.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case 'testingTypesMatrix':
        return renderTestingTypesMatrix(
          field,
          formData[field.name] || {},
          (value) => handleFieldChange(field.name, value)
        );

      case 'domainRules':
        return (
          <div className="space-y-4">
            {formData.domainRules?.map((rule: DomainRule, index: number) => (
              <div key={index} className="reveal-field border border-blue-400/40 rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-start">
                  <h4 className="text-lg font-semibold text-blue-100">Domain Rule {index + 1}</h4>
                  <button
                    aria-label={`Remove domain rule ${index+1}`}
                    onClick={() => removeDomainRule(index)}
                    className="text-red-500 hover:text-red-400"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor={`rule-${index}-domains`} className="block text-sm text-blue-100 mb-1">Domains</label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                      id={`rule-${index}-domains`}
                      aria-label={`Domain rule ${index+1} domains`}
                      value={rule.domains}
                      onChange={(e) => updateDomainRule(index, 'domains', e.target.value)}
                      placeholder="api.example.com, admin.example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor={`rule-${index}-allowPentesting`} className="block text-sm text-blue-100 mb-1">Allow Pentesting</label>
                    <select
                      className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                      id={`rule-${index}-allowPentesting`}
                      aria-label={`Domain rule ${index+1} allowPentesting`}
                      value={rule.allowPentesting ?? ''}
                      onChange={(e) => updateDomainRule(index, 'allowPentesting', e.target.value || undefined)}
                    >
                      <option value="">Same as global</option>
                      <option value="yes">yes</option>
                      <option value="no">no</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`rule-${index}-testingWindow`} className="block text-sm text-blue-100 mb-1">Testing Window</label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
                      id={`rule-${index}-testingWindow`}
                      aria-label={`Domain rule ${index+1} testingWindow`}
                      value={rule.testingWindow ?? ''}
                      onChange={(e) => updateDomainRule(index, 'testingWindow', e.target.value)}
                      placeholder="Same as global"
                    />
                  </div>

                  <div>
                    <p className="block text-sm text-blue-100 mb-1">Testing Types</p>
                    {renderTestingTypesMatrix(
                      generatorSchema.sections.find(s => s.title === "Testing Types")?.fields[0] as Field,
                      rule.testingTypesConfig || {},
                      (value) => updateDomainRule(index, 'testingTypesConfig', value),
                      `Domain rule ${index+1} `
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            <button
              onClick={addDomainRule}
              className="flex items-center gap-2 px-4 py-2 border border-blue-400/40 rounded-lg text-blue-100 hover:bg-blue-900/20"
            >
              <Plus className="w-4 h-4" />
              Add Domain Rule
            </button>
          </div>
        );

      case 'textarea':
        return (
          <textarea
            id={field.name}
            aria-describedby={field.description && `${field.name}-description`}
            className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
            value={formData[field.name] || ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            rows={3}
          />
        );

      default:
        return (
          <input
            type={field.name === 'responsibleDisclosure' ? 'text' : field.type}
            inputMode={field.name === 'responsibleDisclosure' ? 'numeric' : undefined}
            required={field.name === 'securityContact'}
            id={field.name}
            aria-describedby={field.description && `${field.name}-description`}
            className="w-full bg-slate-950 border border-blue-400/40 rounded-lg p-2 text-slate-100"
            value={formData[field.name] || ''}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
          />
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-wrap gap-5 justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-white">hacker.txt Generator</h1>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 px-4 py-2 border border-blue-400/40 rounded-lg text-blue-100 hover:bg-blue-900/20 cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-[#78c8ff]">
            <Upload className="w-4 h-4" />
            Import hacker.txt
            <input
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>
        </div>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-8 min-w-0">
          {generatorSchema.sections.map((section) => {
            const fields = section.fields.filter(field =>
              formData.allowPentesting === 'yes' || formData.domainRules?.length > 0 || ['allowPentesting', 'securityContact', 'responsibleDisclosure', 'legalNotice', 'bugBounty'].includes(field.name)
            );
            if (!fields.length) return null;

            return (
              <div key={section.title} className="space-y-6 panel p-6 reveal-field">
                <h2 className="text-2xl font-bold text-blue-100">{section.title}</h2>
                {fields.map(field => (
                  <div key={field.name}>
                    <div className="text-blue-100 mb-2">
                      {['testingTypesMatrix', 'domainRules'].includes(field.type)
                        ? field.label
                        : <label htmlFor={field.name}>{field.label}</label>}
                      {field.description && (
                        <span id={`${field.name}-description`} className="block text-sm text-blue-200 mt-1">
                          {field.description}
                        </span>
                      )}
                    </div>
                    {renderField(field)}
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <div className="panel p-6 min-w-0 self-start lg:sticky lg:top-8 lg:max-h-[90vh] overflow-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-blue-100 font-bold">Live preview</h3>
            <div className="space-x-2">
              <button
                disabled={!!exportError}
                onClick={copyToClipboard}
                className="p-2 rounded-lg border border-blue-400/40 hover:bg-blue-900/20 disabled:opacity-40 disabled:cursor-not-allowed"
                title="Copy to clipboard"
              >
                {copied.icon || <Copy className="w-5 h-5" />}
              </button>
              <button
                disabled={!!exportError}
                onClick={downloadFile}
                className="p-2 rounded-lg border border-blue-400/40 hover:bg-blue-900/20 disabled:opacity-40 disabled:cursor-not-allowed"
                title="Download file"
              >
                {downloaded.icon || <Download className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <p role="status" className="text-sm text-blue-200 mb-3">{exportError}</p>
          <pre className="text-sm text-slate-100/90 overflow-x-auto whitespace-pre-wrap">
            <code><PolicyPreview value={generateHackerTxt()}/></code>
          </pre>
        </div>
      </div>
    </div>
  );
}