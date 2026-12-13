import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const BlogList = React.lazy(() =>
  import(/* webpackChunkName: "blog-list" */ './blog-list')
);

const BlogDetail = React.lazy(() =>
  import(/* webpackChunkName: "blog-detail" */ './blog-detail')
);

const PagesBlog = () => (
  <Suspense fallback={<div className="loading" />}>
    <Routes>
      <Route index element={<Navigate to="blog-list" replace />} />
      <Route path="blog-list" element={<BlogList />} />
      <Route path="blog-detail" element={<BlogDetail />} />
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  </Suspense>
);

export default PagesBlog;
