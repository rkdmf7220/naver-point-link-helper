import { style } from '@vanilla-extract/css';

export const indexPageContainerStyle = style({
  width: '100vw',
  height: '100vh',
  backgroundColor: '#eee',
  padding: '40px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: '40px',
});

export const linkContainerStyle = style({
  display: 'flex',
  flexDirection: 'row',
  gap: '40px',
});

export const generateButtonStyle = style({
  width: '100px',
  height: '40px',
  backgroundColor: '#fff',
  borderRadius: '5px',
  border: '1px solid #666',
  cursor: 'pointer',

  ':hover': {
    borderColor: '#000',
  },
});
