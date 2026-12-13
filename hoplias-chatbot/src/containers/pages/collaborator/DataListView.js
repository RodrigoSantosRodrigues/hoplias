/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import classnames from 'classnames';
import React, { useEffect, useState } from 'react';
import { ContextMenuTrigger } from 'react-contextmenu';
import { NavLink } from 'react-router-dom';
import { Badge, Card, Input } from 'reactstrap';
import { Colxx } from '../../../components/common/CustomBootstrap';
import TooltipItem from '../../../components/common/TooltipItem';
import { Roles, RolesColor } from '../../../helpers/Roles';
import { getSelectedAccount, getCurrentUser } from '../../../helpers/Utils';

const DataListView = ({
  item,
  selectedItems,
  isSelect,
  collect,
  onCheckItem,
  deleteUser,
  edit,
}) => {
  const user = getCurrentUser();
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');
  const isSetting = selectedAccount.roles.includes('SETTINGS');

  const canEdit = isSelect && selectedItems.length === 1 && item.owner_user_id === user.data.id  && (isAdministrator || isSetting);
  const canRemoveFromTeam = isSelect && item.owner_user_id === user.data.id && (isAdministrator || isSetting);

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
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.email}
              </p>
              <p className="font-weight-medium mb-1">
                <Badge
                  className="mb-1"
                  color={`outline-${item.actived ? 'success' : 'warning' }`}
                  pill
                >
                  {item.actived ? 'Confirmado': 'Pendente'}
                </Badge>
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {new Date(item.created_at).toLocaleString('pt-BR')}
              </p>
              <div className="w-15 w-sm-100" style={{ marginRight: 60 }}>
                {item?.roles && item.roles.map((role) => {
                  return (
                    <Badge color={RolesColor[role]} pill>
                      {Roles[role]}
                    </Badge>
                  );
                })}
              </div>
              {canEdit && (
                <i className="simple-icon-note" onClick={() => edit()} />
              )}
              <div className="d-flex">
                {canRemoveFromTeam && (
                  <>
                    <i className="simple-icon-close" onClick={deleteUser} id={`tooltip_${item.id}`} />
                    <TooltipItem
                      key={`tooltip_${item.id}`}
                      item={{
                        placement: 'top',
                        body: 'Remover membro do espaço de equipe',
                      }}
                      id={item.id}
                    />
                  </>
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
