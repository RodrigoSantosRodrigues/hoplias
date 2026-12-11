import React from 'react';
import {
  Row,
  Card,
  CardBody,
  CardSubtitle,
  CardImg,
  CardText,
  Input,
} from 'reactstrap';
import { NavLink } from 'react-router-dom';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
//TODO - import UserGray from '../../../assets/images/user-gray.png';
import { getCurrentUser, getSelectedAccount } from '../../../helpers/Utils';
import { RulesKeys } from '../../../helpers/Rules';

const editPermissions = [RulesKeys.EDIT_SPECIE];

const deletePermissions = [RulesKeys.REMOVE_SPECIE];

const ImageListView = ({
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
    <Colxx sm="6" lg="4" xl="3" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={item.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, item.id)}
          className={classnames({
            active: isSelect,
          })}
        >
          {/* <div className="position-relative">
            <NavLink 
              //to={`/app/specie/pages/user/details?p=${item.id}`}
              to="" 
              className="w-40 w-sm-100"
            >
              <CardImg top alt="user publicity" src={UserGray} />
            </NavLink>
          </div> */}
          <CardBody>
            <Row>
              <Colxx xxs="2">
                <Input
                  className="item-check mb-0"
                  type="checkbox"
                  id={`check_${item.id}`}
                  checked={isSelect}
                  onChange={() => {}}
                  label=""
                />
              </Colxx>
              <Colxx xxs="1">
                <div className="d-flex">
                  {canEdit && (
                    <i className="simple-icon-note" onClick={() => edit()} />
                  )}
                </div>
              </Colxx>
              <Colxx xxs="1">
                <div className="d-flex">
                  {canDelete && (
                    <i className="simple-icon-trash" onClick={deleteSpecie} />
                  )}
                </div>
              </Colxx>
              <Colxx xxs="10" className="mb-3">
                <div className="d-flex">
                  {`ID: ${item.id}`}
                </div>
              </Colxx>
              <Colxx xxs="10" className="mb-3">
                <CardSubtitle>{item.name}</CardSubtitle>
                <CardText className="text-muted text-small mb-0 font-weight-light">
                  {item.description}
                </CardText>
                <CardText className="text-muted text-small mb-0 font-weight-light">
                  {new Date(item.created_at).toLocaleString('pt-BR')}
                </CardText>
              </Colxx>
            </Row>
          </CardBody>
        </Card>
      </ContextMenuTrigger>
    </Colxx>
  );
};

/* React.memo detail : https://reactjs.org/docs/react-api.html#reactpurecomponent  */
export default React.memo(ImageListView);
