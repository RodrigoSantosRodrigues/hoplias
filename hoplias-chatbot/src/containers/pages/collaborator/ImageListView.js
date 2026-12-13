import React, { useEffect, useState } from 'react';
import {
  Row,
  Card,
  CardBody,
  CardSubtitle,
  CardImg,
  CardText,
  Input,
  Badge,
} from 'reactstrap';
import { NavLink } from 'react-router-dom';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
import UserGray from '../../../assets/images/user-gray.png';
import { Roles, RolesColor } from '../../../helpers/Roles';
import { getSelectedAccount } from '../../../helpers/Utils';

const ImageListView = ({ item, selectedItems, isSelect, collect, onCheckItem, edit, deleteUser }) => {
  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');
  const isSetting = selectedAccount.roles.includes('SETTINGS');

  const canEdit = isSelect && selectedItems.length === 1 && (isAdministrator || isSetting);
  const canDelete = isSelect && (isAdministrator || isSetting);

  return (
    <Colxx sm="6" lg="4" xl="3" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={item.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, item.id)}
          className={classnames({
            active: isSelect,
          })}
        >
          <div className="position-relative">
            {/* <NavLink to={`/app/settings/pages/user/details?p=${item.id}`} className="w-40 w-sm-100">
              <CardImg top alt="user publicity" src={UserGray} />
            </NavLink> */}
            <Colxx xxs="30" className="mb-1">
              {item.roles.map((role) => {
                return (
                  <Badge color={RolesColor[role]} pill>
                    {Roles[role]}
                  </Badge>
                );
              })}
            </Colxx>
            <p className="font-weight-medium mb-1">
                <Badge
                  className="mb-1"
                  color={`outline-${item.actived ? 'success' : 'warning' }`}
                  pill
                >
                  {item.actived ? 'Confirmado': 'Pendente'}
                </Badge>
              </p>
          </div>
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
              {'  '}
              <div className="mb-0">
                {canEdit && (
                  <i className="simple-icon-note" onClick={() => edit()} style={{ marginRight: '1rem' }}/>
                )}
                {canDelete && (
                  <i className="simple-icon-trash" onClick={() => deleteUser()} />
                )}
              </div>
              <Colxx xxs="10" className="mb-3">
                <CardSubtitle>{item.email}</CardSubtitle>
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
