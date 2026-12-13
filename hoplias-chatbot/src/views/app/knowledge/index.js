import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const Start = React.lazy(() => import(/* webpackChunkName: "start" */ './start'));
const Pages = React.lazy(() => import(/* webpackChunkName: "pages" */ './pages'));

const Knowledge = () => {
  return (
    <Suspense fallback={<div className="loading" />}>
      <Routes>
        <Route index element={<Navigate to="start" replace />} />
        <Route path="start/*" element={<Start />} />
        <Route path="pages/*" element={<Pages />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Knowledge;
