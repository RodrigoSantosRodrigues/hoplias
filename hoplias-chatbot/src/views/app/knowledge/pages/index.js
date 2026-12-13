import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { getSelectedAccount } from '../../../../helpers/Utils';

const Faq = React.lazy(() => import(/* webpackChunkName: "pages-product" */ './faq'));

const Pages = () => {
  const selectedAccount = getSelectedAccount();
  
  return (
    <Suspense fallback={<div className="loading" />}>
      <Routes>
        <Route index element={<Navigate to="faq" replace />} />
        <Route path="faq" element={<Faq />} />
        <Route path="*" element={<Navigate to="/app/knowledge" replace />} />
      </Routes>
    </Suspense>
  );
};

export default Pages;
