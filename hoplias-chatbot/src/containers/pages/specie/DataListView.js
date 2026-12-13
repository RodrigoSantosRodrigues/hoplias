import classnames from 'classnames';
import React from 'react';
import { ContextMenuTrigger } from 'react-contextmenu';
import { NavLink } from 'react-router-dom';
import { Card, Input } from 'reactstrap';
import { Colxx } from '../../../components/common/CustomBootstrap';
import TooltipItem from '../../../components/common/TooltipItem';
import { getCurrentUser, getSelectedAccount } from '../../../helpers/Utils';
import { RulesKeys } from '../../../helpers/Rules';

const editPermissions = [RulesKeys.EDIT_SPECIE];

const deletePermissions = [RulesKeys.REMOVE_SPECIE];

const DataListView = ({ item, isSelect, selectedItems, collect, onCheckItem, edit, deleteSpecie }) => {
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
          <div className="pl-2 d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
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
                {item.scientific_name}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {new Date(item.created_at).toLocaleString('pt-BR')}
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: ' 2rem',
              }}
            >
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                <NavLink 
                  //to={`/app/specie/pages/user/details?p=${item.id}`}
                  to="#"
                >
                  <i
                    className="simple-icon-info align-middle"
                    style={{ color: '#006298', fontSize: 17 }}
                    id={`tooltip_${item.id}`}
                  />
                </NavLink>
                <TooltipItem
                  key={`tooltip_${item.id}`}
                  item={{
                    placement: 'top',
                    body: 'Ver mais',
                  }}
                  id={item.id}
                />
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: ' 1rem',
              }}
            >
              <div className="d-flex">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit()} />
                )}
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: ' 1rem',
              }}
            >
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
export default React.memo(DataListView);
