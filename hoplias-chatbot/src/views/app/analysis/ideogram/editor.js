import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Col,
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
import { injectIntl, useIntl } from 'react-intl';
import { Chart } from "chart.js";
import { useDispatch, useSelector } from 'react-redux';

import {
  Colxx,
  Separator,
} from '../../../../components/common/CustomBootstrap.js';
import { NotificationManager } from '../../../../components/common/react-notifications/index.js';
import Breadcrumb from '../../../../containers/navs/Breadcrumb.js';
import IntlMessages from '../../../../helpers/IntlMessages.js';
import { Roles } from '../../../../helpers/Roles.js';
import { status } from '../../../../helpers/mappers.js';

import LastImage from "../../../../components/LastImage.js";
import RichTextEditor from "../../../../components/common/editor/Index.js";
import Karioplot from "../../../../components/karioplot.js";
import KarioplotIdeogram from "../../../../components/karioplotIdeogram.js";
import { getById } from '../../../../services/ideogram-service';
import { isDarkTheme } from '../../../../helpers/Utils';


const Editor = ({ match, label }) => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const query = new URLSearchParams(window.location.search);
  const ideogramReducer = useSelector((state) => state.ideogramReducer);

  const [isLoadedInitial, setIsLoadedInitial] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [loadIdeogram, setLoadIdeogram] = useState(false);
  const [karioplotIdeo, setKarioplotIdeo] = useState(null);
  const [karioplot, setKarioplot] = useState(null);
  const [messageError, setMessageError] = useState(null);

  useEffect(() => {
    if (!isLoaded && ideogramReducer?.ideogram_data?.text_gff) {
      dispatch({ type: 'UPDATE_TEXT', payload: { 
        text: formatTextAsHtml(ideogramReducer.ideogram_data.text_gff),
        text_converted: ideogramReducer.ideogram_data.text_gff
      }});
    }

    if (ideogramReducer?.ideogram_data?.citogenetic_view && Object.keys(ideogramReducer.ideogram_data.citogenetic_view).length > 0) {
      setKarioplotIdeo(ideogramReducer.ideogram_data.citogenetic_view);
    }

    if (ideogramReducer?.ideogram_data?.citogenomic_view && Object.keys(ideogramReducer.ideogram_data.citogenomic_view).length > 0) {
      setKarioplot(ideogramReducer.ideogram_data.citogenomic_view);
    }

    // if (ideogramReducer?.ideogram_data) {
    //   addIdoCurrentPath(ideogramReducer.ideogram_data.id);
    // }
  
    setIsLoadedInitial(true);
    setIsLoaded(true);
    // eslint-disable-next-line
  }, [ideogramReducer, isLoadedInitial]);

  useEffect(() => {
    const editorValue = getQueryParam('e');
    if (editorValue && isLoadedInitial) {
      getById(editorValue)
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          const ideogram = data.data;
          addIdoCurrentPath(ideogram.id);

          dispatch({ type: 'IDEOGRAM_DATA', ideogram_data: ideogram});
          
          if (ideogram?.text_gff) {
            dispatch({ type: 'UPDATE_TEXT', payload: { 
              text: formatTextAsHtml(ideogram.text_gff),
              text_converted: ideogram.text_gff
            }});
          }

          if (ideogram?.citogenetic_view && Object.keys(ideogram.citogenetic_view).length > 0) {
            setKarioplotIdeo(ideogram.citogenetic_view);
          }
      
          if (ideogram?.citogenetic_view && Object.keys(ideogram.citogenetic_view).length > 0) {
            setKarioplot(ideogram.citogenomic_view);
          }
       
        })
        .catch((error) => {
          setIsLoaded(true);
        });
    }

    setIsLoaded(true);
    // eslint-disable-next-line
  }, [isLoaded, isLoadedInitial]);

  const formatTextAsHtml = (text) => {
    const lines = text.split('\n');
    const html = lines.map(line => `<p>${line}</p>`).join('');
    return html;
  }

  const handleLoadIdeogram = () => {
    setLoadIdeogram(true);
  };

  const handleLoadFalse = () => {
    setLoadIdeogram(false);
  };

  const handleKarioplotIdeo = (karioplotIdeo) => {
    setKarioplotIdeo(karioplotIdeo );
  };

  const handleKarioplot = (karioplot) => {
    setKarioplot(karioplot);
  };

  const handleMessageErrorImage = (message) => {
    showError(message);
    setMessageError({
        messageError: message
    });
  }

  const showError = (msg) => {
    //message.error(msg, 3);
    setTimeout(() => {
      setMessageError({
        messageError: null,
      });
    }, 3000);
  };

  const addIdoCurrentPath =(value) => {
    const url = new URL(window.location.href);
    url.searchParams.set('e', value);
    History.prototype.replaceState.call(window.history, null, '', url.toString());
  }

  const getQueryParam = (param) => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    return urlSearchParams.get(param);
  };

  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <div>
      <Row>
        <Colxx xxs="12">
          <h1>
            <IntlMessages id="pages.details-title-ideogram" />
          </h1>
          <div className="text-zero top-right-button-container">
            <NavLink to={`/app/analysis/list-ideogram`}>
              <Button color={ isDarkTheme() ? 'dark' : 'primary' } outline>
                <IntlMessages id="pages.back-to-list" />
              </Button>
            </NavLink>
          </div>
          {ideogramReducer?.ideogram_data?.kariotype_id && (
            <>
              <div className="text-zero top-right-button-container" style={{ marginRight: '1rem' }}>
                <NavLink to={`/app/analysis/report?e=${ideogramReducer.ideogram_data.kariotype_id}`}>
                  <Button color={ isDarkTheme() ? 'dark' : 'success' } outline>
                    <IntlMessages id="pages.report" />
                  </Button>
                </NavLink>
              </div>
              <div className="text-zero top-right-button-container" style={{ marginRight: '1rem' }}>
                <NavLink to={`/app/analysis/editor?e=${ideogramReducer.ideogram_data.kariotype_id}`}>
                  <Button color={ isDarkTheme() ? 'dark' : 'warning' } outline>
                    <IntlMessages id="pages.edit-kario" />
                  </Button>
                </NavLink>
              </div>
            </>
          )}
          <Breadcrumb match={match} />
          <Separator className="mb-5" />
          <LastImage />
          <Row style={{ marginTop: '1rem' }}>
            <Colxx xxs="12" xl="6" className="col-left">
              <Card className="mb-4" style={{ height: '98%' }}>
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
                        {intl.messages['ideogram.label-tab']}
                      </NavLink>
                    </NavItem>
                  </Nav>
                </CardHeader>

                <TabContent activeTab={activeTab}>
                  <TabPane tabId="details">
                      <Row>
                        <Colxx sm="12">
                          <CardHeader className="bg-transparent">
                            <Row className="align-items-center">
                                <div className="col">
                                    <h2 className="mb-0">{intl.messages['ideogram.label-format']}</h2>
                                    <p>{intl.messages['ideogram.label-format-dec']}</p>
                                </div>
                                <Col className="col">
                                    <Button variant="secondary" onClick={handleLoadIdeogram}>
                                        {intl.messages['ideogram.label-button']}
                                    </Button>
                                </Col>
                            </Row>
                          </CardHeader>
                          <CardBody>
                            <RichTextEditor
                                loadIdeogram={loadIdeogram}
                                handleLoadFalse={handleLoadFalse}
                                handleKarioplotIdeo={handleKarioplotIdeo}
                                handleKarioplot={handleKarioplot}
                                handleMessageErrorImage={handleMessageErrorImage}
                                controls={['bold', 'italic', 'fullscreen']}
                                style={{ border: '1px solid #bbb', borderRadius: '4px', width: '100%' }}
                                contentStyle={{ height: '90%', boxShadow: 'inset 0 1px 3px rgba(0,0,0,.1)' }}
                            />
                          </CardBody>
                        </Colxx>
                      </Row>
                  </TabPane>
                </TabContent>
              </Card>
            </Colxx>
            <Colxx xxs="12" xl="6" className="col-right">
              <Row>
                <Colxx xxs="12" xl="12" className="col-left">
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
                            {intl.messages['ideogram.label-cito-1']}
                          </NavLink>
                        </NavItem>
                      </Nav>
                    </CardHeader>
                    <CardBody style={{ width: "100%", height: "100%", overflow: 'auto' }}>
                        {loadIdeogram && <p>{intl.messages['ideogram.label-cito-loading']}</p>}
                        {karioplotIdeo && (
                          <KarioplotIdeogram karioplotIdeo={karioplotIdeo} />
                        )}
                    </CardBody>
                  </Card>
                </Colxx>
                <Colxx xxs="12" xl="12" className="col-left">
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
                            {intl.messages['ideogram.label-cito-2']}
                          </NavLink>
                        </NavItem>
                      </Nav>
                    </CardHeader>
                    <CardBody style={{ maxWidth: "100%", maxHeight: "100%", overflow: 'auto' }}>
                      {loadIdeogram && <p>{intl.messages['ideogram.label-cito-loading']}</p>}
                      {karioplot && (
                        <Karioplot karioplot={karioplot} />
                      )}
                    </CardBody>
                  </Card>
                </Colxx>
              </Row>
            </Colxx> 
          </Row>
        </Colxx>
      </Row>
    </div>
  );
};

export default injectIntl(Editor);
