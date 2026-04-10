'use client';

import type { Meta, StoryObj } from '@storybook/react';
import TextField from './TextField';
import React from 'react';

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  argTypes: {
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'standard'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof TextField>;

// 1. Basic Examples
export const Default: Story = {
  args: {
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    variant: "filled",
    shrinkLabel: false,
    value: "",
    readOnly: false,
    disabled: false
  },
};

export const Filled: Story = {
  args: {
    label: "Username",
    variant: 'filled',
    placeholder: "e.g. johndoe",
  },
};

// 2. Validation & States
export const WithError: Story = {
  args: {
    label: "Email",
    type: "email",
    validation: { state: 'error', message: "This email address is already in use." },
    value: "existing@user.com",
  },
};

export const Required: Story = {
  args: {
    label: "Required Field",
    required: true,
    helperText: "This field will show an error if left empty on blur",
    helperTextProps: { color: '#dc3545' },
  },
};

// 3. Password Toggle
export const PasswordField: Story = {
  args: {
    label: "Password",
    type: "password",
    showPasswordToggle: true,
    placeholder: "Enter your secure password",
  },
};

// 4. Adornments (Icons/Text)
export const WithAdornments: Story = {
  args: {
    label: "Price",
    type: "text",
    adornmentProps: {
      adornmentPosition: 'start',
      adornmentIcon: <span>$</span>,
      color: '#4caf50',
    },
    placeholder: "0.00",
  },
};

export const SearchField: Story = {
  args: {
    label: "Search",
    adornmentProps: {
      adornmentPosition: 'end',
      adornmentIcon: <span>🔍</span>,
      adornmentOnClick: () => alert('Searching...'),
    },
    clearable: true,
  },
};

// 5. Multiline & Autogrow
export const MultilineTextArea: Story = {
  args: {
    label: "Bio",
    multiline: true,
    maxRows: 5,
    placeholder: "Tell us about yourself...",
    fullWidth: true,
  },
};

// 6. Character Counter
export const WithCounter: Story = {
  args: {
    label: "Short Description",
    maxLength: 50,
    characterCounter: true,
    helperText: "Keep it brief",
  },
};

// 7. Controlled Example (Interactive)
export const FormattedInput: Story = {
  render: (args) => {
    // This allows you to test the formatOnChange prop logic
    return (
      <TextField 
        {...args} 
        label="Credit Card (Auto-format)"
        formatOnChange={(val) => val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim()}
        maxLength={19}
      />
    );
  }
};