'use client';

import React, { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';

const WizardContext = createContext(null);

export function Wizard({ children, render }) {
  const [steps, setSteps] = useState([]);
  const [step, setStep] = useState({ id: null });
  const trail = useRef([]);
  const stepsRef = useRef([]);

  const init = useCallback((nextSteps) => {
    const list = nextSteps || [];
    stepsRef.current = list;
    setSteps(list);
    setStep((current) => {
      if (!current || !current.id) return list[0] || { id: null };
      return list.find((item) => item.id === current.id) || current;
    });
  }, []);

  const push = useCallback((id) => {
    setStep((current) => {
      const found = stepsRef.current.find((item) => item.id === id);
      if (!found) return current;
      trail.current.push(current);
      return found;
    });
  }, []);

  const next = useCallback(() => {
    setStep((current) => {
      const list = stepsRef.current;
      const index = list.findIndex((item) => item.id === current.id);
      const upcoming = list[index + 1];
      if (!upcoming) return current;
      trail.current.push(current);
      return upcoming;
    });
  }, []);

  const previous = useCallback(() => {
    const prior = trail.current.pop();
    if (prior) setStep(prior);
  }, []);

  const wizard = useMemo(() => ({
    go: previous,
    history: {},
    init,
    next,
    previous,
    push,
    replace: push,
    step,
    steps,
  }), [init, next, previous, push, step, steps]);

  return (
    <WizardContext.Provider value={wizard}>
      {render ? render(wizard) : children}
    </WizardContext.Provider>
  );
}

export function Steps({ children, step }) {
  const wizard = useContext(WizardContext);
  const items = React.Children.toArray(children);

  const signature = items.map((child) => {
    const props = child.props || {};
    return `${props.id || ''}|${props.name || ''}|${props.desc || ''}`;
  }).join('||');

  useLayoutEffect(() => {
    if (!wizard || !wizard.init) return;
    wizard.init(items.map((child) => {
      const props = child.props || {};
      const config = { ...props };
      delete config.children;
      delete config.render;
      return config;
    }));
  }, [signature]);

  const activeId = (step || wizard?.step || {}).id;
  return items.find((child) => child.props && child.props.id === activeId) || null;
}

export function Step({ children, render }) {
  const wizard = useContext(WizardContext);
  if (render) return render(wizard);
  if (typeof children === 'function') return children(wizard);
  return children || null;
}

export function WithWizard({ render, children }) {
  const wizard = useContext(WizardContext) || {
    steps: [],
    step: { id: null },
    next() {},
    previous() {},
    push() {},
    replace() {},
    go() {},
    history: {},
  };
  if (render) return render(wizard);
  if (typeof children === 'function') return children(wizard);
  return children || null;
}

export function withWizard(Component) {
  function Wrapped(props) {
    const wizard = useContext(WizardContext);
    return <Component {...props} wizard={wizard} />;
  }
  Wrapped.displayName = `withWizard(${Component.displayName || Component.name || 'Component'})`;
  return Wrapped;
}

export const wizardShape = {};
