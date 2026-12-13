import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { getSelectedAccount } from '../../../../helpers/Utils';

const Team = React.lazy(() =>
  import(/* webpackChunkName: "pages-product" */ './team')
);
const User = React.lazy(() =>
  import(/* webpackChunkName: "pages-product" */ './user')
);
const Address = React.lazy(() =>
  import(/* webpackChunkName: "pages-product" */ './address')
);

const selectedAccount = getSelectedAccount();

const Pages = () => (
  <Suspense fallback={<div className="loading" />}>
    <Routes>
      <Route index element={<Navigate to="user" replace />} />
      {selectedAccount.type === 'default' && (
        <Route path="team" element={<Team />} />
      )}
      {selectedAccount.type === 'team' && (
        <Route path="user" element={<User />} />
      )}
      <Route path="address" element={<Address />} />
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  </Suspense>
);

export default Pages;
