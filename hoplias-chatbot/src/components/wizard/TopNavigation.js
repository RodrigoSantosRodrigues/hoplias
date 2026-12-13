/* eslint-disable react/no-array-index-key */
/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
import React from 'react';
import { WithWizard } from 'react-albus';
import { NavLink } from 'react-router-dom';

const TopNavigation = ({ className, disableNav, topNavClick, continueSecondStep, continueThirdStep, activeThirdStep}) => {
  const getClassName = (steps, step, index, stepItem) => {
    if (steps.indexOf(step) > index || stepItem.isDone) {
      stepItem.isDone = true;
      return 'step-done';
    }

    if (continueSecondStep && stepItem.id == 'step2') {
      return 'step-doing';
    }

    if ((continueThirdStep || activeThirdStep) && stepItem.id == 'step1') {
      return 'step-done';
    }
    if ((continueThirdStep || activeThirdStep) && stepItem.id == 'step2') {
      return 'step-done';
    }
    if ((continueThirdStep || activeThirdStep) && stepItem.id == 'step3') {
      return 'step-doing';
    }

    if (steps.indexOf(step) === index) {
      return 'step-doing';
    }

    return 'step';
  };

  const itemClick = (stepItem, push) => {
    if (disableNav) {
      return;
    }
    topNavClick(stepItem, push);
  };

  return (
    <WithWizard
      render={({ next, previous, step, steps, go, push }) => (
        <ul
          className={`nav nav-tabs ${className}${
            disableNav ? ' disabled' : ''
          }`}
        >
          {steps.map((stepItem, index) => {
            if (!stepItem.hideTopNav) {
              return (
                <li
                  key={`topNavStep_${index}`}
                  className={`nav-item ${getClassName(
                    steps,
                    step,
                    index,
                    stepItem
                  )}`}
                >
                  <NavLink
                    to="#"
                    location={{}}
                    className="nav-link"
                    disabled={true}
                  >
                    <span className="proto-step-index">{index + 1}</span>
                    <span className="proto-step-copy">
                      <span>{stepItem.name}</span>
                      <small>{stepItem.desc}</small>
                    </span>
                  </NavLink>
                </li>
              );
            }
            return <span key={`topNavStep_${index}`} />;
          })}
        </ul>
      )}
    />
  );
};

export default TopNavigation;
