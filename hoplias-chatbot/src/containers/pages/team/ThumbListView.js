import React from 'react';
import { Card, Input } from 'reactstrap';
import { NavLink } from 'react-router-dom';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
//import UserGray from '../../../assets/images/user-gray.png';
// import { Roles, RolesColor } from '../../../helpers/Roles';
import { getSelectedAccount, getCurrentUser } from '../../../helpers/Utils';
import TooltipItem from '../../../components/common/TooltipItem';

const ThumbListView = ({
  item,
  isSelect,
  selectedItems,
  collect,
  onCheckItem,
  edit,
  deleteTeam,
  exitTeam,
}) => {
  const user = getCurrentUser();
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');
  const isSetting = selectedAccount.roles.includes('SETTINGS');

  const canEdit = isSelect && selectedItems.length === 1 && item.user_id === user.data.id  && (isAdministrator || isSetting);
  const canDelete = isSelect && item.user_id === user.data.id && (isAdministrator || isSetting);
  const canExit = isSelect && item.user_id !== user.data.id;

  return (
    <Colxx xxs="12" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={item.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, item.id)}
          className={classnames('d-flex flex-row', {
            active: isSelect,
          })}
        >
          <NavLink to={`?p=${item.id}`} className="d-flex">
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
              <NavLink to={`?p=${item.id}`} className="w-40 w-sm-100">
                <p className="list-item-heading mb-1 truncate">{item.name}</p>
              </NavLink>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.description}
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
                  <i className="simple-icon-trash" onClick={deleteTeam} />
                )}
              </div>
              <div className="d-flex">
                {canExit && (
                  <>
                    <i className="simple-icon-close" onClick={exitTeam} id={`tooltip_${item.id}`} />
                    <TooltipItem
                      key={`tooltip_${item.id}`}
                      item={{
                        placement: 'top',
                        body: 'Sair do espaço de equipe',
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
export default React.memo(ThumbListView);
