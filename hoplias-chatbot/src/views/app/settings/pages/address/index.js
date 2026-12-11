import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const DataList = React.lazy(() =>
  import(/* webpackChunkName: "product-data-list" */ './data-list')
);

const PagesProduct = () => {
  return (
    <Suspense fallback={<div className="loading" />}>
      <Routes>
        <Route index element={<Navigate to="data-list" replace />} />
        <Route path="data-list" element={<DataList />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
      </Routes>
    </Suspense>
  );
};

export default PagesProduct;
