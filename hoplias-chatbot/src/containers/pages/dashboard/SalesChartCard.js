import React from 'react';
import {
  Card,
  CardBody,
  CardTitle,
  UncontrolledDropdown,
  DropdownItem,
  DropdownToggle,
  DropdownMenu,
} from 'reactstrap';

import IntlMessages from '../../../helpers/IntlMessages';
import { LineChart } from '../../../components/charts';

import { lineChartData } from '../../../data/charts';

const SalesChartCard = ({ kariotypes }) => {
  return (
    <Card>
      <div className="position-absolute card-top-buttons">
        <UncontrolledDropdown>
          <DropdownToggle color="" className="btn btn-header-light icon-button">
            <i className="simple-icon-refresh" />
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem>
              <IntlMessages id="dashboards.services-kariotypes-week" />
            </DropdownItem>
            <DropdownItem>
              <IntlMessages id="dashboards.services-kariotypes-month" />
            </DropdownItem>
            <DropdownItem>
              <IntlMessages id="dashboards.services-kariotypes-year" />
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>
      <CardBody>
        <CardTitle>
          <IntlMessages id="dashboards.services-kariotypes-week" />
        </CardTitle>
        <div className="dashboard-line-chart">
          <LineChart shadow data={lineChartData} />
        </div>
      </CardBody>
    </Card>
  );
};

export default SalesChartCard;
