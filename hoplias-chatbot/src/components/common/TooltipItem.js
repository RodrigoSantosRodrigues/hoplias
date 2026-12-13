import React, { useState } from 'react';
import { Tooltip } from 'reactstrap';

const TooltipItem = ({ id, item }) => {
  const [tooltipOpen, setTooltipOpen] = useState(false);

  return (
    <Tooltip
      placement={item.placement}
      isOpen={tooltipOpen}
      target={`tooltip_${id}`}
      toggle={() => setTooltipOpen(!tooltipOpen)}
    >
      {item.body}
    </Tooltip>
  );
};
export default TooltipItem;
