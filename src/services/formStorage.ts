import { FormDefinition, FormSubmission } from '../types/formBuilder';

const FORMS_STORAGE_KEY = 'nocode_forms';
const SUBMISSIONS_STORAGE_KEY = 'nocode_submissions';

export class FormStorageService {
  // フォーム定義の保存
  static saveForm(form: FormDefinition): void {
    const forms = this.getAllForms();
    const existingIndex = forms.findIndex(f => f.id === form.id);
    
    if (existingIndex >= 0) {
      forms[existingIndex] = { ...form, updated_at: new Date().toISOString() };
    } else {
      forms.push(form);
    }
    
    localStorage.setItem(FORMS_STORAGE_KEY, JSON.stringify(forms));
  }

  // 全フォーム取得
  static getAllForms(): FormDefinition[] {
    const stored = localStorage.getItem(FORMS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  // 特定フォーム取得
  static getForm(formId: string): FormDefinition | null {
    const forms = this.getAllForms();
    return forms.find(f => f.id === formId) || null;
  }

  // フォーム削除
  static deleteForm(formId: string): void {
    const forms = this.getAllForms().filter(f => f.id !== formId);
    localStorage.setItem(FORMS_STORAGE_KEY, JSON.stringify(forms));
    
    // 関連する投稿データも削除
    this.deleteFormSubmissions(formId);
  }

  // フォーム投稿データの保存
  static saveSubmission(submission: FormSubmission): void {
    const submissions = this.getAllSubmissions();
    submissions.push(submission);
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(submissions));
  }

  // 特定フォームの投稿データ取得
  static getFormSubmissions(formId: string): FormSubmission[] {
    const submissions = this.getAllSubmissions();
    return submissions.filter(s => s.form_id === formId);
  }

  // 全投稿データ取得
  static getAllSubmissions(): FormSubmission[] {
    const stored = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  // 特定フォームの投稿データ削除
  static deleteFormSubmissions(formId: string): void {
    const submissions = this.getAllSubmissions().filter(s => s.form_id !== formId);
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(submissions));
  }

  // 特定投稿データ削除
  static deleteSubmission(submissionId: string): void {
    const submissions = this.getAllSubmissions().filter(s => s.id !== submissionId);
    localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(submissions));
  }

  // データエクスポート
  static exportFormData(formId: string): { form: FormDefinition | null; submissions: FormSubmission[] } {
    return {
      form: this.getForm(formId),
      submissions: this.getFormSubmissions(formId)
    };
  }

  // データインポート
  static importFormData(data: { form: FormDefinition; submissions: FormSubmission[] }): void {
    this.saveForm(data.form);
    data.submissions.forEach(submission => {
      this.saveSubmission(submission);
    });
  }

  // CSVエクスポート
  static exportToCSV(formId: string): string {
    const form = this.getForm(formId);
    const submissions = this.getFormSubmissions(formId);
    
    if (!form || submissions.length === 0) {
      return '';
    }

    // ヘッダー行
    const headers = ['投稿ID', '投稿日時', ...form.fields.map(f => f.label)];
    
    // データ行
    const rows = submissions.map(submission => {
      const row = [
        submission.id,
        new Date(submission.submitted_at).toLocaleString('ja-JP')
      ];
      
      form.fields.forEach(field => {
        const value = submission.data[field.id];
        if (Array.isArray(value)) {
          row.push(value.join(', '));
        } else {
          row.push(value || '');
        }
      });
      
      return row;
    });

    // CSV形式に変換
    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    return csvContent;
  }
}