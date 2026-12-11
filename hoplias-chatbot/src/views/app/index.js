import React, { useEffect, Suspense } from 'react';
import { connect } from 'react-redux';
import { Navigate, Route, Routes, useMatch } from 'react-router-dom';
import AppLayout from '../../layout/AppLayout';
import { getSelectedAccount } from '../../helpers/Utils';

const Profile = React.lazy(() => import('./profile'));
const Folder = React.lazy(() => import('./folder'));
const Specie = React.lazy(() => import('./specie'));
const Settings = React.lazy(() => import('./settings'));
const Analysis = React.lazy(() => import('./analysis'));
const HomePage = React.lazy(() => import('./home-page'));
const Knowledge = React.lazy(() => import('./knowledge'));

const App = () => {
  const selectedAccount = getSelectedAccount();
  const match = useMatch('/app/*'); // ajusta conforme a rota base

  useEffect(() => {
    try {
      const removeIframesWithoutId = () => {
        const iframes = document.getElementsByTagName('iframe');
        Array.from(iframes).forEach((iframe) => {
          if (!iframe.id) iframe.remove();
        });
      };
      removeIframesWithoutId();
      const observer = new MutationObserver(removeIframesWithoutId);
      observer.observe(document.body, { childList: true, subtree: true });
      return () => observer.disconnect();
    } catch (error) {}
  }, []);

  return (
    <AppLayout>
      <div className="dashboard-wrapper">
        <Suspense fallback={<div className="loading" />}>
          <Routes>
            <Route path="/" element={<Navigate to="home-page" replace />} />
            <Route path="profile/*" element={<Profile />} />
            {(selectedAccount.roles.includes('KARIOTYPE') || selectedAccount.roles.includes('IDEOGRAM')) && (
              <Route path="analysis/*" element={<Analysis label="analysis" />} />
            )}
            {selectedAccount.roles.includes('FOLDER') && (
              <Route path="folder/*" element={<Folder />} />
            )}
            {selectedAccount.roles.includes('SPECIE') && (
              <Route path="specie/*" element={<Specie />} />
            )}
            {(selectedAccount.roles.includes('ADMINISTRATOR') || selectedAccount.roles.includes('SETTINGS')) && (
              <Route path="settings/*" element={<Settings />} />
            )}
            <Route path="home-page/*" element={<HomePage />} />
            <Route path="knowledge/*" element={<Knowledge />} />
            <Route path="*" element={<Navigate to="/app/home-page" replace />} />
          </Routes>
        </Suspense>
      </div>
    </AppLayout>
  );
};

const mapStateToProps = ({ menu }) => {
  const { containerClassnames } = menu;
  return { containerClassnames };
};

export default connect(mapStateToProps)(App);
