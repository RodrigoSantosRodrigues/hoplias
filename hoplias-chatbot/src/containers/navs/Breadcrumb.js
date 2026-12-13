/* eslint-disable react/no-array-index-key */
import React from 'react';
import { Breadcrumb, BreadcrumbItem } from 'reactstrap';
import { NavLink, useLocation, useParams } from 'react-router-dom';
import IntlMessages from '../../helpers/IntlMessages';
import { adminRoot } from '../../constants/defaultValues';

const getMenuTitle = (sub) => {
  if (`/${sub}` === adminRoot || sub === 'app') return <IntlMessages id="menu.home" />;
  return <IntlMessages id={`menu.${sub}`} />;
};

const getUrl = (path, sub, index) => {
  return path.split(sub)[0] + sub;
};

const BreadcrumbContainer = ({ heading }) => {
  return (
    <>
      {heading && (
        <h1>
          <IntlMessages id={heading} />
        </h1>
      )}
      <BreadcrumbItems />
    </>
  );
};

const BreadcrumbItems = () => {
  const location = useLocation();
  const params = useParams();
  const path = location.pathname.substr(1);
  
  let paths = path.split('/');
  
  paths = paths.filter(segment => {
    if (segment.startsWith(':')) return false;
    return !Object.values(params).includes(segment);
  });

  const items = paths[0] === 'app' ? paths : ['app', ...paths];

  return (
    <Breadcrumb className="pt-0 breadcrumb-container d-none d-sm-block d-lg-inline-block">
      {items.map((sub, index) => (
        <BreadcrumbItem
          key={index}
          active={items.length === index + 1}
        >
          {items.length !== index + 1 ? (
            <NavLink to={sub === 'app' ? '/home' : `/${getUrl(path, sub, index)}`}>
              {getMenuTitle(sub)}
            </NavLink>
          ) : (
            getMenuTitle(sub)
          )}
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  );
};

export default BreadcrumbContainer;
