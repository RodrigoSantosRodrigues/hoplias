/* eslint-disable react/no-array-index-key */
import React from 'react';
import { Row, Card, CardBody } from 'reactstrap';
import { NavLink } from 'react-router-dom';
import { useIntl } from 'react-intl';

import Breadcrumb from '../../../containers/navs/Breadcrumb';
import {
  Separator,
  Colxx,
} from '../../../components/common/CustomBootstrap';

const KnowledgeBase = ({ match }) => {
  const intl = useIntl();

  const knowledgeBaseData = [
    {
      title: intl.messages['documents.title-1'],
      icon: 'iconsminds-director',
      detail: intl.messages['documents.detail-1'],
      subtitles: [
        {
          title: intl.messages['documents.subtitle-1-1'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-2'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-3'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-4'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-5'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-6'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-7'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-8'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-9'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-1-10'],
          link: '#',
        },
      ],
    },
    {
      title: intl.messages['documents.title-2'],
      icon: 'iconsminds-security-settings',
      detail: intl.messages['documents.detail-2'],
      subtitles: [
        {
          title: intl.messages['documents.subtitle-2-1'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-2-2'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-2-3'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-2-4'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-2-5'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-2-6'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-2-7'],
          link: '#',
        },
      ],
    },
    {
      title: intl.messages['documents.title-3'],
      icon: 'iconsminds-id-card',
      detail: intl.messages['documents.detail-3'],
      subtitles: [
        {
          title: intl.messages['documents.subtitle-3-1'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-2'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-3'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-4'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-5'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-6'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-7'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-8'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-3-9'],
          link: '#',
        },
      ],
    },
    {
      title: intl.messages['documents.title-4'],
      icon: 'iconsminds-newspaper',
      detail: intl.messages['documents.detail-4'],
      subtitles: [
        {
          title: intl.messages['documents.subtitle-4-1'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-4-2'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-4-3'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-4-4'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-4-5'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-4-6'],
          link: '#',
        },
        {
          title: intl.messages['documents.subtitle-4-7'],
          link: '#',
        },
      ],
    },
  ];

  return (
    <>
      <Row>
        <Colxx xxs="12">
          <Breadcrumb heading="menu.docs" match={match} />
          <Separator className="mb-5" />
        </Colxx>
      </Row>
      <Row className="equal-height-container">
        {knowledgeBaseData.map((item, index) => {
          return (
            <Colxx
              md="12"
              xl="6"
              className="mb-4 col-item"
              key={`knowledgebase_${index}`}
            >
              <Card>
                <CardBody>
                  <div className="text-center">
                    <i className={`${item.icon} large-icon`} />
                    <h5 className="mb-0 font-weight-semibold color-theme-1 mb-4">
                      {item.title}
                    </h5>
                  </div>
                  <div className="pl-3 pr-3 pt-3 pb-0 d-flex flex-column flex-grow-1">
                    <p className="text-muted mb-4">{item.detail}</p>
                    <ul className="list-unstyled mb-0">
                      {item.subtitles.map((subitem, subIndex) => {
                        return (
                          <li key={`knowledgebaseSub_${subIndex}`}>
                            <NavLink to={subitem.link} className="btn-link">
                              {subitem.title}
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </CardBody>
              </Card>
            </Colxx>
          );
        })}
      </Row>
    </>
  );
};
export default KnowledgeBase;
