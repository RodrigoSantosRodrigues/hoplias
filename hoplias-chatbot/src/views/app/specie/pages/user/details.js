import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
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
} from '../../../../../components/common/CustomBootstrap';
import TooltipItem from '../../../../../components/common/TooltipItem';
import { NotificationManager } from '../../../../../components/common/react-notifications';
import Breadcrumb from '../../../../../containers/navs/Breadcrumb';
import AddAddressModal from '../../../../../containers/pages/specie/AddAddressModal';
import IntlMessages from '../../../../../helpers/IntlMessages';
import { getByspecie } from '../../../../../services/address-service';
import { getById } from '../../../../../services/specie-service';

const DetailsPages = ({ match }) => {
  const query = new URLSearchParams(window.location.search);

  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [specie, setspecie] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [createdEvent, setCreatedEvent] = useState(false);
  const [address, setAddress] = useState([]);
  const [addressSelected, setAddressSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      getById(query.get('p'))
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setspecie(data.data);
          setTimeout(setIsLoaded(true), 3000);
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
      setTimeout(setIsLoaded(true), 3000);
    }
    fetchData();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    async function fetchData() {
      getByspecie(query.get('p'))
        .then((data) => {
          setAddress(data.data);
          setTimeout(setIsLoaded(true), 3000);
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
      setTimeout(setIsLoaded(true), 3000);
    }
    fetchData();
    // eslint-disable-next-line
  }, [createdEvent]);

  function edit(id) {
    setAddressSelected(address.find((item) => item.id === id));
    setModalOpen(true);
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
            <NavLink to="/app/specie/pages/user/data-list">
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
                    {specie && (
                      <Row>
                        <Colxx sm="12">
                          <CardBody>
                            <CardTitle>{specie.name}</CardTitle>
                            <hr className="my-4" />
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.id" />
                                </p>
                                <p>{specie.id}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.document" />
                                </p>
                                <p>{specie.cpf_cnpj}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="voluntary.birth_date" />
                                </p>
                                <p>{specie.birth_date}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.status" />
                                </p>
                                <p>{specie.active ? 'Ativo' : 'Desativado'}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="voluntary.email" />
                                </p>
                                <p>
                                  {specie.email
                                    ? specie.email
                                    : 'Não cadastrado'}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.contact" />
                                </p>
                                <p>{specie.phone}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.responsible_family" />
                                </p>
                                <p>
                                  {specie.responsible_family
                                    ? 'Responsável'
                                    : 'Integrante'}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.number_people_family" />
                                </p>
                                <p>{specie.number_people_family}</p>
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
                                <p>{specie.created_by_user_name}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.created-at" />
                                </p>
                                <p>{specie.created_at}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.updated-by" />
                                </p>
                                <p>
                                  {specie.modified_by_user
                                    ? specie.modified_by_user
                                    : 'Não atualizado'}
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
                                  {specie.modified_at
                                    ? specie.modified_at
                                    : 'Não alterado'}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.deleted-by" />
                                </p>
                                <p>
                                  {specie.deleted_by_user
                                    ? specie.deleted_by_user
                                    : 'Não deletado'}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.deleted-at" />
                                </p>
                                <p>
                                  {specie.deleted_at
                                    ? specie.deleted_at
                                    : 'Não deletado'}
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
                      <i className="iconsminds-location-2 mr-1" />
                      <span>{`${address.length}`}</span>
                    </div>

                    <div className="post-icon mr-3 d-inline-block">
                      <span>
                        {address.length >= 1
                          ? 'ENDEREÇOS CADASTRADOS'
                          : 'ENDEREÇO CADASTRADO'}
                      </span>
                    </div>
                  </div>
                  {address.length > 0 &&
                    address.map((item) => {
                      return (
                        <p className="mb-3" key={`key_${item.id}`}>
                          <div
                            className="d-flex p-2"
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                            }}
                          >
                            <div>
                              {item.street ? `${item.street},` : ''}
                              {item.number ? `${item.number},` : ''}{' '}
                              {`${item.neighborhood},`}
                              {item.complement ? item.complement : ''}
                              <br />
                              {`${item.zip_code} ${item.city} - ${item.state}`}
                              <br />
                              <p className="mb-3">
                                <Badge
                                  color="outline-secondary"
                                  className="mb-1 mr-1"
                                  pill
                                >
                                  {`${item.name}`}
                                </Badge>
                              </p>
                              <br />
                            </div>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                paddingBottom: 50,
                              }}
                            >
                              <i
                                className="iconsminds-file-edit"
                                style={{ fontSize: '2em' }}
                                id={`tooltip_${item.id}`}
                                onClick={() => edit(item.id)}
                              />
                              <TooltipItem
                                key={`tooltip_${item.id}`}
                                item={{
                                  placement: 'top',
                                  body: 'Alterar o endereço',
                                }}
                                id={item.id}
                              />
                            </div>
                          </div>
                        </p>
                      );
                    })}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <Button
                      className="mr-1 mb-2"
                      color="secondary"
                      onClick={() => setModalOpen(true)}
                    >
                      Adicionar endereço
                    </Button>
                  </div>
                </CardBody>
                <AddAddressModal
                  modalOpen={modalOpen}
                  toggleModal={() => {
                    setModalOpen(!modalOpen);
                    setCreatedEvent(!createdEvent);
                    setAddressSelected({});
                  }}
                  data={addressSelected}
                  setCreatedEvent={setCreatedEvent}
                  createdEvent={createdEvent}
                  specie={query.get('p')}
                />
              </Card>
            </Colxx>
          </Row>
        </Colxx>
      </Row>
    </div>
  );
};
export default injectIntl(DetailsPages);
