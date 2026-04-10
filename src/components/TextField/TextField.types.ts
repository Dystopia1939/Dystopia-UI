import { ReactNode, ChangeEvent, Ref } from 'react';


/** Props for the TextField component */
export interface TextFieldProps {
  /** Label for the text field */
  label?: ReactNode;
  /** Shrink label when input has not value or is not focused by default */
  shrinkLabel?: boolean;
  /** Visual variant of the text field */
  variant?: 'outlined' | 'filled' | 'standard';
  /** Current value */
  value?: string;
  /** Format the input value before displaying it */
  formatOnChange?: (value: string) => string;
  /** Change handler */
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  /** Validation properties */
  validation?: {
    /** Validation state */
    state: 'error' | 'success' | 'warning';
    /** Generic validation message */
    message?: ReactNode;
    /** Message when required validation fails */
    requiredError?: ReactNode;
    /** Message when pattern validation fails */
    patternError?: ReactNode;
  };
  /** Helper text below input */
  helperText?: ReactNode;
  /** Helper text properties */
  helperTextProps?: {
    /** Helper text color */
    color?: string;
    /** Show helper text only on focus */
    helperTextOnFocus?: boolean;
    /** CSS class for helper text */
    className?: string;
  };
  /** Disable the text field */
  disabled?: boolean;
  /** Make the text field read-only */
  readOnly?: boolean;
  /** Show clear button when input has value */
  clearable?: boolean;
  /** Clear button properties */
  clearButtonProps?: {
    /** Clear button color */
    color?: string;
    /** Clear button icon */
    clearButtonIcon?: ReactNode;
    /** CSS class for clear button */
    className?: string;
  };
  /** Adornment properties */
  adornmentProps?: {
    /* Adornment position */
    adornmentPosition?: 'start' | 'end';
    /* Adornment icon */
    adornmentIcon?: ReactNode;
    /* Adornment click handler */
    adornmentOnClick?: () => void;
    /* Adornment color */
    color?: string;
    /* CSS class for adornment */
    className?: string;
  };
  /** Maximum character length */
  maxLength?: number;
  /** Show character counter */
  characterCounter?: boolean;
  /** Custom formatter for the character counter */
  counterFormatter?: (current: number, max?: number) => string;
  /** Multiline input */
  multiline?: boolean;
  /** Maximum number of rows for multiline input */
  maxRows?: number;
  /** Auto-grow multiline input */
  autogrow?: boolean;
  /** Input pattern for validation */
  pattern?: string;
  /** Mark the field as required */
  required?: boolean;
  /** Full width input */
  fullWidth?: boolean;
  /** HTML input type */
  type?: 'text' | 'email' | 'password'
  /** Show password toggle for password type */
  showPasswordToggle?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Default value for uncontrolled input */
  defaultValue?: string;
  /** CSS class */
  className?: string;
}

/** Ref methods for the TextField component */
export interface TextFieldRef {
  /** Focus the input field */
  focus: () => void;
  /** Remove focus from the input field */
  blur: () => void;
  /** Get the current value of the input field */
  getValue: () => string;
  /** Set the value programmatically */
  setValue: (value: string) => void;
  /** Clear the input value */
  clear: () => void;
  /** Select all text */
  select: () => void;
  /** Set selection range */
  setSelectionRange: (start: number, end: number) => void;
  /** Trigger validation manually */
  validate: () =>
    {
      state: 'error' | 'success' | 'warning';
      message?: ReactNode;
    }
    | undefined;
}

export type ValidationResult = {
  state: 'error' | 'success' | 'warning';
  message?: ReactNode;
} | undefined;