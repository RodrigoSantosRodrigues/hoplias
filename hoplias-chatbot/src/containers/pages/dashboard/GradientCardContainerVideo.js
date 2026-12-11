import React from 'react';

import IntlMessages from '../../../helpers/IntlMessages';
import GradientCard from '../../../components/cards/GradientCardVideo';

const GradientCardContainer = ({ login }) => {
  return (
    <GradientCard login={login}>
      <span className="badge badge-pill badge-theme-1 align-self-start mb-4">
        <IntlMessages id="home.cnn" />
      </span>
      <span className="badge badge-pill badge-theme-1 align-self-start mb-4">
        <IntlMessages id="home.ml" />
      </span>
      <p className="lead text-white">
        <IntlMessages id="home.label-video-2" />
      </p>
    </GradientCard>
  );
};
export default GradientCardContainer;
