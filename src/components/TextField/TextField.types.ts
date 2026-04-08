import { ReactNode, ChangeEvent, Ref } from 'react';

export interface TextFieldProps {
  /** Label text */
  label?: ReactNode;
  
  /** Current value */
  value?: string;
  
  /** Change handler */
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  
  /** Error state */
  error?: boolean;
  
  /** Helper text below input */
  helperText?: ReactNode;
  
  /** Disable input */
  disabled?: boolean;
  
  /** Take full width */
  fullWidth?: boolean;
  
  /** HTML input type */
  type?: 'text' | 'email' | 'password' | 'number';
  
  /** Placeholder text */
  placeholder?: string;
  
  /** CSS class */
  className?: string;
}

export interface TextFieldRef {
  focus: () => void;
  blur: () => void;
  getValue: () => string;
}