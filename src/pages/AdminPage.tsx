import React, { useState } from 'react';
import { Plus, Edit, Trash, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Service, CaseStudy, ContactSubmission, ServiceCategory } from '../types';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'services' | 'case-studies' | 'submissions'>('services');
  const [isEditing, setIsEditing] = useState(false);
  const [editType, setEditType] = useState<'service' | 'case-study'>('service');
  const [currentItem, setCurrentItem] = useState<Partial<Service> | Partial<CaseStudy>>({});

  const { 
    services, caseStudies, submissions,
    addService, updateService, deleteService,
    addCaseStudy, updateCaseStudy, deleteCaseStudy,
    updateSubmissionStatus
  } = useStore();

  const handleSave = () => {
    if (editType === 'service') {
      const service = currentItem as Partial<Service>;
      if (service.id) {
        updateService(service.id, service);
      } else {
        addService({ ...service, id: Math.random().toString(36).substr(2, 9) } as Service);
      }
    } else {
      const caseStudy = currentItem as Partial<CaseStudy>;
      if (caseStudy.id) {
        updateCaseStudy(caseStudy.id, caseStudy);
      } else {
        addCaseStudy({ ...caseStudy, id: Math.random().toString(36).substr(2, 9) } as CaseStudy);
      }
    }
    setIsEditing(false);
    setCurrentItem({});
  };

  const getStatusIcon = (status: ContactSubmission['status']) => {
    switch (status) {
      case 'qualified': return <CheckCircle size={16} className="text-green-500" />;
      case 'closed': return <XCircle size={16} className="text-red-500" />;
      default: return <Clock size={16} className="text-yellow-500" />;
    }
  };

  // Helper to handle category change with proper typing
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ServiceCategory;
    setCurrentItem({...currentItem, category: value || undefined});
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200 dark:border-slate-800">
          {(['services', 'case-studies', 'submissions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium capitalize ${
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.replace('-', ' ')} ({tab === 'services' ? services.length : tab === 'case-studies' ? caseStudies.length : submissions.length})
            </button>
          ))}
        </div>

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Services</h2>
              <button
                onClick={() => { setEditType('service'); setCurrentItem({}); setIsEditing(true); }}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} /> Add Service
              </button>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Service</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Category</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 dark:text-slate-300">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {services.map((service) => (
                    <tr key={service.id}>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{service.title}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{service.category}</td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => { setEditType('service'); setCurrentItem(service); setIsEditing(true); }}
                          className="text-blue-600 hover:text-blue-700 mr-3"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => deleteService(service.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Case Studies Tab */}
        {activeTab === 'case-studies' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Case Studies</h2>
              <button
                onClick={() => { setEditType('case-study'); setCurrentItem({}); setIsEditing(true); }}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} /> Add Case Study
              </button>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Client</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Industry</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-300">Featured</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700 dark:text-slate-300">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {caseStudies.map((study) => (
                    <tr key={study.id}>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{study.clientName}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{study.industry}</td>
                      <td className="px-6 py-4">
                        {study.featured ? (
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 text-xs rounded-full">Yes</span>
                        ) : (
                          <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 text-xs rounded-full">No</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => { setEditType('case-study'); setCurrentItem(study); setIsEditing(true); }}
                          className="text-blue-600 hover:text-blue-700 mr-3"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => deleteCaseStudy(study.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Submissions Tab */}
        {activeTab === 'submissions' && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contact Submissions</h2>
            <div className="space-y-4">
              {submissions.map((submission) => (
                <div key={submission.id} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-lg text-slate-900 dark:text-white">{submission.fullName}</h4>
                        <span className="flex items-center gap-1 text-sm px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">
                          {getStatusIcon(submission.status)}
                          {submission.status}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">{submission.company} • {submission.email}</p>
                      <p className="text-sm text-slate-500 mt-1">Interested in: {submission.serviceInterest} • Budget: {submission.budgetRange}</p>
                      {submission.message && (
                        <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm italic">"{submission.message}"</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => updateSubmissionStatus(submission.id, 'qualified')}
                        className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200"
                      >
                        Qualify
                      </button>
                      <button 
                        onClick={() => updateSubmissionStatus(submission.id, 'contacted')}
                        className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200"
                      >
                        Contact
                      </button>
                      <button 
                        onClick={() => updateSubmissionStatus(submission.id, 'closed')}
                        className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {submissions.length === 0 && (
                <p className="text-center text-slate-500 py-12">No submissions yet.</p>
              )}
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {isEditing && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                {currentItem.id ? 'Edit' : 'New'} {editType === 'service' ? 'Service' : 'Case Study'}
              </h3>
              <div className="space-y-4">
                <input
                  placeholder="Name/Title"
                  value={(currentItem as any).title || (currentItem as any).clientName || ''}
                  onChange={(e) => setCurrentItem({...currentItem, [editType === 'service' ? 'title' : 'clientName']: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
                {editType === 'service' && (
                  <select
                    value={(currentItem as Service).category || ''}
                    onChange={handleCategoryChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    <option value="">Select Category</option>
                    <option value="SEO">SEO</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Paid Ads">Paid Ads</option>
                    <option value="Email Marketing">Email Marketing</option>
                    <option value="Branding">Branding</option>
                    <option value="Analytics">Analytics</option>
                  </select>
                )}
                <textarea
                  placeholder={editType === 'service' ? 'Short Description' : 'Problem'}
                  value={(currentItem as any).shortDescription || (currentItem as any).problem || ''}
                  onChange={(e) => setCurrentItem({...currentItem, [editType === 'service' ? 'shortDescription' : 'problem']: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white resize-none"
                  rows={3}
                />
                <div className="flex gap-4 pt-4">
                  <button onClick={handleSave} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">Save</button>
                  <button onClick={() => setIsEditing(false)} className="flex-1 border border-slate-300 dark:border-slate-700 py-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};