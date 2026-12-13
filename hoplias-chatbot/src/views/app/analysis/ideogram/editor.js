import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Card,
  CardBody,
  CardHeader,
} from 'reactstrap';
import { injectIntl, useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';

import Breadcrumb from '../../../../containers/navs/Breadcrumb.js';
import IntlMessages from '../../../../helpers/IntlMessages.js';

import LastImage from "../../../../components/LastImage.js";
import GffTable from "../../../../components/ideogram/GffTable.js";
import Karioplot from "../../../../components/karioplot.js";
import KarioplotIdeogram from "../../../../components/karioplotIdeogram.js";
import { getById } from '../../../../services/ideogram-service';
import { useTheme } from 'next-themes';


function formatTextAsHtml(text) {
  const lines = String(text || '').split('\n');
  return lines.map((line) => `<p>${line}</p>`).join('');
}

function viewOrNull(view) {
  return view && Object.keys(view).length > 0 ? view : null;
}

const Editor = ({ match, queryId }) => {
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
  const [narrow, setNarrow] = useState(false);
  const [panel, setPanel] = useState('table');
  const requestedId = queryId || '';
  const persistedId = useRef(ideogramReducer?.ideogram_data?.id || null);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 960px)');
    const apply = () => setNarrow(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!requestedId) {
      setKarioplotIdeo(null);
      setKarioplot(null);
      setIsLoaded(true);
      setIsLoadedInitial(true);
      return undefined;
    }

    setIsLoaded(false);
    getById(requestedId)
      .then((res) => res.data)
      .then((data) => {
        if (cancelled) return;
        const ideogram = data?.data;
        if (!ideogram) return;
        dispatch({ type: 'IDEOGRAM_DATA', ideogram_data: ideogram });
        if (ideogram.text_gff) {
          dispatch({ type: 'UPDATE_TEXT', payload: {
            text: formatTextAsHtml(ideogram.text_gff),
            text_converted: ideogram.text_gff,
          } });
        }
        setKarioplotIdeo(viewOrNull(ideogram.citogenetic_view));
        setKarioplot(viewOrNull(ideogram.citogenomic_view));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setIsLoaded(true);
          setIsLoadedInitial(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [requestedId, dispatch]);

  useEffect(() => {
    if (requestedId) return;
    const id = ideogramReducer?.ideogram_data?.id;
    if (!id || String(id) === String(persistedId.current)) return;
    if (getQueryParam('e') !== String(id)) addIdoCurrentPath(id);
    setKarioplotIdeo(viewOrNull(ideogramReducer.ideogram_data.citogenetic_view));
    setKarioplot(viewOrNull(ideogramReducer.ideogram_data.citogenomic_view));
  }, [ideogramReducer, requestedId]);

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

  const loadedRecord = ideogramReducer?.ideogram_data;
  const createdHere = !requestedId && loadedRecord?.id && String(loadedRecord.id) !== String(persistedId.current);
  const visibleRecord = loadedRecord && (
    (requestedId && String(loadedRecord.id) === String(requestedId)) || createdHere
  ) ? loadedRecord : null;
  const editorText = visibleRecord?.text_gff || '';

  const showTable = !narrow || panel === 'table';
  const showPreview = !narrow || panel === 'preview';

  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <div className="analysis-stage science-screen">
      <div className="analysis-toolbar">
        <h1>{intl.messages['menu.build-ideogram'] || 'Build Ideogram'}</h1>
        <div className="analysis-toolbar-actions">
          {visibleRecord?.kariotype_id && (
            <>
              <NavLink to={`/app/analysis/report?e=${visibleRecord.kariotype_id}`}>
                <button type="button" className="btn ghost">
                  <IntlMessages id="pages.report" />
                </button>
              </NavLink>
              <NavLink to={`/app/analysis/editor?e=${visibleRecord.kariotype_id}`}>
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
      <LastImage text={editorText} />
      {messageError?.messageError && <p className="error">{messageError.messageError}</p>}
      {narrow && (
        <div className="panel-switch" role="tablist">
          <button type="button" className={panel === 'table' ? 'is-active' : ''} onClick={() => setPanel('table')}>
            {intl.messages['ideogram.show-table'] || 'Table'}
          </button>
          <button type="button" className={panel === 'preview' ? 'is-active' : ''} onClick={() => setPanel('preview')}>
            {intl.messages['ideogram.show-preview'] || 'Preview'}
          </button>
        </div>
      )}
      <div className="ideogram-layout">
        {showTable && (
          <Card className="ideogram-card">
            <CardHeader>
              <div className="ideogram-card-head">
                <h2 className="mb-0">{intl.messages['ideogram.label-format']}</h2>
                <p className="muted mb-0">{intl.messages['ideogram.label-format-dec']}</p>
              </div>
            </CardHeader>
            <CardBody>
              <GffTable
                key={`${visibleRecord?.id || requestedId || 'new'}-${resolvedTheme || 'theme'}`}
                text={editorText}
                recordId={visibleRecord?.id || requestedId || null}
                onLoading={setLoadIdeogram}
                onCytogenetic={handleKarioplotIdeo}
                onCytogenomic={handleKarioplot}
                onError={handleMessageErrorImage}
              />
            </CardBody>
          </Card>
        )}
        {showPreview && (
          <div className="ideogram-previews">
            <Card>
              <CardHeader>
                <h2 className="mb-0">{intl.messages['ideogram.label-cito-1']}</h2>
              </CardHeader>
              <CardBody className="plot-body">
                {loadIdeogram && <p>{intl.messages['ideogram.label-cito-loading']}</p>}
                {karioplotIdeo && (
                  <KarioplotIdeogram karioplotIdeo={karioplotIdeo} />
                )}
              </CardBody>
            </Card>
            <Card>
              <CardHeader>
                <h2 className="mb-0">{intl.messages['ideogram.label-cito-2']}</h2>
              </CardHeader>
              <CardBody className="plot-body">
                {loadIdeogram && <p>{intl.messages['ideogram.label-cito-loading']}</p>}
                {karioplot && (
                  <Karioplot karioplot={karioplot} />
                )}
              </CardBody>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default injectIntl(Editor);
