import React from 'react';
import { Card, CardBody, Button } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

import IntlMessages from '../../helpers/IntlMessages';

const GradientWithButtonCard = ({
  icon = 'iconsminds-bell',
  title = 'title',
  detail = 'detail',
  idMessage = '',
  page = '#',
  fisrt = false
}) => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate(page);
  };

  return (
    <Card className="progress-banner" style={{ backgroundImage: fisrt ? 'linear-gradient(to right top, rgb(15, 17, 34), rgb(11 18 27), rgb(15, 17, 34))' : 'linear-gradient(to right top, #ce6520, #da6b22, #f0701a)' }}>
      <CardBody className="justify-content-between d-flex flex-row align-items-center">
        <div>
          <i
            className={`${icon} mr-2 text-white align-text-bottom d-inline-block`}
          />
          <div>
            <p className="lead text-white">{title}</p>
            <p className="text-small text-white">{detail}</p>
          </div>
        </div>
        <div
          className="progress-bar-circle progress-bar-banner position-relative"
          style={{ width: 'auto' }}
        >
          {/* <CircularProgressbar
            strokeWidth={4}
            value={percent}
            text={progressText}
          /> */}
          <Button
            outline
            color="light"
            size="xs"
            className="mb-2 custom-button align-middle"
            style={{ fontSize: '1.1rem' }}
            onClick={handleButtonClick}
          >
            <IntlMessages id={idMessage} />
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
export default React.memo(GradientWithButtonCard);
