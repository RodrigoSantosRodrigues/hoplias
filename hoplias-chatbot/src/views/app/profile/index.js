import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const Pages = React.lazy(() => import(/* webpackChunkName: "pages" */ './pages'));

const Profile = () => {
  return (
    <Suspense fallback={<div className="loading" />}>
      <Routes>
        <Route index element={<Navigate to="pages" replace />} />
        <Route path="pages/*" element={<Pages />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Profile;
