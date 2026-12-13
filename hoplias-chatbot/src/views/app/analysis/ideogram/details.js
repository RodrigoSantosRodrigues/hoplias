import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  // Input,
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
import { NotificationManager } from '../../../../components/common/react-notifications';
import Breadcrumb from '../../../../containers/navs/Breadcrumb';
import IntlMessages from '../../../../helpers/IntlMessages';
import { getById } from '../../../../services/ideogram-service';
import { Roles } from '../../../../helpers/Roles';
import { status } from '../../../../helpers/mappers';

const DetailsPages = ({ match, label }) => {
  const query = new URLSearchParams(window.location.search);

  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [item, setItem] = useState(null);
  // const [image] = useState('');

  useEffect(() => {
    async function fetchData() {
      getById(query.get('p'))
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setItem(data.data);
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

  // function edit(file) {
  //   update(folder.id, {
  //     header_image: file,
  //   })
  //     .then((response) => {
  //       if (response === false) {
  //         NotificationManager.warning(
  //           <IntlMessages id="label.error" />,
  //           <IntlMessages id="todo.error-create" />,
  //           3000,
  //           null,
  //           null,
  //           ''
  //         );
  //       }

  //       if (response.status === 200) {
  //         NotificationManager.success(
  //           'Lançamento',
  //           'Lançamento cadastrado com sucesso!',
  //           3000,
  //           null,
  //           null,
  //           ''
  //         );
  //       }
  //     })
  //     .catch(console.error);
  //   console.log(file);
  // }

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
            <NavLink to={`/app/${label}/list-ideogram`}>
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
                    {item && (
                      <Row>
                        <Colxx sm="12">
                          <CardBody>
                            <CardTitle>{item.name}</CardTitle>
                            <hr className="my-4" />
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.description" />
                                </p>
                                <p>{item.description}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.role" />
                                </p>
                                <p>{Roles[item.role]}</p>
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
                                <p>{status[item.status]}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="todo.date-time" />
                                </p>
                                <p>{formatDate(item.scheduled)}</p>
                              </Colxx>
                            </Row>
                            {/* <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                {item.categories.map((e) => {
                                  return <p key={e}>{e}</p>;
                                })}
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>{item.id}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>{item.user_id}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>{item.customer_id}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>
                                  {item.specie_ids
                                    .map((id) => Number(id))
                                    .join(', ')}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>
                                  {item.city_ids
                                    .map((id) => Number(id))
                                    .join(', ')}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>
                                  {item.community_ids
                                    .map((id) => Number(id))
                                    .join(', ')}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>
                                  {item.responsible_user_ids
                                    .map((id) => Number(id))
                                    .join(', ')}
                                </p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>
                                  {item.volunteer_ids
                                    .map((id) => Number(id))
                                    .join(', ')}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>{item.folder_id}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                <p>
                                  {item.folder_ids
                                    .map((id) => Number(id))
                                    .join(', ')}
                                </p>
                              </Colxx>
                            </Row> */}
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.created-by" />
                                </p>
                                <p>{item.created_by_user}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.created-at" />
                                </p>
                                <p>{formatDate(item.created_at)}</p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.updated-at" />
                                </p>
                                <p>{item.benefited_families}</p>
                              </Colxx>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.deleted-at" />
                                </p>
                                <p>
                                  {item.occurrence_data
                                    ? formatDate(item.occurrence_data)
                                    : 'Sem data'}
                                </p>
                              </Colxx>
                            </Row>
                            {/* <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="menu.folder.to.update" />
                                </p>
                                {item.links.map((e) => {
                                  return <p key={e}>{e}</p>;
                                })}
                              </Colxx>
                            </Row> */}
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.updated-at" />
                                </p>
                                <p>
                                  {item.modified_at
                                    ? formatDate(item.modified_at)
                                    : 'Não alterado'}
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
                                  {item.deleted_at
                                    ? formatDate(item.deleted_at)
                                    : 'Não deletado'}
                                </p>
                              </Colxx>
                            </Row>
                            <Row>
                              <Colxx xs="6">
                                <p
                                  className="font-weight-bold"
                                  style={{ color: '#006298' }}
                                >
                                  <IntlMessages id="pages.updated-at" />
                                </p>
                                <p>
                                  {item.modified_by_user
                                    ? item.modified_by_user
                                    : 'Não alterado'}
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
                                  {item.deleted_by_user
                                    ? item.deleted_by_user
                                    : 'Não alterado'}
                                </p>
                              </Colxx>
                            </Row>
                            {(item.food_quantity_kg !== null ||
                              item.perishable_food_quantity !== null ||
                              item.drinking_water_quantity_liters !== null) && (
                              <Row>
                                {item.food_quantity_kg !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-food" />
                                    </p>
                                    <p>{item.food_quantity_kg}</p>
                                  </Colxx>
                                )}
                                {item.perishable_food_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-perishable_food" />
                                    </p>
                                    <p>{item.perishable_food_quantity}</p>
                                  </Colxx>
                                )}
                                {item.drinking_water_quantity_liters !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-drinking_water" />
                                    </p>
                                    <p>{item.drinking_water_quantity_liters}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.clothing_quantity !== null ||
                              item.shelter_quantity !== null ||
                              item.medical_care_quantity !== null) && (
                              <Row>
                                {item.clothing_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-clothing" />
                                    </p>
                                    <p>{item.clothing_quantity}</p>
                                  </Colxx>
                                )}
                                {item.shelter_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-shelter" />
                                    </p>
                                    <p>{item.shelter_quantity}</p>
                                  </Colxx>
                                )}
                                {item.medical_care_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-medical_care" />
                                    </p>
                                    <p>{item.medical_care_quantity}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.medication_quantity !== null ||
                              item.vaccination_quantity !== null ||
                              item.awareness_program_quantity !== null) && (
                              <Row>
                                {item.medication_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-medication" />
                                    </p>
                                    <p>{item.medication_quantity}</p>
                                  </Colxx>
                                )}
                                {item.vaccination_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-vaccination" />
                                    </p>
                                    <p>{item.vaccination_quantity}</p>
                                  </Colxx>
                                )}
                                {item.awareness_program_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-awareness_program" />
                                    </p>
                                    <p>{item.awareness_program_quantity}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.home_visits_quantity !== null ||
                              item.educational_materials_quantity !== null ||
                              item.books_quantity !== null) && (
                              <Row>
                                {item.home_visits_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-home_visits" />
                                    </p>
                                    <p>{item.home_visits_quantity}</p>
                                  </Colxx>
                                )}
                                {item.educational_materials_quantity !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-educational_materials" />
                                    </p>
                                    <p>{item.educational_materials_quantity}</p>
                                  </Colxx>
                                )}
                                {item.books_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-books" />
                                    </p>
                                    <p>{item.books_quantity}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.lectures_quantity !== null ||
                              item.courses_quantity !== null ||
                              item.scholarships_quantity !== null) && (
                              <Row>
                                {item.lectures_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-lectures" />
                                    </p>
                                    <p>{item.lectures_quantity}</p>
                                  </Colxx>
                                )}
                                {item.courses_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-courses" />
                                    </p>
                                    <p>{item.courses_quantity}</p>
                                  </Colxx>
                                )}
                                {item.scholarships_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-scholarships" />
                                    </p>
                                    <p>{item.scholarships_quantity}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.government_support_quantity !== null ||
                              item.transportation_municipal_quantity !== null ||
                              item.transportation_intermunicipal_quantity !==
                                null) && (
                              <Row>
                                {item.government_support_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-government_support" />
                                    </p>
                                    <p>{item.government_support_quantity}</p>
                                  </Colxx>
                                )}
                                {item.transportation_municipal_quantity !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-transportation_municipal" />
                                    </p>
                                    <p>
                                      {item.transportation_municipal_quantity}
                                    </p>
                                  </Colxx>
                                )}
                                {item.transportation_intermunicipal_quantity !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-transportation_intermunicipal" />
                                    </p>
                                    <p>
                                      {
                                        item.transportation_intermunicipal_quantity
                                      }
                                    </p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.technical_guidance_quantity !== null ||
                              item.farmer_training_programs_quantity !== null ||
                              item.agricultural_equipment_hours !== null) && (
                              <Row>
                                {item.technical_guidance_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-technical_guidance" />
                                    </p>
                                    <p>{item.technical_guidance_quantity}</p>
                                  </Colxx>
                                )}
                                {item.farmer_training_programs_quantity !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-farmer_training_programs" />
                                    </p>
                                    <p>
                                      {item.farmer_training_programs_quantity}
                                    </p>
                                  </Colxx>
                                )}
                                {item.agricultural_equipment_hours !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-agricultural_equipment_hours" />
                                    </p>
                                    <p>{item.agricultural_equipment_hours}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                            {(item.seeds_financing_subsidies_quantity !==
                              null ||
                              item.fairs_or_lectures_quantity !== null ||
                              item.educational_programs_quantity !== null) && (
                              <Row>
                                {item.seeds_financing_subsidies_quantity !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-seeds_financing_subsidies" />
                                    </p>
                                    <p>
                                      {item.seeds_financing_subsidies_quantity}
                                    </p>
                                  </Colxx>
                                )}
                                {item.fairs_or_lectures_quantity !== null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-fairs_or_lectures" />
                                    </p>
                                    <p>{item.fairs_or_lectures_quantity}</p>
                                  </Colxx>
                                )}
                                {item.educational_programs_quantity !==
                                  null && (
                                  <Colxx xs="4">
                                    <p
                                      className="font-weight-bold"
                                      style={{ color: '#006298' }}
                                    >
                                      <IntlMessages id="ideogram-educational_programs" />
                                    </p>
                                    <p>{item.educational_programs_quantity}</p>
                                  </Colxx>
                                )}
                              </Row>
                            )}
                          </CardBody>
                        </Colxx>
                      </Row>
                    )}
                  </TabPane>
                </TabContent>
              </Card>
            </Colxx>

            {/* <Colxx xxs="12" xl="4" className="col-right">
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
            </Colxx> */}
          </Row>
        </Colxx>
      </Row>
    </div>
  );
};

export default injectIntl(DetailsPages);
