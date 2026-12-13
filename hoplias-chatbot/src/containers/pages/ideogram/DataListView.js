import classnames from 'classnames';
import React from 'react';
import { ContextMenuTrigger } from 'react-contextmenu';
import { NavLink } from 'react-router-dom';
import { Card, Input } from 'reactstrap';
import IntlMessages from '../../../helpers/IntlMessages';
import { Colxx } from '../../../components/common/CustomBootstrap';
import { RulesKeys } from '../../../helpers/Rules';
import { getCurrentUser, getSelectedAccount } from '../../../helpers/Utils';

const status = {
  PLANNED: 'PLANEJAMENTO',
  PENDING: 'PENDENTE',
  CANCELED: 'CANCELADO',
  COMPLETED: 'REALIZADO',
  PAUSED: 'PAUSADO',
};

const editPermissions = [
  RulesKeys.EDIT_IDEOGRAM,
];

const deletePermissions = [
  RulesKeys.REMOVE_IDEOGRAM,
];

const DataListView = ({ label, item, isSelect, selectedItems, collect, onCheckItem, edit, deleteideogram }) => {
  const user = getCurrentUser();
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');

  const canEdit = isSelect && selectedItems.length === 1 && editPermissions.some(permission => selectedAccount.rules.includes(permission)) && (isAdministrator || item.created_by_user === user.data.id);
  const canDelete = isSelect && deletePermissions.some(permission => selectedAccount.rules.includes(permission)) && (isAdministrator || item.created_by_user === user.data.id);

  return (
    <Colxx xxs="12" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={item.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, item.id)}
          className={classnames('card d-flex mb-3', {
            active: isSelect,
          })}
        >
          <div className="d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
              <NavLink to={`/app/analysis/data-editor?e=${item.id}`} className="w-40 w-sm-100">
                <p className="list-item-heading mb-1 truncate">{item.id} {item.name}</p>
              </NavLink>
              {/* <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.description}
              </p> */}
              {item?.kariotype_id && (
                <NavLink to={`/app/analysis/report?e=${item.kariotype_id}`} className="w-40 w-sm-100">
                  <p className="mb-1 text-muted text-small w-40 w-sm-100">
                  <IntlMessages id="kariotype.link-kario-report" /> {' '} {item.kariotype_id}
                  </p>
                </NavLink>
              )}
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {new Date(item.created_at).toLocaleString('pt-BR')}
              </p>
              <div className="d-flex">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit()} />
                )}
              </div>
              <div className="d-flex">
                {canDelete && (
                  <i className="simple-icon-trash" onClick={deleteideogram} />
                )}
              </div>
            </div>
            <div className="custom-control custom-checkbox pl-1 align-self-center pr-4">
              <Input
                className="item-check mb-0"
                type="checkbox"
                id={`check_${item.id}`}
                checked={isSelect}
                onChange={() => {}}
                label=""
              />
            </div>
          </div>
          {/* <CardBody className=" d-flex flex-column flex-md-row justify-content-between min-width-zero">
            <div>
              <p className="mb-0">{item.description}</p>
            </div>
          </CardBody> */}
        </Card>
      </ContextMenuTrigger>
    </Colxx>
  );
};

/* React.memo detail : https://reactjs.org/docs/react-api.html#reactpurecomponent  */
export default React.memo(DataListView);
