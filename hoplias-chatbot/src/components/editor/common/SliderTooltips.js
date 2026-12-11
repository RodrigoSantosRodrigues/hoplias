/* eslint-disable react/destructuring-assignment */
import React from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const sliderHandle = (origin, { value }) => {
  const left = origin.props.style && origin.props.style.left;
  return (
    <>
      <div className="rc-slider-tooltip" style={{ position: 'absolute', left }}>
        {`${value}`}
      </div>
      {origin}
    </>
  );
};

const SliderTooltip = (props) => {
  return <Slider handleRender={props.handle || sliderHandle} {...props} />;
};

const RangeTooltip = (props) => {
  return <Slider range handleRender={props.handle || sliderHandle} {...props} />;
};
export { SliderTooltip, RangeTooltip };
