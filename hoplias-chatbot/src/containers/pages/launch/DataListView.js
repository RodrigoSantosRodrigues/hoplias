import React from 'react';
import { Card, Input } from 'reactstrap';
import { NavLink } from 'react-router-dom';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
import { getCurrentUser, getSelectedAccount } from '../../../helpers/Utils';
import { RulesKeys } from '../../../helpers/Rules';

const status = {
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

const editPermissions = [
  RulesKeys.EDIT_KARIOTYPE
];

const deletePermissions = [
  RulesKeys.REMOVE_KARIOTYPE
];

const DataListView = ({ label, item, isSelect, selectedItems, collect, onCheckItem, edit, deletekariotype }) => {
  const kariotype = item;
  //const specie = item.specieModel;

  const user = getCurrentUser();
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');

  const canEdit = isSelect && selectedItems.length === 1 && editPermissions.some(permission => selectedAccount.rules.includes(permission)) && (isAdministrator || item.created_by_user === user.data.id);
  const canDelete = isSelect && deletePermissions.some(permission => selectedAccount.rules.includes(permission)) && (isAdministrator || item.created_by_user === user.data.id);

  return (
    <Colxx xxs="12" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={kariotype.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, kariotype.id)}
          className={classnames('card d-flex mb-3', {
            active: isSelect,
          })}
        >
          <div className="pl-2 d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
              <NavLink to={`/app/analysis/editor?e=${kariotype.id}`} className="w-40 w-sm-100">
                <p className="list-item-heading mb-1 truncate">{kariotype.name}</p>
              </NavLink>
              {/* <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {specie.name}
              </p> */}
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {status[kariotype.status]}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {new Date(kariotype.scheduled).toLocaleString('pt-BR')}
              </p>
              <div className="d-flex">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit()} />
                )}
              </div>
              <div className="d-flex">
                {canDelete && (
                  <i className="simple-icon-trash" onClick={deletekariotype} />
                )}
              </div>
            </div>
            <div className="custom-control custom-checkbox pl-1 align-self-center pr-4">
              <Input
                className="item-check mb-0"
                type="checkbox"
                id={`check_${kariotype.id}`}
                checked={isSelect}
                onChange={() => {}}
                label=""
              />
            </div>
          </div>
        </Card>
      </ContextMenuTrigger>
    </Colxx>
  );
};

/* React.memo detail: https://reactjs.org/docs/react-api.html#reactpurecomponent */
export default React.memo(DataListView);
