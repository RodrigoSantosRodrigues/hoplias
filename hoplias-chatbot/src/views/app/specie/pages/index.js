import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const User = React.lazy(() =>
  import(/* webpackChunkName: "pages-user" */ './user')
);

const Pages = () => (
  <Suspense fallback={<div className="loading" />}>
    <Routes>
      {/* Redireciona de /pages para /pages/user */}
      <Route index element={<Navigate to="user" replace />} />

      {/* Rota para /pages/user */}
      <Route path="user" element={<User />} />

      {/* Qualquer outra rota dentro de /pages irá para /error */}
      <Route path="*" element={<Navigate to="/error" replace />} />
    </Routes>
  </Suspense>
);

export default Pages;
