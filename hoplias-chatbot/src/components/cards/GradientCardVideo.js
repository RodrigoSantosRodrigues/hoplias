import React from 'react';
import { Card, CardBody } from 'reactstrap';
import videoBackground from '../../assets/video/7020026_dna.mp4';

const GradientCard = ({ children, login }) => {
  return (
    <Card className="dashboard-sq-banner justify-content-end position-relative overflow-hidden" style={{ opacity: '0.95', marginBottom: login ? '0rem' : '1rem' }}>
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="position-absolute w-100 h-100"
        style={{ objectFit: 'cover', top: 0, left: 0, zIndex: -1 }}
      >
        <source src={videoBackground.src || videoBackground} type="video/mp4" />
        Seu navegador não suporta o elemento de vídeo.
      </video>

      {/* Card Body Content */}
      <CardBody className="justify-content-end d-flex flex-column position-relative text-white" style={{ zIndex: 1, opacity: '0.9', width: '95%' }}>
        {children}
      </CardBody>
    </Card>
  );
};

export default React.memo(GradientCard);
