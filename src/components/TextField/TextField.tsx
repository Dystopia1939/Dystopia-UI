'use client';

import React, { forwardRef, useRef, useState, useImperativeHandle, useMemo, useEffect } from 'react';
import { ValidationResult, TextFieldProps, TextFieldRef } from './TextField.types';
import styles from './styles.module.css';

const TextField = forwardRef<TextFieldRef, TextFieldProps>(
  (
    {
      label,
      shrinkLabel = false,
      variant = 'outlined',
      value: controlledValue,
      defaultValue,
      formatOnChange,
      onChange,
      validation,
      helperText,
      helperTextProps,
      disabled = false,
      readOnly = false,
      clearable = false,
      clearButtonProps,
      adornmentProps,
      maxLength,
      characterCounter = false,
      counterFormatter,
      multiline = false,
      maxRows,
      autogrow = false, // Implementation note: autogrow usually requires a hidden ghost element or JS height calculation
      pattern,
      required = false,
      fullWidth = false,
      type = 'text',
      showPasswordToggle = false,
      placeholder,
      className,
    },
    ref
  ) => {
    // 1. Internal State
    const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
    const [localValue, setLocalValue] = useState(controlledValue ?? defaultValue ?? '');
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [validationState, setValidationState] = useState<ValidationResult>(validation);
    const [isFocused, setIsFocused] = useState(false);

    // TODO - Sync validation prop changes with internal validation state if validation is controlled via props, 
    // for now we will just set it on blur and when validate() method is called
    // const isControlled = controlledValue !== undefined;

    // we set is controlled to false for now to avoid complexity of syncing validation and other states between controlled and 
    // uncontrolled modes, we can add this logic later if needed like above commented code, for now we can just support uncontrolled mode and 
    // add a warning in console if both value and defaultValue are provided
    const isControlled = false;
    const value = isControlled ? controlledValue : localValue;


    // 2. Methods & Handlers
    const handleValidation = (): ValidationResult => {
      const currentValue = inputRef.current?.value || '';
      // checking required is highest priority, if it's required and empty, we return error immediately without checking pattern
      if (required && !currentValue) {
        return { state: 'error', message: validation?.requiredError || 'This field is required' };
      }
      // If pattern is provided, validate against it
      if (pattern && currentValue) {
        const regex = new RegExp(pattern);
        if (!regex.test(currentValue)) {
          return { state: 'error', message: validation?.patternError || 'Invalid format' };
        }
      }

      // If prop-based validation is passed in manually
      if (validation?.state) return validation;

      return undefined;
    };

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur(),
      getValue: () => inputRef.current?.value || '',
      setValue: (val: string) => {
        if (!isControlled) setLocalValue(val);
      },
      clear: () => {
        if (!isControlled) setLocalValue('');
      },
      select: () => inputRef.current?.select(),
      setSelectionRange: (start, end) => inputRef.current?.setSelectionRange(start, end),
      validate: () => {
        const result = handleValidation();
        setValidationState(result);
        return result;
      },
    }));

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      let val = e.target.value;
      if (formatOnChange) val = formatOnChange(val);

      if (!isControlled) setLocalValue(val);
      if (onChange) onChange(e as React.ChangeEvent<HTMLInputElement>);
    };

    // 3. Logic for UI elements
    const InputComponent = multiline ? 'textarea' : 'input';
    const finalType = type === 'password' && isPasswordVisible ? 'text' : type;
    const hasError = validationState?.state === 'error' || validation?.state === 'error';
    const showHelperText = helperTextProps?.helperTextOnFocus ? isFocused : true;
    const characterCount = useMemo(() => (value?.toString() || '').length, [value]);
    return (
      <div
        className={`${styles.root} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''} ${disabled ? styles.disabled : ''} ${className || ''}`}
        style={{ '--helper-color': helperTextProps?.color } as React.CSSProperties}
      >
        <div className={`${styles.container} ${hasError ? styles.error : ''} ${isFocused ? styles.focused : ''}`}>

          {/* Start Adornment */}
          {adornmentProps?.adornmentPosition === 'start' && (
            <div
              className={`${styles.adornment} ${adornmentProps.className || ''}`}
              onClick={adornmentProps.adornmentOnClick}
              style={{ color: adornmentProps.color }}
            >
              {adornmentProps.adornmentIcon}
            </div>
          )}

          <div className={styles.inputWrapper}>
            <InputComponent
              ref={inputRef as any}
              type={multiline ? undefined : finalType}
              value={value}
              defaultValue={defaultValue}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setIsFocused(false);
                setValidationState(handleValidation());
              }}
              placeholder={isFocused || shrinkLabel ? placeholder : ' '}
              disabled={disabled}
              readOnly={readOnly}
              maxLength={maxLength}
              rows={multiline ? (maxRows || 3) : undefined}
              className={`${styles.input} ${multiline && autogrow ? styles.autogrow : ''} ${className || ''}`}
            />
            {label && (
              <label className={`${styles.label} ${(shrinkLabel || value || isFocused) ? styles.shrunk : ''}`}>
                {label}
                {required && <span className={styles.required}>*</span>}
              </label>
            )}
          </div>

          {/* End Logic: Clear Button -> Password Toggle -> End Adornment */}
          <div className={styles.actions}>
            {clearable && value && !disabled && (
              <button
                type="button"
                className={`${styles.clearButton} ${clearButtonProps?.className || ''}`}
                onClick={() => !isControlled && setLocalValue('')}
                style={{ color: clearButtonProps?.color }}
              >
                {clearButtonProps?.clearButtonIcon || '✕'}
              </button>
            )}

            {type === 'password' && showPasswordToggle && (
              <button
                type="button"
                className={styles.toggle}
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
              >
                {isPasswordVisible ? '🙈' : '👁️'}
              </button>
            )}

            {adornmentProps?.adornmentPosition === 'end' && (
              <div
                className={`${styles.adornment} ${adornmentProps.className || ''}`}
                onClick={adornmentProps.adornmentOnClick}
                style={{ color: adornmentProps.color }}
              >
                {adornmentProps.adornmentIcon}
              </div>
            )}
          </div>
        </div>

        {/* Footer: Helper Text & Character Counter */}
        <div className={styles.footer}>
          {(showHelperText && (helperText || validationState?.message)) && (
            <p className={`${styles.helperText} ${hasError ? styles.errorText : ''} ${helperTextProps?.className || ''}`}>
              {validationState?.message || helperText}
            </p>
          )}

          {characterCounter && maxLength && (
            <span className={styles.counter}>
              {counterFormatter
                ? counterFormatter(characterCount, maxLength)
                : `${characterCount} / ${maxLength}`}
            </span>
          )}
        </div>
      </div>
    );
  }
);

TextField.displayName = 'TextField';

export default TextField;