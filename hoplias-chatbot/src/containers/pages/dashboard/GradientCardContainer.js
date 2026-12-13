import React from 'react';
import IntlMessages from '../../../helpers/IntlMessages';
import GradientCard from '../../../components/cards/GradientCard';

const GradientCardContainer = () => {
  return (
    <GradientCard>
      <p className="lead text-white">
        <IntlMessages id="home.label-feature" />
      </p>
      <div>
        <span className="badge badge-pill badge-theme-1 large-badge align-self-start mb-4">
          <IntlMessages id="home.report-automatic" />
        </span>
        <span className="badge badge-pill badge-theme-2 large-badge align-self-center mb-4">
          <IntlMessages id="home.automtic-ideogram" />
        </span>
        <span className="badge badge-pill badge-theme-3 large-badge align-self-center mb-4">
          <IntlMessages id="home.format-gff" />
        </span>
        {/* <span className="badge badge-pill badge-theme-4 large-badge align-self-center mb-4">
          <IntlMessages id="home.geolocalization" />
        </span> */}
        {/* <span className="badge badge-pill badge-theme-5 large-badge align-self-end mb-4">
          <IntlMessages id="home.create-team" />
        </span> */}
      </div>
      <p className="text-white">
        <IntlMessages id="home.subtitle" />
      </p>
    </GradientCard>
  );
};
export default GradientCardContainer;
