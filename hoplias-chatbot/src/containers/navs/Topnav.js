/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-use-before-define */
import React, { useEffect, useState } from 'react';
import { injectIntl, useIntl } from 'react-intl';
import {
  UncontrolledDropdown,
  DropdownItem,
  DropdownToggle,
  DropdownMenu,
  Input,
} from 'reactstrap';
import { NavLink } from 'react-router-dom';
import { connect } from 'react-redux';
import styled from 'styled-components';

import {
  setContainerClassnames,
  clickOnMobileMenu,
  changeLocale,
} from '../../redux/actions';
import {
  menuHiddenBreakpoint,
  searchPath,
  localeOptions,
  isDarkSwitchActive,
  defaultColor,
  buyUrl,
} from '../../constants/defaultValues';
import { MobileMenuIcon, MenuIcon } from '../../components/svg';
import TopnavEasyAccess from './Topnav.EasyAccess';
import TopnavDarkSwitch from './Topnav.DarkSwitch';
import TopnavNotifications from './Topnav.Notifications';
import {
  clearLocalStorage,
  getCurrentUser,
  getCurrentColor,
  setSelectedAccount,
  getSelectedAccount,
  getDirection,
  setDirection,
} from '../../helpers/Utils';
import LogoNew from '../../assets/images/logo-new.png';
import LogoWhite from '../../assets/images/logo-new-white.png';
import IntlMessages from '../../helpers/IntlMessages';
import { NotificationManager } from '../../components/common/react-notifications';
import { getBySearch } from '../../services/team-service';
import { getBySearchNotification } from '../../services/notification-service';
import { roles } from '../../helpers/Roles';
import {rules } from '../../helpers/Rules';

const LogoDiv = styled.img`
  width: 120px;

  @media (max-width: 600px) {
    width: 20%;
  }

  @media (max-width:339px) {
    width: 15%;
  }

  @media (max-width:290px) {
    display: none;
  }
`;

const TopNav = ({
  intl,
  navigate,
  containerClassnames,
  menuClickCount,
  locale,
  selectedMenuHasSubItems,
  setContainerClassnamesAction,
  clickOnMobileMenuAction,
  changeLocaleAction,
}) => {
  //const intl = useIntl();
  const user = getCurrentUser();
  const colorTheme = getCurrentColor();
  const userMenu = { 
    type: 'default', 
    id: user.data.id, 
    name:  user.data.name.split(' ').slice(0, 2).join(' '), 
    roles, 
    rules  
  }

  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isInFullScreen, setIsInFullScreen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [teams, setTeams] = useState([]);
  const [team, setTeam] = useState(getSelectedAccount());
  const [notifications, setNotifications] = useState([]);
  const [createEvent, setCreateEvent] = useState(false);

  useEffect(() => {
    async function fetchData() {
      getBySearch(
        20,
        { column: '-created_at' },
        1,
        ''
      )
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          const items = data.teams.map(item => ({
            ...item,
            type: 'team'
          }));

          items.push(userMenu)
          setTeams(items);
          setTimeout(setIsLoaded(true), 3000);
        })
        .catch((error) => {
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
      setTimeout(setIsLoaded(true), 3000);
    }
    fetchData();
  }, [createEvent]);

  useEffect(() => {
    async function fetchData() {
      getBySearchNotification(
        20,
        { column: '-created_at' },
        1,
        ''
      )
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          const items = data.invitations.invitations.map(item => ({
            ...item,
            title: item.owner_user_id ? intl.messages['nav.notification-add-new-member']  :  intl.messages['nav.notification-added-new-member'] ,
            date: Date(item.created_at).toLocaleString('pt-BR')
          }));
          setNotifications(items);
        })
        .catch((error) => {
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
    fetchData();
  }, [createEvent]);

  const handleChangeTeam = (item) => {
    setTeam(item);
    setSelectedAccount(item)
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  const handleChangeLocale = (_locale, direction) => {
    changeLocaleAction(_locale);

    const currentDirection = getDirection().direction;
    if (direction !== currentDirection) {
      setDirection(direction);
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  const search = () => {
    navigate(`${searchPath}/specie/start?keyWord=${searchKeyword}`);
    setSearchKeyword('');
  };

  const isInFullScreenFn = () => {
    return (
      (document.fullscreenElement && document.fullscreenElement !== null) ||
      (document.webkitFullscreenElement &&
        document.webkitFullscreenElement !== null) ||
      (document.mozFullScreenElement &&
        document.mozFullScreenElement !== null) ||
      (document.msFullscreenElement && document.msFullscreenElement !== null)
    );
  };

  const handleSearchIconClick = (e) => {
    if (window.innerWidth < menuHiddenBreakpoint) {
      let elem = e.target;
      if (!e.target.classList.contains('search')) {
        if (e.target.parentElement.classList.contains('search')) {
          elem = e.target.parentElement;
        } else if (
          e.target.parentElement.parentElement.classList.contains('search')
        ) {
          elem = e.target.parentElement.parentElement;
        }
      }

      if (elem.classList.contains('mobile-view')) {
        search();
        elem.classList.remove('mobile-view');
        removeEventsSearch();
      } else {
        elem.classList.add('mobile-view');
        addEventsSearch();
      }
    } else {
      search();
      // localStorage.setItem('data_search', JSON.stringify(searchKeyword));
    }
    e.stopPropagation();
  };

  const handleDocumentClickSearch = (e) => {
    let isSearchClick = false;
    if (
      e.target &&
      e.target.classList &&
      (e.target.classList.contains('navbar') ||
        e.target.classList.contains('simple-icon-magnifier'))
    ) {
      isSearchClick = true;
      if (e.target.classList.contains('simple-icon-magnifier')) {
        search();
      }
    } else if (
      e.target.parentElement &&
      e.target.parentElement.classList &&
      e.target.parentElement.classList.contains('search')
    ) {
      isSearchClick = true;
    }

    if (!isSearchClick) {
      const input = document.querySelector('.mobile-view');
      if (input && input.classList) input.classList.remove('mobile-view');
      removeEventsSearch();
      setSearchKeyword('');
    }
  };

  const removeEventsSearch = () => {
    document.removeEventListener('click', handleDocumentClickSearch, true);
  };

  const addEventsSearch = () => {
    document.addEventListener('click', handleDocumentClickSearch, true);
  };

  const handleSearchInputKeyPress = (e) => {
    if (e.key === 'Enter') {
      search();
    }
  };

  const toggleFullScreen = () => {
    const isFS = isInFullScreenFn();
    const docElm = document.documentElement;
    if (!isFS) {
      if (docElm.requestFullscreen) {
        docElm.requestFullscreen();
      } else if (docElm.mozRequestFullScreen) {
        docElm.mozRequestFullScreen();
      } else if (docElm.webkitRequestFullScreen) {
        docElm.webkitRequestFullScreen();
      } else if (docElm.msRequestFullscreen) {
        docElm.msRequestFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
    setIsInFullScreen(!isFS);
  };

  const handleLogout = () => {
    clearLocalStorage();
    navigate('/');
  };

  const handleAccount = () => {
    navigate('/app/profile/pages/user/account');
  };

  const handleTeamPage = () => {
    navigate('/app/settings/pages/team/data-list');
  };

  const menuButtonClick = (e, _clickCount, _conClassnames) => {
    e.preventDefault();

    setTimeout(() => {
      const event = document.createEvent('HTMLEvents');
      event.initEvent('resize', false, false);
      window.dispatchEvent(event);
    }, 350);
    setContainerClassnamesAction(
      _clickCount + 1,
      _conClassnames,
      selectedMenuHasSubItems
    );
  };

  const mobileMenuButtonClick = (e, _containerClassnames) => {
    e.preventDefault();
    clickOnMobileMenuAction(_containerClassnames);
  };

  const updateScreenSize = () => {
    setIsSmallScreen(window.innerWidth < 450);
  };

  useEffect(() => {
    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);

    return () => window.removeEventListener('resize', updateScreenSize);
  }, []);

  const { messages } = intl;
  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <nav className="navbar fixed-top">
      <div className="d-flex align-items-center navbar-left">
        <NavLink
          to="#"
          location={{}}
          className="menu-button d-none d-md-block"
          onClick={(e) =>
            menuButtonClick(e, menuClickCount, containerClassnames)
          }
        >
          <MenuIcon />
        </NavLink>
        <NavLink
          to="#"
          location={{}}
          className="menu-button-mobile d-xs-block d-sm-block d-md-none"
          onClick={(e) => mobileMenuButtonClick(e, containerClassnames)}
        >
          <MobileMenuIcon />
        </NavLink>
        {/* <div className="search">
          <Input
            name="searchKeyword"
            id="searchKeyword"
            placeholder={messages['menu.search-app']}
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            onKeyPress={(e) => handleSearchInputKeyPress(e)}
          />
          <span
            className="search-icon"
            onClick={(e) => handleSearchIconClick(e)}
          >
            <i className="simple-icon-magnifier" />
          </span>
        </div> */}
        <div className="d-inline-block">
          <UncontrolledDropdown className="ml-2">
            <DropdownToggle
              caret
              color="light"
              size="sm"
              className="language-button"
              right
            >
              <span className="name">{locale.toUpperCase()}</span>
            </DropdownToggle>
            <DropdownMenu className="mt-3" right>
              {localeOptions.map((l) => {
                return (
                  <DropdownItem
                    onClick={() => handleChangeLocale(l.id, l.direction)}
                    key={l.id}
                  >
                    {l.name}
                  </DropdownItem>
                );
              })}
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
        {/* <div className="position-relative d-none d-none d-lg-inline-block">
          <a
            className="btn btn-outline-primary btn-sm ml-2"
            target="_top"
            href={buyUrl}
          >
            <IntlMessages id="user.buy" />
          </a>
        </div> */}
      </div>
      <LogoDiv
        src={colorTheme !== defaultColor ? LogoWhite : LogoNew}
        alt="Logo hoplias"
      />
      <div className="navbar-right">
        <div className="header-icons d-inline-block align-middle">
          {isDarkSwitchActive && !isSmallScreen && <TopnavDarkSwitch />}
        </div>
        <div className="position-relative d-inline-block align-middle">
          <UncontrolledDropdown className="dropdown-menu-right">
            <DropdownToggle className="header-icon" color="empty">
              <i className="simple-icon-grid" />
            </DropdownToggle>
            <DropdownMenu
              className="position-absolute mt-3"
              right
              id="iconMenuDropdown"
            >
              <div className="icon-menu-item">
                {isDarkSwitchActive && isSmallScreen && <TopnavDarkSwitch />}
              </div>

              <div className="icon-menu-item">
              {isSmallScreen && <TopnavNotifications notifications={notifications} createEvent={createEvent} setCreateEvent={setCreateEvent} />}
              </div>
              <NavLink to="/app/analysis/editor" className="icon-menu-item">
                <i className="iconsminds-dna-2 d-block" />{' '}
                <IntlMessages id="menu.mount-kariotype" />
              </NavLink>

              <NavLink to="/app/analysis/data-editor" className="icon-menu-item">
                <i className="iconsminds-coding d-block" />{' '}<br/>
                <IntlMessages id="menu.editor-ideogram" />
              </NavLink>
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
        { !isSmallScreen && <TopnavNotifications notifications={notifications} createEvent={createEvent} setCreateEvent={setCreateEvent} /> }
        <div className="header-icons d-inline-block align-middle">
          <button
            className="header-icon btn btn-empty d-none d-sm-inline-block"
            type="button"
            id="fullScreenButton"
            onClick={toggleFullScreen}
          >
            {isInFullScreen ? (
              <i className="simple-icon-size-actual d-block" />
            ) : (
              <i className="simple-icon-size-fullscreen d-block" />
            )}
          </button>
          <span
            className="vertical-bar custom-hide-mobile"
            style={{
              borderLeft:
                colorTheme !== defaultColor
                  ? '2px solid #8f8f8f'
                  : '2px solid #ECECEC',
            }}
          />
        </div>
        <div className="user d-inline-block align-middle">
          <UncontrolledDropdown className="dropdown-menu-right">
            <DropdownToggle className="p-0" color="empty">
              <div className="d-flex align-items-center">
                <div className="text-center custom-hide-mobile">
                  <div className="d-inline-block">
                    <UncontrolledDropdown className="ml-2">
                      <DropdownToggle
                        caret
                        color="light"
                        size="sm"
                        className="language-button"
                      >
                        <span className="name">{team.name}</span>
                      </DropdownToggle>
                    </UncontrolledDropdown>
                  </div>
                </div>
                <div>
                  <img alt="Profile" src="/assets/img/profiles/user.png" />
                </div>
              </div>
            </DropdownToggle>
            <DropdownMenu className="mt-3" right>
              {/* <div className="d-flex flex-row mb-3 pb-3 border-bottom " style={{ paddingLeft: '1rem', paddingTop: '1rem' }}>
                <i className="simple-icon-share xsmall text-muted text-small" />
                <div className="pl-3 pr-2" onClick={() => handleTeamPage()}>
                  <p className="font-weight-medium mb-1 text-muted text-small">{messages['nav.menu-space-team']}</p>
                </div>
              </div>
              {teams.map((l) => {
                return (
                  <DropdownItem
                    onClick={() => handleChangeTeam(l)}
                    key={l.id}
                  >
                    {l.name}
                  </DropdownItem>
                );
              })} */}
              <DropdownItem divider />
              <DropdownItem onClick={() => handleAccount()}>
                {messages['nav.menu-my-account']}
              </DropdownItem>
              <DropdownItem divider />
              <DropdownItem onClick={() => handleLogout()}>{messages['nav.menu-exit-account']}</DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>
        </div>
      </div>
    </nav>
  );
};

const mapStateToProps = ({ menu, settings }) => {
  const { containerClassnames, menuClickCount, selectedMenuHasSubItems } = menu;
  const { locale } = settings;
  return {
    containerClassnames,
    menuClickCount,
    selectedMenuHasSubItems,
    locale,
  };
};
export default injectIntl(
  connect(mapStateToProps, {
    setContainerClassnamesAction: setContainerClassnames,
    clickOnMobileMenuAction: clickOnMobileMenu,
    changeLocaleAction: changeLocale,
  })(TopNav)
);
