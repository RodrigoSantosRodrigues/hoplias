/* eslint-disable react/no-array-index-key */
/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
import React from 'react';
import { WithWizard } from 'react-albus';
import { Button } from 'reactstrap';

const BottomNavigation = ({
  className,
  onClickPrev,
  prevLabel,
  onClickNext,
  nextLabel,
  checkPrevButton,
  checkStart,
}) => {
  return (
    <WithWizard
      render={({ next, previous, step, steps }) => (
        <div className={`wizard-buttons ${className}`}>
          {/* <Button
            color="primary"
            disabled={(steps.indexOf(step) >= steps.length - 1) || checkPrevButton}
            className={`mr-1 ${steps.indexOf(step) <= 0 || steps.indexOf(step) >= steps.length - 1 ? 'disabled' : ''}`}
            onClick={() => {
              onClickPrev(previous, steps, step);
            }}
          >
            {prevLabel}
          </Button> */}

          <Button
            color="primary"
            className={
               checkStart  ? 'disabled' : ''
            }
            disabled={checkStart}
            onClick={() => {
              onClickNext(next, steps, step);
            }}
          >
            {nextLabel}
          </Button>
        </div>
      )}
    />
  );
};
export default BottomNavigation;
