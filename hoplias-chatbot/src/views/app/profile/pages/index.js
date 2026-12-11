import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const User = React.lazy(() => import(/* webpackChunkName: "pages-product" */ './user'));

const Pages = () => (
  <Suspense fallback={<div className="loading" />}>
    <Routes>
      <Route index element={<Navigate to="user" replace />} />
      <Route path="user/*" element={<User />} />
      <Route path="*" element={<Navigate to="/app/profile" replace />} />
    </Routes>
  </Suspense>
);

export default Pages;
