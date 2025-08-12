import { style } from '@vanilla-extract/css';

export const linkTextareaStyle = style({
  resize: 'none',
  width: '400px',
  height: '600px',
  padding: '10px',
  boxSizing: 'border-box',

  selectors: {
    '&[readonly]': {
      outline: 'none',
    },
    '&[readonly]:hover': {
      borderColor: '#666',
      borderRadius: '2px',
    },
  },
});

export const linkListStyle = style({
  width: '400px',
  height: '600px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignContent: 'flex-start',
  gap: '10px',
  borderRadius: '5px',
  overflowY: 'auto',
});

export const linkItemStyle = style({
  width: '40px',
  flexBasis: '80px',
  backgroundColor: '#fff',
  borderRadius: '5px',
  border: '1px solid #666',

  ':hover': {
    borderColor: '#000',
  },

  selectors: {
    '&.is-clicked': {
      opacity: 0.5,
    },
  },
});

export const anchorStyle = style({
  display: 'inline-block',
  padding: '10px',
  width: '100%',
  whiteSpace: 'nowrap',
});
