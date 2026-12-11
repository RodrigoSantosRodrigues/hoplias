import React from 'react';
import { NavLink } from 'react-router-dom';
import { Badge, Card, CardBody, Input } from 'reactstrap';

import { Colxx } from '../../../components/common/CustomBootstrap';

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

const DataListViewTodo = ({
  data,
  handleCheckChange,
  isSelected,
  handleModalUpdate,
  selectedItems,
  edit,
  label
}) => {
  const kariotype = data;
  //const specie = data.specieModel;

  return (
    <Colxx xxs="12">
      <Card className="card d-flex mb-3">
        <div className="d-flex flex-grow-1 min-width-zero">
          <CardBody className="align-self-center d-flex flex-column flex-md-row justify-content-between min-width-zero align-items-md-center">
            <NavLink
              to="#"
              location={{}}
              id={`toggler${kariotype.id}`}
              className="list-kariotype-heading mb-0 truncate w-30 w-xs-100  mb-1 mt-1"
            >
              <i
                className={`${
                  // eslint-disable-next-line
                  kariotype.status === 'COMPLETED'
                    ? 'simple-icon-check heading-icon'
                    : kariotype.status === 'PENDING'
                    ? 'simple-icon-refresh heading-icon'
                    : 'simple-icon-close heading-icon'
                }`}
              />
              <NavLink
                to={`/app/${label}/details-kariotype?p=${kariotype.id}&from=todo`}
                className="w-40 w-sm-100"
              >
                <span className="align-middle d-inline-block">{kariotype.name}</span>
              </NavLink>
            </NavLink>
            {/* <p className="mb-1 text-muted text-small w-15 w-xs-100">
              {specie.name}
            </p> */}
            <p className="mb-1 text-muted text-small w-15 w-xs-100">
              {kariotypeLegend[kariotype.status]}
            </p>
            <p className="mb-1 text-muted text-small w-15 w-xs-100">
              {new Date(kariotype.scheduled).toLocaleString('pt-BR')}
            </p>
            {/* <div className="w-15 w-xs-100" style={{ marginRight: 80 }}>
              <Badge color={kariotype.labelColor} pill>
                {Roles[kariotype.role]}
              </Badge>
            </div> */}
            {isSelected && selectedItems.length === 1 && (
              <i className="simple-icon-note" onClick={() => edit()} />
            )}
          </CardBody>
          <div className="custom-control custom-checkbox pl-1 align-self-center mr-4">
            <Input
              className="itemCheck mb-0"
              type="checkbox"
              id={`check_${kariotype.id}`}
              checked={isSelected}
              onChange={(event) => handleCheckChange(event, kariotype.id)}
              label=""
            />
          </div>
        </div>
        <CardBody className=" d-flex flex-column flex-md-row justify-content-between min-width-zero">
          <div>
            <p className="mb-0">{kariotype.description}</p>
          </div>
          {kariotype.status === 'PENDING' && (
            <div>
              <Badge
                color="danger"
                pill
                style={{ marginRight: 10 }}
                onClick={() => handleModalUpdate(kariotype.id, 'CANCELED')}
              >
                Cancelar
              </Badge>
              <Badge
                color="success"
                pill
                onClick={() => handleModalUpdate(kariotype.id, 'COMPLETED')}
              >
                Realizar
              </Badge>
            </div>
          )}
        </CardBody>
      </Card>
    </Colxx>
  );
};

export default React.memo(DataListViewTodo);
