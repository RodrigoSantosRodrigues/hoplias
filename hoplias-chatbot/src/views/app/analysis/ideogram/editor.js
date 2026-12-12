import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Card,
  CardBody,
  CardHeader,
  Row,
} from 'reactstrap';
import { injectIntl, useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';

import {
  Colxx,
} from '../../../../components/common/CustomBootstrap.js';
import Breadcrumb from '../../../../containers/navs/Breadcrumb.js';
import IntlMessages from '../../../../helpers/IntlMessages.js';

import LastImage from "../../../../components/LastImage.js";
import GffTable from "../../../../components/ideogram/GffTable.js";
import Karioplot from "../../../../components/karioplot.js";
import KarioplotIdeogram from "../../../../components/karioplotIdeogram.js";
import { getById } from '../../../../services/ideogram-service';
import { useTheme } from 'next-themes';


const Editor = ({ match, label }) => {
  const intl = useIntl();
  const { resolvedTheme } = useTheme();
  const dispatch = useDispatch();
  const ideogramReducer = useSelector((state) => state.ideogramReducer);

  const [isLoadedInitial, setIsLoadedInitial] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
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
      
          if (ideogram?.citogenomic_view && Object.keys(ideogram.citogenomic_view).length > 0) {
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
    <div className="analysis-stage">
      <div className="analysis-toolbar">
        <h1>{intl.messages['menu.build-ideogram'] || 'Build Ideogram'}</h1>
        <div className="analysis-toolbar-actions">
          {ideogramReducer?.ideogram_data?.kariotype_id && (
            <>
              <NavLink to={`/app/analysis/report?e=${ideogramReducer.ideogram_data.kariotype_id}`}>
                <button type="button" className="btn ghost">
                  <IntlMessages id="pages.report" />
                </button>
              </NavLink>
              <NavLink to={`/app/analysis/editor?e=${ideogramReducer.ideogram_data.kariotype_id}`}>
                <button type="button" className="btn ghost">
                  <IntlMessages id="pages.edit-kario" />
                </button>
              </NavLink>
            </>
          )}
          <NavLink to="/app/analysis/list-ideogram">
            <button type="button" className="btn ghost">
              <IntlMessages id="pages.back-to-list" />
            </button>
          </NavLink>
        </div>
      </div>
      <Breadcrumb match={match} />
      <LastImage />
      <Row style={{ marginTop: '1rem' }}>
        <Colxx xxs="12" xl="6" className="col-left">
          <Card className="mb-4">
            <CardHeader>
              <h2 className="mb-0">{intl.messages['ideogram.label-format']}</h2>
              <p className="muted mb-0">{intl.messages['ideogram.label-format-dec']}</p>
            </CardHeader>
            <CardBody>
              <GffTable
                key={resolvedTheme || 'theme'}
                text={ideogramReducer?.ideogram_data?.text_gff || ''}
                recordId={ideogramReducer?.ideogram_data?.id || getQueryParam('e')}
                onLoading={setLoadIdeogram}
                onCytogenetic={handleKarioplotIdeo}
                onCytogenomic={handleKarioplot}
                onError={handleMessageErrorImage}
              />
            </CardBody>
          </Card>
        </Colxx>
            <Colxx xxs="12" xl="6" className="col-right">
              <Row>
                <Colxx xxs="12" xl="12" className="col-left">
                  <Card className="mb-4">
                    <CardHeader>
                      <h2 className="mb-0">{intl.messages['ideogram.label-cito-1']}</h2>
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
                      <h2 className="mb-0">{intl.messages['ideogram.label-cito-2']}</h2>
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
    </div>
  );
};

export default injectIntl(Editor);
