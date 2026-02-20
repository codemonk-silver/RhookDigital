import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StoreState, Service, CaseStudy, ContactSubmission } from '../types';

// Helper to apply theme to document
const applyTheme = (theme: 'light' | 'dark') => {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      services: [],
      caseStudies: [],
      submissions: [],
      theme: 'light' as 'light' | 'dark',
      
      addService: (service: Service): void => {
        set({ services: [...get().services, service] });
      },
      
      updateService: (id: string, updatedService: Partial<Service>): void => {
        set({
          services: get().services.map((s: Service) => 
            s.id === id ? { ...s, ...updatedService } : s
          )
        });
      },
      
      deleteService: (id: string): void => {
        set({ services: get().services.filter((s: Service) => s.id !== id) });
      },
      
      addCaseStudy: (caseStudy: CaseStudy): void => {
        set({ caseStudies: [...get().caseStudies, caseStudy] });
      },
      
      updateCaseStudy: (id: string, updatedCaseStudy: Partial<CaseStudy>): void => {
        set({
          caseStudies: get().caseStudies.map((c: CaseStudy) => 
            c.id === id ? { ...c, ...updatedCaseStudy } : c
          )
        });
      },
      
      deleteCaseStudy: (id: string): void => {
        set({ caseStudies: get().caseStudies.filter((c: CaseStudy) => c.id !== id) });
      },
      
      addSubmission: (submission: ContactSubmission): void => {
        set({ submissions: [...get().submissions, submission] });
      },
      
      updateSubmissionStatus: (id: string, status: ContactSubmission['status']): void => {
        set({
          submissions: get().submissions.map((s: ContactSubmission) => 
            s.id === id ? { ...s, status } : s
          )
        });
      },
      
      toggleTheme: (): void => {
        const newTheme = get().theme === 'light' ? 'dark' : 'light';
        set({ theme: newTheme });
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
      }
    }),
    {
      name: 'agency-storage',
      partialize: (state) => ({ 
        submissions: state.submissions,
        services: state.services,
        caseStudies: state.caseStudies,
        theme: state.theme
      }),
      onRehydrateStorage: () => (state) => {
        // Apply theme when store is rehydrated from localStorage
        if (state?.theme) {
          applyTheme(state.theme);
        }
      }
    }
  )
);

// Initialize theme on load
const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  applyTheme('dark');
}