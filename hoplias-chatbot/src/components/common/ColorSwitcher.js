/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useRef, useEffect } from 'react';
// import { FormGroup, Label, Input } from 'reactstrap';
// import { colors } from '../../constants/defaultValues';
import {
  // getCurrentColor,
  // setCurrentColor,
  getCurrentRadius,
  setCurrentRadius,
} from '../../helpers/Utils';

const ColorSwitcher = () => {
  const containerRef = useRef();
  const [isOpen, setIsOpen] = useState(false);
  // const [selectedColor] = useState(getCurrentColor());
  // const [radius, setRadius] = useState(getCurrentRadius());
  const radius = getCurrentRadius();

  useEffect(() => {
    if (radius === 'flat') {
      document.body.classList.remove('rounded');
    } else {
      document.body.classList.add('rounded');
    }
    setCurrentRadius(radius);
    if (isOpen) setIsOpen(false);
  }, [radius]);

  const handleDocumentClick = (e) => {
    if (isOpen) {
      const container = containerRef.current;
      if (container.contains(e.target) || container === e.target) {
        return;
      }
      setIsOpen(false);
    }
  };

  useEffect(() => {
    ['click', 'touchstart'].forEach((event) =>
      document.addEventListener(event, handleDocumentClick, false)
    );

    return () => {
      ['click', 'touchstart'].forEach((event) =>
        document.removeEventListener(event, handleDocumentClick, false)
      );
    };
  }, [isOpen]);
  return (
    <></>
  
  );
};

export default ColorSwitcher;
