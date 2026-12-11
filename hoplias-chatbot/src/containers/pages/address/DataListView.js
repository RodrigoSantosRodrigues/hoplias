import classnames from 'classnames';
import React from 'react';
import { ContextMenuTrigger } from 'react-contextmenu';
import { NavLink } from 'react-router-dom';
import { Card, Input } from 'reactstrap';
import { Colxx } from '../../../components/common/CustomBootstrap';
import { getSelectedAccount } from '../../../helpers/Utils';

const DataListView = ({
  item,
  isSelect,
  selectedItems,
  collect,
  onCheckItem,
  edit,
  deleteAddress,
}) => {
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
          <div className="pl-2 d-flex flex-grow-1 min-width-zero">
            <div className="card-body align-self-center d-flex flex-column flex-lg-row justify-content-between min-width-zero align-items-lg-center">
              <NavLink 
                //to={`?p=${item.id}`} 
                to="#"
                className="w-40 w-sm-100"
              >
                <p className="list-item-heading mb-1 truncate">{item.name}</p>
              </NavLink>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {`${item?.street ? item.street : ''}, ${item?.number ? item.number : ''}`}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {`${item?.city ? item.city : ''}-${item?.state ? item.state : ''}`}
              </p>
              <p className="mb-1 text-muted text-small w-15 w-sm-100">
                {item.zip_code}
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
                  <i className="simple-icon-trash" onClick={deleteAddress} />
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
