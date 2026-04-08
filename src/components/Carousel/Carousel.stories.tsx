import type { Meta, StoryObj } from '@storybook/react';
import { Carousel } from './Carousel';

const meta: Meta<typeof Carousel> = {
  title: 'Components/Carousel',
  component: Carousel,
};

export default meta;
type Story = StoryObj<typeof Carousel>;

const sampleSlides = [
  <div style={{ background: '#ff6b6b', height: '300px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontSize:'2rem' }}>Slide 1</div>,
  <div style={{ background: '#4ecdc4', height: '300px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontSize:'2rem' }}>Slide 2</div>,
  <div style={{ background: '#45b7d1', height: '300px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontSize:'2rem' }}>Slide 3</div>,
  <div style={{ background: '#96ceb4', height: '300px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontSize:'2rem' }}>Slide 4</div>,
  <div style={{ background: '#ffeead', height: '300px', display:'flex', alignItems:'center', justifyContent:'center', color:'black', fontSize:'2rem' }}>Slide 5</div>,
  <div style={{ background: '#ffcc5c', height: '300px', display:'flex', alignItems:'center', justifyContent:'center', color:'black', fontSize:'2rem' }}>Slide 6</div>,
];

// Scenario 1: Basic Slide with Dots inside
export const Default: Story = {
  args: {
    items: sampleSlides.slice(0,5),
    animation: 'slide',
    indicatorType: 'dots',
    arrowPosition: 'bottom',
    colors: { arrowColor: 'white', dotColor: 'rgba(255,255,255,0.5)', dotActiveColor: 'white' }
  },
};
