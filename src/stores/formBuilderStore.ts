import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { FormField, FormDefinition, FieldType } from '../types/formBuilder';
import { FormStorageService } from '../services/formStorage';

interface FormBuilderState {
  currentForm: FormDefinition | null;
  fields: FormField[];
  selectedField: FormField | null;
  savedForms: FormDefinition[];
  
  // Actions
  createNewForm: (name: string, description?: string) => void;
  loadForm: (formId: string) => void;
  saveCurrentForm: () => void;
  loadSavedForms: () => void;
  addField: (fieldType: FieldType) => void;
  updateField: (fieldId: string, updates: Partial<FormField>) => void;
  deleteField: (fieldId: string) => void;
  moveField: (dragIndex: number, hoverIndex: number) => void;
  selectField: (field: FormField | null) => void;
  reorderFields: (fields: FormField[]) => void;
  groupFieldsInRow: (fieldIds: string[]) => void;
  ungroupField: (fieldId: string) => void;
}

export const useFormBuilderStore = create<FormBuilderState>((set, get) => ({
  currentForm: null,
  fields: [],
  selectedField: null,
  savedForms: [],

  createNewForm: (name: string, description?: string) => {
    const newForm: FormDefinition = {
      id: uuidv4(),
      name,
      description,
      fields: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    set({
      currentForm: newForm,
      fields: [],
      selectedField: null,
    });
  },

  addField: (fieldType: FieldType) => {
    const { fields } = get();
    const newField: FormField = {
      id: uuidv4(),
      type: fieldType,
      label: `${fieldType}フィールド`,
      required: false,
      order: fields.length,
      layout: {
        width: 12, // デフォルトは全幅
      },
    };

    const updatedFields = [...fields, newField];
    
    set({
      fields: updatedFields,
      selectedField: newField,
    });
  },

  updateField: (fieldId: string, updates: Partial<FormField>) => {
    const { fields, currentForm } = get();
    const updatedFields = fields.map(field =>
      field.id === fieldId ? { ...field, ...updates } : field
    );

    set({
      fields: updatedFields,
      currentForm: currentForm ? {
        ...currentForm,
        fields: updatedFields,
        updated_at: new Date().toISOString(),
      } : null,
    });
  },

  deleteField: (fieldId: string) => {
    const { fields } = get();
    const updatedFields = fields.filter(field => field.id !== fieldId);
    
    set({
      fields: updatedFields,
      selectedField: null,
    });
  },

  moveField: (dragIndex: number, hoverIndex: number) => {
    const { fields } = get();
    const dragField = fields[dragIndex];
    const newFields = [...fields];
    
    newFields.splice(dragIndex, 1);
    newFields.splice(hoverIndex, 0, dragField);
    
    // Update order property
    const reorderedFields = newFields.map((field, index) => ({
      ...field,
      order: index,
    }));

    set({ fields: reorderedFields });
  },

  selectField: (field: FormField | null) => {
    set({ selectedField: field });
  },

  reorderFields: (fields: FormField[]) => {
    set({ fields });
  },

  loadForm: (formId: string) => {
    const form = FormStorageService.getForm(formId);
    if (form) {
      set({
        currentForm: form,
        fields: form.fields,
        selectedField: null,
      });
    }
  },

  saveCurrentForm: () => {
    const { currentForm, fields } = get();
    if (currentForm) {
      const updatedForm = {
        ...currentForm,
        fields,
        updated_at: new Date().toISOString(),
      };
      FormStorageService.saveForm(updatedForm);
      set({ currentForm: updatedForm });
    }
  },

  loadSavedForms: () => {
    const forms = FormStorageService.getAllForms();
    set({ savedForms: forms });
  },

  groupFieldsInRow: (fieldIds: string[]) => {
    const { fields } = get();
    const rowId = uuidv4();
    const widthPerField = Math.floor(12 / fieldIds.length);
    
    const updatedFields = fields.map(field => {
      if (fieldIds.includes(field.id)) {
        return {
          ...field,
          layout: {
            ...field.layout,
            width: widthPerField,
            rowId,
          },
        };
      }
      return field;
    });

    set({ fields: updatedFields });
  },

  ungroupField: (fieldId: string) => {
    const { fields } = get();
    const updatedFields = fields.map(field => {
      if (field.id === fieldId) {
        return {
          ...field,
          layout: {
            ...field.layout,
            width: 12,
            rowId: undefined,
          },
        };
      }
      return field;
    });

    set({ fields: updatedFields });
  },
}));