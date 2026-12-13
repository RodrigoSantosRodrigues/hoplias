import React from 'react';
import { Card, CardBody } from 'reactstrap';
import videoBackground from '../../assets/video/7020026_dna.mp4';

const GradientCard = ({ children }) => {
  return (
    <Card className="dashboard-sq-banner justify-content-end position-relative overflow-hidden" style={{ marginBottom: '1rem' }}>
      <CardBody className="justify-content-end d-flex flex-column position-relative text-white" style={{ width: '95%' }}>
        {children}
      </CardBody>
    </Card>
  );
};

export default React.memo(GradientCard);
