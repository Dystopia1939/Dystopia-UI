'use client';

import type { Meta, StoryObj } from '@storybook/react';
import TextField from './TextField';

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
};

export default meta;
type Story = StoryObj<typeof TextField>;

// Basic example with default props
export const Default: Story = {
  args: {
    label: "Email",
    type: "email",
    placeholder: "Enter your email"
  },
};

// With error state
export const WithError: Story = {
  args: {
    label: "Email",
    type: "email",
    error: true,
    helperText: "Invalid email format"
  },
};

// Disabled state
export const Disabled: Story = {
  args: {
    label: "Email",
    type: "email",
    disabled: true,
    value: "example@email.com"
  },
};

// Full width
export const FullWidth: Story = {
  args: {
    label: "Message",
    placeholder: "Type your message...",
    fullWidth: true
  },
};