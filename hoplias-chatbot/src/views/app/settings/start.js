/* eslint-disable react/no-array-index-key */
import React from 'react';
import { Row, CardTitle } from 'reactstrap';
import { useIntl } from 'react-intl';

import Breadcrumb from '../../../containers/navs/Breadcrumb';
import {
  Separator,
  Colxx,
} from '../../../components/common/CustomBootstrap';
import PriceCard from '../../../components/cards/PriceCard';
//import FeatureComparison from '../../../containers/pages/FeatureComparison';
import IntlMessages from '../../../helpers/IntlMessages';
import { getCurrentLanguage } from '../../../helpers/Utils';

const locale = getCurrentLanguage();

const Prices = ({ match }) => {
  const intl = useIntl();

  const pricesData = {
    all: [
      {
        type: 'free',
        icon: 'iconsminds-student-hat',
        title: intl.messages['documents.title-community'],
        price: '-',
        detail: intl.messages['documents.detail-free'],
        link: '#',
        features: [
          intl.messages['features.feature-1'],
          intl.messages['features.feature-2'],
          intl.messages['features.feature-3'],
          intl.messages['features.feature-4'],
          intl.messages['features.feature-5'],
          intl.messages['features.feature-6'],
          intl.messages['features.feature-7'],
          intl.messages['features.feature-8'],
          intl.messages['features.feature-9'],
          intl.messages['features.feature-10'],
        ],
      },
      {
        type: 'pro',
        icon: 'iconsminds-microscope',
        title: intl.messages['documents.title-pro'],
        price: '-',
        detail: intl.messages['documents.detail-pro'],
        link: 'https://wa.me/5531992576624?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es%21',
        features: [
          intl.messages['features.feature-1'],
          intl.messages['features.feature-2'],
          intl.messages['features.feature-3'],
          intl.messages['features.feature-4'],
          intl.messages['features.feature-11'],
          intl.messages['features.feature-12'],
          intl.messages['features.feature-13'],
          intl.messages['features.feature-6'],
          intl.messages['features.feature-8'],
          intl.messages['features.feature-14'],
          intl.messages['features.feature-15'],
        ],
      },
      {
        type: 'enterprise',
        icon: 'iconsminds-diamond',
        title: intl.messages['documents.title-enterprise'],
        price: '-',
        detail: intl.messages['documents.detail-enterprise'],
        link: 'https://wa.me/5531992576624?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es%21',
        features: [
          intl.messages['features.feature-1'],
          intl.messages['features.feature-2'],
          intl.messages['features.feature-3'],
          intl.messages['features.feature-4'],
          intl.messages['features.feature-11'],
          intl.messages['features.feature-12'],
          intl.messages['features.feature-16'],
          intl.messages['features.feature-6'],
          intl.messages['features.feature-17'],
          intl.messages['features.feature-18'],
          intl.messages['features.feature-19'],
          intl.messages['features.feature-20'],
        ],
      },
    ],
  };

  return (
    <>
      <Row>
        <Colxx xxs="12">
          <Breadcrumb heading="menu.prices" match={match} />
          <Separator className="mb-5" />
        </Colxx>
      </Row>
      <Row className="equal-height-container mb-5">
        <Colxx xxs="12">
          <CardTitle>
            <IntlMessages id="pages.prices.pricecomparison" />
          </CardTitle>
        </Colxx>
        {pricesData.all.map((item, index) => {
          return (
            <Colxx
              md="12"
              lg="4"
              className="col-item mb-4"
              key={`priceCard_${index}`}
            >
              <PriceCard data={item}/>
            </Colxx>
          );
        })}
      </Row>
      {/* <Row>
        <Colxx xxs="12">
          <CardTitle>
            <IntlMessages id="pages.prices.featurecomparison" />
          </CardTitle>
        </Colxx>
        <FeatureComparison />
      </Row> */}
    </>
  );
};
export default Prices;
