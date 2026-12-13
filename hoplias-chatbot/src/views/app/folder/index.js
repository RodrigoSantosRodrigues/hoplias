import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const DataList = React.lazy(() =>
  import(/* webpackChunkName: "second" */ './pages/data-list')
);
const Details = React.lazy(() =>
  import(/* webpackChunkName: "pages-product" */ './pages/details')
);

const SecondMenu = () => (
  <Suspense fallback={<div className="loading" />}>
    <Routes>
      <Route index element={<Navigate to="list" replace />} />
      <Route path="list" element={<DataList />} />
      <Route path="details" element={<Details />} />
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  </Suspense>
);

export default SecondMenu;
