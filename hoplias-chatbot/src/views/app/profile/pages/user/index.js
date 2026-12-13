import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const Account = React.lazy(() => import(/* webpackChunkName: "product-data-list" */ './account'));

const User = () => {
  return (
    <Suspense fallback={<div className="loading" />}>
      <Routes>
        <Route index element={<Navigate to="account" replace />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<Navigate to="/app/profile/pages/user" replace />} />
      </Routes>
    </Suspense>
  );
};

export default User;
