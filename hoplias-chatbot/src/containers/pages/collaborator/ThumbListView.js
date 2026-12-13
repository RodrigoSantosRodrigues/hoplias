import React, { useEffect, useState } from 'react';
import { Card, Input, Badge } from 'reactstrap';
import { NavLink } from 'react-router-dom';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
//import UserGray from '../../../assets/images/user-gray.png';
import { Roles, RolesColor } from '../../../helpers/Roles';
import { getSelectedAccount } from '../../../helpers/Utils';

const ThumbListView = ({ item, selectedItems, isSelect, collect, onCheckItem, edit, deleteUser }) => {
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');
  const isSetting = selectedAccount.roles.includes('SETTINGS');

  const canEdit = isSelect && selectedItems.length === 1 && (isAdministrator || isSetting);
  const canDelete = isSelect && (isAdministrator || isSetting);

  return (
    <Colxx xxs="12" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={item.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, item.id)}
          className={classnames('d-flex flex-row', {
            active: isSelect,
          })}
        >
          {/* <NavLink to={`/app/settings/pages/user/details?p=${item.id}`} className="d-flex">
            <img
              alt="User publicity"
              src={UserGray}
              className="list-thumbnail responsive border-0 card-img-left"
            />
          </NavLink> */}
          <div className="pl-2 d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
              <div className="mb-1 text-muted text-small w-15 w-sm-100">
                {`ID: ${item.id}`}
              </div>
              <NavLink 
               //to={`/app/settings/pages/user/details?p=${item.id}`}
               to="#"
                className="w-40 w-sm-100"
              >
                <p className="list-item-heading mb-1 truncate">{item.name}</p>
              </NavLink>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.active ? 'Ativo' : 'Inativo'}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {new Date(item.created_at).toLocaleString('pt-BR')}
              </p>
              <div className="w-15 w-sm-100" style={{ marginRight: 60 }}>
                {item.roles.map((role) => {
                  return (
                    <Badge color={RolesColor[role]} pill>
                      {Roles[role]}
                    </Badge>
                  );
                })}
              </div>
              <div className="mb-0">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit()} style={{ marginRight: '1rem' }}/>
                )}
                {canDelete && (
                  <i className="simple-icon-trash" onClick={() => deleteUser()} />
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
