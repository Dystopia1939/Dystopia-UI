'use client'; // Important for Next.js App Router!

import React, { forwardRef, useRef } from 'react';
import { TextFieldProps, TextFieldRef } from './TextField.types';
import styles from './styles.module.css';

const TextField = forwardRef<TextFieldRef, TextFieldProps>(
  (
    {
      label,
      value,
      onChange,
      error = false,
      helperText,
      disabled = false,
      fullWidth = false,
      type = 'text',
      placeholder,
      className,
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);

    // Expose methods via ref
    React.useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      getValue: () => inputRef.current?.value || '',
    }), []);

    return (
      <div className={`${styles.root} ${fullWidth ? styles.fullWidth : ''}`}>
        {/* Label */}
        {label && (
          <label className={styles.label}>
            {label}
          </label>
        )}

        {/* Input */}
        <input
          ref={inputRef}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
        />

        {/* Helper Text */}
        {helperText && (
          <p className={`${styles.helperText} ${error ? styles.errorText : ''}`}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextField.displayName = 'TextField';

export default TextField;