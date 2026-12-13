/* eslint-disable react/no-array-index-key */
import React from 'react';
import { NavLink } from 'react-router-dom';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { Card, CardBody, CardTitle } from 'reactstrap';

import IntlMessages from '../../../helpers/IntlMessages';
import { adminRoot } from '../../../constants/defaultValues';

const status = {
  PENDING: 'Pendente',
  CANCELED: 'Cancelado',
  COMPLETED: 'Realizado',
};

const RecentOrders = ({ kariotypes }) => {
  return (
    <Card>
      <div className="position-absolute card-top-buttons">
        <button type="button" className="btn btn-header-light icon-button">
          <i className="simple-icon-refresh" />
        </button>
      </div>
      <CardBody>
        <CardTitle>
          <IntlMessages id="dashboards.services-recently" />
        </CardTitle>
        <div className="scroll dashboard-list-with-thumbs">
          <PerfectScrollbar
            options={{ suppressScrollX: true, wheelPropagation: false }}
          >
            {kariotypes.slice(0, 10).map((item, index) => {
              return (
                <div key={index} className="d-flex flex-row mb-3">
                  <div className="pl-3 pt-2 pr-2 pb-2">
                    <NavLink to={`${adminRoot}/dashboard/start`}>
                      <p className="list-item-heading">{item.kariotypeModel.name}</p>
                      <div className="pr-4">
                        <p className="text-muted mb-1 text-small">
                          {item.specieModel.name}
                        </p>
                        <p className="text-muted mb-1 text-small">
                          {status[item.kariotypeModel.status]}
                        </p>
                      </div>
                      <div className="text-primary text-small font-weight-medium d-none d-sm-block">
                        {new Date(item.kariotypeModel.scheduled).toLocaleString(
                          'pt-BR'
                        )}
                      </div>
                    </NavLink>
                  </div>
                </div>
              );
            })}
          </PerfectScrollbar>
        </div>
      </CardBody>
    </Card>
  );
};
export default RecentOrders;
