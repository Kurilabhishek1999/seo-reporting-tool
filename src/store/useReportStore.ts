import { create } from 'zustand';

interface ReportStore {
  report: any;
  setReport: (report: any) => void;
  updateData: (key: string, value: any) => void;
  addKeyword: () => void;
  updateKeyword: (index: number, key: string, value: any) => void;
  removeKeyword: (index: number) => void;
  addPage: () => void;
  updatePage: (index: number, key: string, value: any) => void;
  removePage: (index: number) => void;
}

export const useReportStore = create<ReportStore>((set) => ({
  report: null,
  setReport: (report) => set({ report }),
  
  updateData: (key, value) => set((state) => {
    if (!state.report) return state;
    return {
      report: {
        ...state.report,
        data: {
          ...state.report.data,
          [key]: value
        }
      }
    };
  }),

  addKeyword: () => set((state) => {
    if (!state.report) return state;
    const keywords = [...(state.report.data?.keywords || []), { keyword: "", position: 0, change: 0, volume: 0 }];
    return { report: { ...state.report, data: { ...state.report.data, keywords } } };
  }),

  updateKeyword: (index, key, value) => set((state) => {
    if (!state.report) return state;
    const keywords = [...(state.report.data.keywords || [])];
    keywords[index] = { ...keywords[index], [key]: value };
    return { report: { ...state.report, data: { ...state.report.data, keywords } } };
  }),

  removeKeyword: (index) => set((state) => {
    if (!state.report) return state;
    const keywords = [...(state.report.data.keywords || [])];
    keywords.splice(index, 1);
    return { report: { ...state.report, data: { ...state.report.data, keywords } } };
  }),

  addPage: () => set((state) => {
    if (!state.report) return state;
    const pages = [...(state.report.data?.pages || []), { url: "", clicks: 0, impressions: 0 }];
    return { report: { ...state.report, data: { ...state.report.data, pages } } };
  }),

  updatePage: (index, key, value) => set((state) => {
    if (!state.report) return state;
    const pages = [...(state.report.data.pages || [])];
    pages[index] = { ...pages[index], [key]: value };
    return { report: { ...state.report, data: { ...state.report.data, pages } } };
  }),

  removePage: (index) => set((state) => {
    if (!state.report) return state;
    const pages = [...(state.report.data.pages || [])];
    pages.splice(index, 1);
    return { report: { ...state.report, data: { ...state.report.data, pages } } };
  }),
}));
