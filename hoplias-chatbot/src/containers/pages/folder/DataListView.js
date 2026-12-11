import classnames from 'classnames';
import React from 'react';
import { ContextMenuTrigger } from 'react-contextmenu';
import { NavLink } from 'react-router-dom';
import { Card, Input } from 'reactstrap';
import { Colxx } from '../../../components/common/CustomBootstrap';
import { getCurrentUser, getSelectedAccount } from '../../../helpers/Utils';

const editPermissions = [
  'EDIT_FOLDER',
];

const deletePermissions = [
  'REMOVE_FOLDER',
];

const DataListView = ({ item, isSelect, selectedItems, collect, onCheckItem, edit, deleteFolder }) => {
  const folder = item;

  const user = getCurrentUser();
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');

  const canEdit = isSelect && selectedItems.length === 1 && editPermissions.some(permission => selectedAccount.rules.includes(permission)) && (isAdministrator || item.created_by_user === user.data.id);
  const canDelete = isSelect && deletePermissions.some(permission => selectedAccount.rules.includes(permission)) && (isAdministrator || item.created_by_user === user.data.id);

  return (
    <Colxx xxs="12" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={folder.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, folder.id)}
          className={classnames('card d-flex mb-3', {
            active: isSelect,
          })}
        >
          <div className="pl-2 d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
              <NavLink
                //to={`/app/folder/details?p=${folder.id}`}
                to="#"
                className="w-40 w-sm-100"
              >
                <p className="list-item-heading mb-1 truncate">
                  {folder.name}
                </p>
              </NavLink>
              <p className="mb-1 text-small w-15 w-sm-100">
                Descrição: {folder.description}
              </p>
              <p className="mb-1 d text-small w-15 w-sm-100">
                Última modificação:{' '}
                {new Date(folder.modified_at).toLocaleString('pt-BR')}
              </p>
              <div className="d-flex">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit(folder.id)} />
                )}
              </div>
              <div className="d-flex">
                {canDelete && (
                  <i className="simple-icon-trash" onClick={() => deleteFolder(folder.id)} />
                )}
              </div>
            </div>
            <div className="custom-control custom-checkbox pl-1 align-self-center pr-4">
              <Input
                className="item-check mb-0"
                type="checkbox"
                id={`check_${folder.id}`}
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

export default React.memo(DataListView);
