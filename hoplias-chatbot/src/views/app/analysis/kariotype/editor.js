import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { injectIntl, useIntl } from 'react-intl';
import { useSelector } from 'react-redux';

import { useTheme } from 'next-themes';
import AddNewEditor from '../../../../containers/pages/launch/AddNewEditor';
import IntlMessages from '../../../../helpers/IntlMessages';

const EditorPage = ({ match, label }) => {
  const intl = useIntl();
  const { resolvedTheme } = useTheme();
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
      <div className="analysis-stage editor-prototype">
        <div className={`editor-stage-links${ideogramReducer?.ideogram_data?.kariotype_id ? ' has-ideogram' : ''}`}>
          {ideogramReducer?.ideogram_data?.kariotype_id && (
            <>
              <NavLink to={`/analysis/report?e=${ideogramReducer.ideogram_data.kariotype_id}`}>
                <button type="button" className="btn ghost">
                  <IntlMessages id="pages.report" />
                </button>
              </NavLink>
              <NavLink to={`/analysis/data-editor?e=${ideogramReducer.ideogram_data.id}`}>
                <button type="button" className="btn ghost">
                  <IntlMessages id="menu.go-to-ideogram" />
                </button>
              </NavLink>
            </>
          )}
          <NavLink to="/analysis/list-kariotype">
            <button type="button" className="btn ghost">
              <IntlMessages id="menu.list-kariotype" />
            </button>
          </NavLink>
        </div>
        <AddNewEditor key={resolvedTheme || 'theme'} />
      </div>
  );
};

export default injectIntl(EditorPage);
