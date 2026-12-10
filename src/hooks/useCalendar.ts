import { addMonths, subMonths } from 'date-fns';

import { useReducer } from 'react';

const reducer = (state: Date, action: 'NEXT' | 'PREVIOUS') => {
  switch (action) {
    case 'PREVIOUS':
      return subMonths(state, 1);
    case 'NEXT':
      return addMonths(state, 1);
  }
};

export function useCalendar(currentDefault = new Date()) {
  const [current, actions] = useReducer(reducer, currentDefault);

  return {
    current,
    goPrevious: () => actions('PREVIOUS'),
    goNext: () => actions('NEXT'),
  };
}
