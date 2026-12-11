import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const Todo = React.lazy(() =>
  import(/* webpackChunkName: "analisys-todo" */ './todo')
);
const DataListkariotype = React.lazy(() =>
  import(/* webpackChunkName: "analisys-kariotype-data-list" */ './kariotype/data-list')
);
const DataListideogram = React.lazy(() =>
  import(/* webpackChunkName: "analisys-ideogram-data-list" */ './ideogram/data-list')
);
const Detailkariotype = React.lazy(() =>
  import(/* webpackChunkName: "analisys-kariotype-details" */ './kariotype/details')
);
const Detailideogram = React.lazy(() =>
  import(/* webpackChunkName: "analisys-ideogram-details" */ './ideogram/details')
);
const Editor = React.lazy(() =>
  import(/* webpackChunkName: "analisys-kariotype-editor" */ './kariotype/editor')
);
const DataEditor = React.lazy(() =>
  import(/* webpackChunkName: "analisys-ideogram-editor" */ './ideogram/editor')
);
const Report = React.lazy(() =>
  import(/* webpackChunkName: "analisys-report-details" */ './report/details')
);

const SecondMenu = ({ label }) => (
  <Suspense fallback={<div className="loading" />}>
    <Routes>
      <Route index element={<Navigate to="todo" replace />} />
      <Route path="todo" element={<Todo label={label} />} />
      <Route path="list-kariotype" element={<DataListkariotype label={label} />} />
      <Route path="list-ideogram" element={<DataListideogram label={label} />} />
      <Route path="details-kariotype" element={<Detailkariotype label={label} />} />
      <Route path="details-ideogram" element={<Detailideogram label={label} />} />
      <Route path="editor" element={<Editor label={label} />} />
      <Route path="data-editor" element={<DataEditor label={label} />} />
      <Route path="report" element={<Report label={label} />} />
      <Route path="*" element={<Navigate to="/error" replace />} />
    </Routes>
  </Suspense>
);

export default SecondMenu;
