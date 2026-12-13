import React from 'react';
import {
  Row,
  Card,
  CardBody,
  CardSubtitle,
  //CardImg,
  CardText,
  Input,
} from 'reactstrap';
import classnames from 'classnames';
import { ContextMenuTrigger } from 'react-contextmenu';
import { Colxx } from '../../../components/common/CustomBootstrap';
//import UserGray from '../../../assets/images/user-gray.png';
import { getSelectedAccount } from '../../../helpers/Utils';

const ImageListView = ({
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
    <Colxx sm="6" lg="4" xl="3" className="mb-3">
      <ContextMenuTrigger id="menu_id" data={item.id} collect={collect}>
        <Card
          onClick={(event) => onCheckItem(event, item.id)}
          className={classnames({
            active: isSelect,
          })}
        >
          {/* <div className="position-relative">
            <NavLink to={`?p=${item.id}`} className="w-40 w-sm-100">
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
              <Colxx xxs="2">
                <div className="d-flex">
                  {canEdit && (
                    <i className="simple-icon-note" onClick={() => edit()} />
                  )}
                </div>
              </Colxx>
              <Colxx xxs="2">
                <div className="d-flex">
                  {canDelete && (
                    <i className="simple-icon-trash" onClick={deleteAddress} />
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
