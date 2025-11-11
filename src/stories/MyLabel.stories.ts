import type { Meta, StoryObj } from "@storybook/react-vite";
import { MyLabel } from "../components/MyLabel";

const meta = {
    title: 'UI/labels/MyLabel',
    component: MyLabel,
    tags: ['autodocs'],
    parameters: {
        layout: 'centered'
    },
    // https://storybook.js.org/docs/api/doc-blocks/doc-block-argtypes 
    argTypes: {
        // size: { control: 'multi-select' }
    }
} satisfies Meta<typeof MyLabel>;

export default meta;

type Story = StoryObj<typeof meta>

export const Basic: Story = {
    args: {
        label: 'Basic Label'
    }
}
export const AllCaps: Story = {
    args: {
        label: 'All caps label',
        allCaps: true,
    }
}
export const Secondary: Story = {
    args: {
        label: 'Basic Label',
        color: 'text-secondary'
    }
}
export const CustomColor: Story = {
    args: {
        label: 'Basic Label',
        fontColor: '#ff0000ff'
    }
}