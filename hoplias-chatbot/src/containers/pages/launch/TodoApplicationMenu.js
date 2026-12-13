/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable jsx-a11y/label-has-for */
/* eslint-disable react/no-array-index-key */
import React, { useState } from 'react';
import { connect } from 'react-redux';
import { NavItem, Badge } from 'reactstrap';
import { NavLink } from 'react-router-dom';
import PerfectScrollbar from 'react-perfect-scrollbar';
import classnames from 'classnames';

import IntlMessages from '../../../helpers/IntlMessages';
import ApplicationMenu from '../../../components/common/ApplicationMenu';
import { getTodoListWithFilter } from '../../../redux/actions';

const kariotypeLegend = {
  PENDING: 'PENDENTE',
  CANCELED: 'CANCELADO',
  COMPLETED: 'REALIZADO',
  PLANNED: 'PLANEJAMENTO',
  PAUSED: 'PAUSADO',
  SEGMENTED_CHROMOSOMES: 'IDENTIFICAÇÃO',
  CENTROMERE_LOCALIZED: 'LOCALIZAÇÃO DE CENTRÔMERO',
  CLASSIFIED_CHROMOSOMES: 'CLASSIFICAÇÃO',
  IDEOGRAM_BUILDED: 'IDEOGRAMA FINALIZADO',
};

const TodoApplicationMenu = ({
  setTodoItems,
  displayItems,
  loading,
  setLoading,
  roleLabel,
}) => {
  const [filter, setFilter] = useState({ column: '', value: '' });
  const all = displayItems.length;

  const addFilter = (column, value) => {
    setLoading(false);

    let filteredItems = [];

    if (column && value) {
      filteredItems = displayItems.filter(
        (item) => item[column] === value
      );
    } else {
      filteredItems = displayItems;
    }

    setFilter({ column, value });
    setTodoItems(filteredItems);
    setTimeout(setLoading(true), 5000);
  };

  const labels = [{ label: roleLabel, color: 'secondary' }];

  return (
    <ApplicationMenu>
      <PerfectScrollbar
        options={{ suppressScrollX: true, wheelPropagation: false }}
      >
        <div className="p-4">
          <p className="text-muted text-small">
            <IntlMessages id="todo.status" />
          </p>
          <ul className="list-unstyled mb-5">
            <NavItem className={classnames({ active: !filter })}>
              <NavLink to="#" onClick={() => addFilter('', '')} location={{}}>
                <i className="simple-icon-reload" />
                <IntlMessages id="todo.all-kariotypes" />
                <span className="float-right">{loading && all}</span>
              </NavLink>
            </NavItem>
            <NavItem
              className={classnames({
                active:
                  filter &&
                  filter.column === 'status' &&
                  filter.value === 'PENDING',
              })}
            >
              <NavLink
                location={{}}
                to="#"
                onClick={() => addFilter('status', 'PENDING')}
              >
                <i className="simple-icon-refresh" />
                <IntlMessages id="todo.pending-kariotypes" />
                <span className="float-right">
                  {loading &&
                    displayItems.filter((x) => x.status === 'PENDING')
                      .length}
                </span>
              </NavLink>
            </NavItem>
            <NavItem
              className={classnames({
                active:
                  filter &&
                  filter.column === 'status' &&
                  filter.value === 'COMPLETED',
              })}
            >
              <NavLink
                to="#"
                location={{}}
                onClick={() => addFilter('status', 'COMPLETED')}
              >
                <i className="simple-icon-check" />
                <IntlMessages id="todo.completed-kariotypes" />
                <span className="float-right">
                  {loading &&
                    displayItems.filter(
                      (x) => x.status === 'COMPLETED'
                    ).length}
                </span>
              </NavLink>
            </NavItem>
            <NavItem
              className={classnames({
                active:
                  filter &&
                  filter.column === 'status' &&
                  filter.value === 'CANCELED',
              })}
            >
              <NavLink
                to="#"
                location={{}}
                onClick={() => addFilter('status', 'CANCELED')}
              >
                <i className="simple-icon-close" />
                <IntlMessages id="todo.canceled-kariotypes" />
                <span className="float-right">
                  {loading &&
                    displayItems.filter(
                      (x) => x.status === 'CANCELED'
                    ).length}
                </span>
              </NavLink>
            </NavItem>
            <NavItem
              className={classnames({
                active:
                  filter &&
                  filter.column === 'status' &&
                  filter.value === 'SEGMENTED_CHROMOSOMES',
              })}
            >
              <NavLink
                to="#"
                location={{}}
                onClick={() => addFilter('status', 'SEGMENTED_CHROMOSOMES')}
              >
                <i className="simple-icon-close" />
                <IntlMessages id="todo.canceled-kariotypes" />
                <span className="float-right">
                  {loading &&
                    displayItems.filter(
                      (x) => x.status === 'SEGMENTED_CHROMOSOMES'
                    ).length}
                </span>
              </NavLink>
            </NavItem>
          </ul>
          {/* <p className="text-muted text-small">
            <IntlMessages id="todo.categories" />
          </p>
          <ul className="list-unstyled mb-5">
            {categories.map((c, index) => {
              return (
                <NavItem key={index}>
                  <div onClick={() => addFilter('category', c)}>
                    <div className="custom-control custom-radio">
                      <input
                        type="radio"
                        className="custom-control-input"
                        defaultChecked={
                          filter &&
                          filter.column === 'category' &&
                          filter.value === c
                        }
                      />
                      <label className="custom-control-label">{c}</label>
                    </div>
                  </div>
                </NavItem>
              );
            })}
          </ul> */}
          {/* <p className="text-muted text-small">
            <IntlMessages id="todo.labels" />
          </p>
          <div>
            {labels.map((l, index) => {
              return (
                <p className="d-sm-inline-block mb-1" key={index}>
                  <NavLink
                    to="#"
                    location={{}}
                    // onClick={() => addFilter('label', l.label)}
                  >
                    <Badge
                      className="mb-1"
                      color={`${
                        filter &&
                        filter.column === 'label' &&
                        filter.value === l.label
                          ? l.color
                          : `outline-${l.color}`
                      }`}
                      pill
                    >
                      {l.label}
                    </Badge>
                  </NavLink>
                </p>
              );
            })}
          </div> */}
        </div>
      </PerfectScrollbar>
    </ApplicationMenu>
  );
};

const mapStateToProps = ({ todoApp }) => {
  const { labels } = todoApp;

  return {
    labels,
  };
};
export default connect(mapStateToProps, {
  getTodoListWithFilterAction: getTodoListWithFilter,
})(TodoApplicationMenu);
