import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/input';

interface InputArgs {
  placeholder: string;
}

const meta: Meta<InputArgs> = {
  title: 'Components/Input',
  tags: ['autodocs'],
  render: ({ placeholder }) =>
    html`<iw-input placeholder="${placeholder}"></iw-input>`,
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text shown when the input is empty',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
  },
  args: {
    placeholder: '',
  },
};

export default meta;
type Story = StoryObj<InputArgs>;

/** An input with no placeholder — the raw default state. */
export const Default: Story = {
  args: {
    placeholder: '',
  },
};

/** An input with a descriptive placeholder guiding the user. */
export const WithPlaceholder: Story = {
  args: {
    placeholder: 'Enter your email…',
  },
};

/** An input for a name field. */
export const NameField: Story = {
  args: {
    placeholder: 'Full name',
  },
};

/** An input for a search query. */
export const SearchField: Story = {
  args: {
    placeholder: 'Search…',
  },
};
