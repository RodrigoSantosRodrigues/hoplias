import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Button,
  Card,
  Row,
} from 'reactstrap';
import { injectIntl, useIntl } from 'react-intl';
import {  useSelector } from 'react-redux';

import {
  Colxx,
  Separator,
} from '../../../../components/common/CustomBootstrap';
import { NotificationManager } from '../../../../components/common/react-notifications';
import AddNewEditor from '../../../../containers/pages/launch/AddNewEditor';
import Breadcrumb from '../../../../containers/navs/Breadcrumb';
import IntlMessages from '../../../../helpers/IntlMessages';
import { isDarkTheme } from '../../../../helpers/Utils';

const EditorPage = ({ match, label }) => {
  const intl = useIntl();
  const ideogramReducer = useSelector((state) => state.ideogramReducer);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 500);
    // eslint-disable-next-line
  }, []);

  return !isLoaded ? (
    <>
      <span>
        {intl.messages['kariotype.message-loading']}
      </span>
      <div className="loading" />
    </>
  ) : (
      <Row>
        <Colxx xxs="12">
          <h1>
            <IntlMessages id="pages.details-title-metafase" />
          </h1>
          <div className="text-zero top-right-button-container">
            <NavLink to={`/app/analysis/list-kariotype`}>
            <Button
              color={ isDarkTheme() ? 'dark' : 'primary' }
              outline
            >
                <IntlMessages id="pages.back-kariotype" />
              </Button>
            </NavLink>
          </div>
          {ideogramReducer?.ideogram_data?.kariotype_id && (
            <>
              <div className="text-zero top-right-button-container" style={{ marginRight: '1rem' }}>
                <NavLink to={`/app/analysis/report?e=${ideogramReducer.ideogram_data.kariotype_id}`}>
                  <Button 
                    outline 
                    color={ isDarkTheme() ? 'dark' : 'success' }
                  >
                    <IntlMessages id="pages.report" />
                  </Button>
                </NavLink>
              </div>
              <div className="text-zero top-right-button-container" style={{ marginRight: '1rem' }}>
                <NavLink to={`/app/analysis/data-editor?e=${ideogramReducer.ideogram_data.id}`}>
                  <Button 
                    outline
                    color={ isDarkTheme() ? 'dark' : 'warning' }
                  >
                    <IntlMessages id="menu.go-to-ideogram" />
                  </Button>
                </NavLink>
              </div>
            </>
          )}
          <Breadcrumb match={match} />
          <Separator className="mb-5" />
          <Row>
            <Colxx xxs="12" xl="12" className="col-left">
              <Card className="mb-4">
                <AddNewEditor />
              </Card>
            </Colxx>
          </Row>
        </Colxx>
      </Row>
  );
};

export default injectIntl(EditorPage);
