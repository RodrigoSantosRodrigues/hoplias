/* eslint-disable react/no-array-index-key */
import React, { useState } from 'react';
import { UncontrolledDropdown, DropdownToggle, DropdownMenu } from 'reactstrap';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { Badge } from 'reactstrap';
import { useIntl } from 'react-intl';

import IntlMessages from '../../helpers/IntlMessages';
import { NotificationManager } from '../../components/common/react-notifications';
//import notifications from '../../data/notifications';
import { acceptInvitation } from '../../services/team-service';

const NotificationItem = ({ id, title, actived, date, owner_user_id, handleAcceptInvitation }) => {
  const intl = useIntl();
  
  return (
    <div className="d-flex flex-row mb-3 pb-3 border-bottom">
      {/* <a href="#detail">
        <img
          src={img}
          alt={title}
          className="img-thumbnail list-thumbnail xsmall border-0 rounded-circle"
        />
      </a> */}
      <div className="pl-3 pr-2">
        <p className="font-weight-medium mb-1">
          <a href="#">{title}</a>
        </p>
        <p className="font-weight-medium mb-1">
          <Badge
            className="mb-1"
            color={`outline-${actived ? 'success' : 'warning' }`}
            pill
          >
            {actived ? intl.messages['nav.notification-confirm']: intl.messages['nav.notification-pending']}
          </Badge>
        </p>
        {!actived && !owner_user_id && (
          <p className="text-muted text-small mb-1">
            <a href="#" style={{ textDecoration: 'underline' }} onClick={() => handleAcceptInvitation(id)}>
              {intl.messages['nav.notification-click-confirm']}
            </a>
          </p>
        )}
        <p className="text-muted mb-0 text-small">{date}</p>
      </div>
    </div>
  );
};

const TopnavNotifications = ({ notifications, createEvent, setCreateEvent }) => {
  const intl = useIntl();
  const [loading, setLoading] = useState(false);

  async function handleAcceptInvitation(inviteId) {
    setLoading(true);
    acceptInvitation(inviteId)
      .then((res) => {
        return res.data;
      })
      .then((data) => {
        setCreateEvent(!createEvent);
        setLoading(false);
        NotificationManager.success(
          '',
          intl.messages['nav.notification-confirm'],
          3000,
          null,
          null,
          ''
        );
      })
      .catch((error) => {
        setLoading(false);
        if (error?.response?.status === 403) {
          NotificationManager.warning(
            '',
            <IntlMessages id="notification.list-users-not-auth" />,
            3000,
            null,
            null,
            ''
          );
        }
      });
  }

  return (
    loading ?
      <div className="loading" /> : (
        <div className="position-relative d-inline-block align-middle">
          <UncontrolledDropdown className="dropdown-menu-right">
            <DropdownToggle
              className="header-icon notificationButton"
              color="empty"
            >
              <i className="simple-icon-bell" />
              <span className="count">{notifications.length}</span>
            </DropdownToggle>
            <DropdownMenu
              className="position-absolute mt-3 scroll"
              right
              id="notificationDropdown"
            >
              <PerfectScrollbar
                options={{ suppressScrollX: true, wheelPropagation: false }}
              >
                {notifications && notifications.map((notification, index) => {
                  return <NotificationItem key={index} {...notification} handleAcceptInvitation={handleAcceptInvitation} />;
                })}
                {notifications.length === 0 && (
                  <div className="d-flex flex-row mb-3 pb-3 border-bottom ">
                    <i className="simple-icon-paper-plane xsmall text-muted text-small" />
                    <div className="pl-3 pr-2">
                      <p className="font-weight-medium mb-1 text-muted text-small">{'Tudo tranquilo por aqui!'}</p>
                    </div>
                  </div>
                )}
              </PerfectScrollbar>
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
      )
  );
};

export default TopnavNotifications;
