import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import '../components/tag';

interface TagArgs {
  label: string;
}

const meta: Meta<TagArgs> = {
  title: 'Components/Tag',
  tags: ['autodocs'],
  render: ({ label }) => html`<iw-tag>${label}</iw-tag>`,
  argTypes: {
    label: {
      control: 'text',
      description: 'Text content displayed inside the tag (via slot)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'New' },
      },
    },
  },
  args: {
    label: 'New',
  },
};

export default meta;
type Story = StoryObj<TagArgs>;

/** The default tag using the brand success colour. */
export const Default: Story = {
  args: {
    label: 'New',
  },
};

/** A tag indicating a successful or active status. */
export const Success: Story = {
  args: {
    label: 'Success',
  },
};

/** A tag used to mark a feature as being in beta. */
export const Beta: Story = {
  args: {
    label: 'Beta',
  },
};

/** A tag with a short status label. */
export const Live: Story = {
  args: {
    label: 'Live',
  },
};
