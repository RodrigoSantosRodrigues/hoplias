import React from 'react';
import { Card, Input } from 'reactstrap';
import { NavLink } from 'react-router-dom';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
//TODO - import UserGray from '../../../assets/images/user-gray.png';
import { getCurrentUser, getSelectedAccount } from '../../../helpers/Utils';
import { RulesKeys } from '../../../helpers/Rules';

const editPermissions = [RulesKeys.EDIT_SPECIE];

const deletePermissions = [RulesKeys.REMOVE_SPECIE];

const ThumbListView = ({
  item,
  isSelect,
  selectedItems,
  collect,
  onCheckItem,
  edit,
  deleteSpecie,
}) => {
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
          className={classnames('d-flex flex-row', {
            active: isSelect,
          })}
        >
          <NavLink 
            //to={`/app/specie/pages/user/details?p=${item.id}`}
            to="#"
            className="d-flex"
          >
            {/* <img
              alt="User publicity"
              src={UserGray}
              className="list-thumbnail responsive border-0 card-img-left"
            /> */}
          </NavLink>
          <div className="pl-2 d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {`ID: ${item.id}`}
              </p>
              <NavLink 
                //to={`/app/specie/pages/user/details?p=${item.id}`}
                to="#"
                className="w-40 w-sm-100"
              >
                <p className="list-item-heading mb-1 truncate">{item.name}</p>
              </NavLink>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.description}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.family}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {new Date(item.created_at).toLocaleString('pt-BR')}
              </p>
              <div className="d-flex w-10">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit()} />
                )}
              </div>
              <div className="d-flex">
                {canDelete && (
                  <i className="simple-icon-trash" onClick={deleteSpecie} />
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
        </Card>
      </ContextMenuTrigger>
    </Colxx>
  );
};

/* React.memo detail : https://reactjs.org/docs/react-api.html#reactpurecomponent  */
export default React.memo(ThumbListView);
