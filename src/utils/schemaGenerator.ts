import { FormField, FormDefinition } from '../types/formBuilder';

export interface DatabaseColumn {
  name: string;
  type: 'TEXT' | 'INTEGER' | 'REAL' | 'BOOLEAN' | 'DATE' | 'JSON';
  nullable: boolean;
  defaultValue?: any;
  constraints?: string[];
}

export interface DatabaseSchema {
  tableName: string;
  columns: DatabaseColumn[];
  indexes?: string[];
}

export const generateDatabaseSchema = (form: FormDefinition): DatabaseSchema => {
  const tableName = `form_${form.id.replace(/-/g, '_')}`;
  
  const columns: DatabaseColumn[] = [
    // システム列
    {
      name: 'id',
      type: 'TEXT',
      nullable: false,
      constraints: ['PRIMARY KEY']
    },
    {
      name: 'created_at',
      type: 'DATE',
      nullable: false,
      defaultValue: 'CURRENT_TIMESTAMP'
    },
    {
      name: 'updated_at',
      type: 'DATE',
      nullable: false,
      defaultValue: 'CURRENT_TIMESTAMP'
    },
    {
      name: 'user_id',
      type: 'TEXT',
      nullable: true
    }
  ];

  // フォームフィールドから列を生成
  form.fields.forEach(field => {
    const column = fieldToColumn(field);
    if (column) {
      columns.push(column);
    }
  });

  return {
    tableName,
    columns,
    indexes: ['CREATE INDEX idx_' + tableName + '_created_at ON ' + tableName + '(created_at)']
  };
};

const fieldToColumn = (field: FormField): DatabaseColumn | null => {
  const columnName = field.id.replace(/-/g, '_');
  
  switch (field.type) {
    case 'text':
    case 'textarea':
    case 'email':
      return {
        name: columnName,
        type: 'TEXT',
        nullable: !field.required
      };
      
    case 'number':
      return {
        name: columnName,
        type: field.validation?.min !== undefined && field.validation.min % 1 === 0 ? 'INTEGER' : 'REAL',
        nullable: !field.required
      };
      
    case 'date':
      return {
        name: columnName,
        type: 'DATE',
        nullable: !field.required
      };
      
    case 'select':
    case 'radio':
      return {
        name: columnName,
        type: 'TEXT',
        nullable: !field.required,
        constraints: field.options ? [`CHECK (${columnName} IN (${field.options.map(opt => `'${opt.value}'`).join(', ')}))`] : undefined
      };
      
    case 'checkbox':
      return {
        name: columnName,
        type: 'JSON',
        nullable: !field.required
      };
      
    case 'file':
      return {
        name: columnName,
        type: 'TEXT', // ファイルパスを保存
        nullable: !field.required
      };
      
    default:
      return null;
  }
};

export const generateSQLCreateTable = (schema: DatabaseSchema): string => {
  const columnDefinitions = schema.columns.map(column => {
    let definition = `${column.name} ${column.type}`;
    
    if (!column.nullable) {
      definition += ' NOT NULL';
    }
    
    if (column.defaultValue) {
      definition += ` DEFAULT ${column.defaultValue}`;
    }
    
    if (column.constraints) {
      definition += ' ' + column.constraints.join(' ');
    }
    
    return definition;
  });

  return `CREATE TABLE ${schema.tableName} (\n  ${columnDefinitions.join(',\n  ')}\n);`;
};

export const generateValidationSchema = (form: FormDefinition) => {
  const validationRules: Record<string, any> = {};
  
  form.fields.forEach(field => {
    const rules: any = {};
    
    if (field.required) {
      rules.required = '必須項目です';
    }
    
    switch (field.type) {
      case 'email':
        rules.pattern = {
          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
          message: '有効なメールアドレスを入力してください'
        };
        break;
        
      case 'number':
        if (field.validation?.min !== undefined) {
          rules.min = {
            value: field.validation.min,
            message: `${field.validation.min}以上の値を入力してください`
          };
        }
        if (field.validation?.max !== undefined) {
          rules.max = {
            value: field.validation.max,
            message: `${field.validation.max}以下の値を入力してください`
          };
        }
        break;
    }
    
    if (Object.keys(rules).length > 0) {
      validationRules[field.id] = rules;
    }
  });
  
  return validationRules;
};