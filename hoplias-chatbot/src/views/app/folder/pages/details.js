import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Input,
  Nav,
  NavItem,
  Row,
  TabContent,
  TabPane,
} from 'reactstrap';

import classnames from 'classnames';
import { injectIntl } from 'react-intl';
import {
  Colxx,
  Separator,
} from '../../../../components/common/CustomBootstrap';
import Breadcrumb from '../../../../containers/navs/Breadcrumb';
import IntlMessages from '../../../../helpers/IntlMessages';
import { get } from '../../../../services/folder-service';
import { NotificationManager } from '../../../../components/common/react-notifications';
import { priority, status } from '../../../../helpers/mappers';

const DetailsPages = ({ match }) => {
  const query = new URLSearchParams(window.location.search);

  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [folder, setfolder] = useState(null);
  const [image] = useState('');

  useEffect(() => {
    async function fetchData() {
      get(query.get('p'))
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setfolder(data.data);
          setIsLoaded(true);
        })
        .catch((error) => {
          if (error?.response?.status === 403) {
            NotificationManager.warning(
              '',
              <IntlMessages id="notification.list-users-not-auth" />,
              3000,
              null,
              null,
              ''
            );
          } else {
            NotificationManager.error(
              <IntlMessages id="label.error" />,
              <IntlMessages id="notification.list-error" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
    }
    fetchData();
    // eslint-disable-next-line
  }, []);

  function edit(file) {
    // update(folder.folderModel.id, {
    //   header_image: file,
    // })
    //   .then((response) => {
    //     if (response === false) {
    //       NotificationManager.warning(
    //         <IntlMessages id="label.error" />,
    //         <IntlMessages id="todo.error-create" />,
    //         3000,
    //         null,
    //         null,
    //         ''
    //       );
    //     }

    //     if (response.status === 200) {
    //       NotificationManager.success(
    //         'Lançamento',
    //         'Lançamento cadastrado com sucesso!',
    //         3000,
    //         null,
    //         null,
    //         ''
    //       );
    //     }
    //   })
    //   .catch(console.error);
  }

  function formatDate(dateString) {
    const dateObject = new Date(dateString);
    const formattedDate = dateObject.toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });

    return formattedDate;
  }

  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <div>
      <Row>
        <Colxx xxs="12">
          <h1>
            <IntlMessages id="pages.details-title" />
          </h1>
          <div className="text-zero top-right-button-container">
            <NavLink to="/app/folder/list">
              <Button color="secondary" outline>
                <IntlMessages id="pages.back" />
              </Button>
            </NavLink>
          </div>

          <Breadcrumb match={match} />
          <Separator className="mb-5" />

          <Row>
            <Colxx xxs="12" xl="8" className="col-left">
              <Card className="mb-4">
                <CardHeader>
                  <Nav tabs className="card-header-tabs ">
                    <NavItem>
                      <NavLink
                        className={classnames({
                          active: activeTab === 'details',
                          'nav-link': true,
                        })}
                        onClick={() => setActiveTab('details')}
                        to="#"
                        location={{}}
                      >
                        DETALHES
                      </NavLink>
                    </NavItem>
                  </Nav>
                </CardHeader>

                <TabContent activeTab={activeTab}>
                  <TabPane tabId="details">
                    {folder && (
                      <Row>
                        <Colxx sm="12">
                          <CardBody>
                            <CardTitle>{folder.folderModel.name}</CardTitle>
                            <hr className="my-4" />
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.description" />
                                </p>
                                <p>{folder.folderModel.description}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.status" />
                                </p>
                                <p>{status[folder.folderModel.status]}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.priority" />
                                </p>
                                <p>{priority[folder.folderModel.priority]}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.value.available" />
                                </p>
                                <p>
                                  {folder.folderModel.available_value
                                    ? folder.folderModel.available_value.toLocaleString(
                                        'pt-BR',
                                        {
                                          style: 'currency',
                                          currency: 'BRL',
                                        }
                                      )
                                    : 'Não definido'}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.value" />
                                </p>
                                <p>
                                  {folder.folderModel.real_value
                                    ? folder.folderModel.real_value.toLocaleString(
                                        'pt-BR',
                                        {
                                          style: 'currency',
                                          currency: 'BRL',
                                        }
                                      )
                                    : 'Não definido'}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.start-date" />
                                </p>
                                <p>
                                  {formatDate(folder.folderModel.start_date)}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.end-date" />
                                </p>
                                <p>
                                  {formatDate(folder.folderModel.end_date)}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.created-by" />
                                </p>
                                <p>
                                  {folder.CreateUserModel.name
                                    ? folder.CreateUserModel.name
                                    : 'Não definido'}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.created-at" />
                                </p>
                                <p>
                                  {formatDate(folder.folderModel.created_at)}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.updated-by" />
                                </p>
                                <p>
                                  {folder.folderModel.modified_by_user
                                    ? folder.ModifiedUserModel.name
                                    : 'Não modificado'}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.updated-at" />
                                </p>
                                <p>
                                  {folder.folderModel.modified_at
                                    ? formatDate(
                                        folder.folderModel.modified_at
                                      )
                                    : 'Não alterado'}
                                </p>
                              </Colxx>
                            </Row>
                          </CardBody>
                        </Colxx>
                      </Row>
                    )}
                  </TabPane>
                </TabContent>
              </Card>
            </Colxx>

            <Colxx xxs="12" xl="4" className="col-right">
              <Card className="mb-4">
                <CardBody>
                  <div className="mb-3">
                    <div className="post-icon mr-3 d-inline-block">
                      <i className="simple-icon-picture mr-1" />
                    </div>
                    <div className="post-icon mr-3 d-inline-block">
                      <span>
                        {image.length >= 1
                          ? 'IMAGEM CADASTRADA'
                          : 'NENHUMA IMAGEM CADASTRADA'}
                      </span>
                    </div>
                  </div>
                  {image.length >= 1 ? (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src={image}
                        alt="Imagem cadastrada"
                        style={{ maxWidth: '100%', maxHeight: '200px' }}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                      }}
                    >
                      <Input
                        type="file"
                        id="exampleCustomFileBrowser4"
                        name="customFile"
                        label="Selecionar um arquivo"
                        accept="image/*"
                        onChange={(event) => {
                          edit(event.target.files[0]);
                        }}
                      />
                    </div>
                  )}
                </CardBody>
              </Card>
            </Colxx>
          </Row>
        </Colxx>
      </Row>
    </div>
  );
};

export default injectIntl(DetailsPages);
