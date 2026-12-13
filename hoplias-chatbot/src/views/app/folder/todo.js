/* eslint-disable react/no-array-index-key */
import React, { useState, useEffect } from 'react';
import {
  Row,
  Button,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownItem,
  DropdownMenu,
  Collapse,
  ButtonDropdown,
  Input,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from 'reactstrap';

import { injectIntl } from 'react-intl';
import { connect } from 'react-redux';

import IntlMessages from '../../../helpers/IntlMessages';
import { Colxx, Separator } from '../../../components/common/CustomBootstrap';
import Breadcrumb from '../../../containers/navs/Breadcrumb';
import { NotificationManager } from '../../../components/common/react-notifications';

import {
  getTodoList,
  getTodoListWithOrder,
  getTodoListSearch,
  selectedTodoItemsChange,
} from '../../../redux/actions';
import TodoListItem from '../../../components/applications/TodoListItem';
import AddNewTodoModal from '../../../containers/pages/folder/AddNewTodoModal';
import TodoApplicationMenu from '../../../containers/pages/folder/TodoApplicationMenu';

import { get, update } from '../../../services/kariotype-service';
import { RolesKeys } from '../../../helpers/Roles';

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const TodoApp = ({
  match,
  intl,
  // todoItems,
  searchKeyword,
  // loading,
  orderColumn,
  orderColumns,
  selectedItems,
  getTodoListAction,
  getTodoListWithOrderAction,
  getTodoListSearchAction,
  selectedTodoItemsChangeAction,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [dropdownSplitOpen, setDropdownSplitOpen] = useState(false);
  const [displayOptionsIsOpen, setDisplayOptionsIsOpen] = useState(true);
  const [lastChecked, setLastChecked] = useState(null);
  const [loading, setLoading] = useState(false);
  const [todoItems, setTodoItems] = useState([]);
  const [displayItems, setDisplayItems] = useState([]);
  const [addEvent, setAddEvent] = useState(false);
  const [modalBack, setModalBack] = useState(false);
  const [statusUpdate, setStatusUpdate] = useState(null);
  const [idUpdate, setIdUpdate] = useState(null);

  useEffect(() => {
    async function fetchData() {
      get(RolesKeys.SECRETARY_ECONOMIC_DEVELOPMENT_AGRICULTURE_ENVIRONMENT)
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setTodoItems(data);
          setDisplayItems(data);
          setLoading(true);
        })
        .catch((error) => {
          if (error?.response?.status === 403) {
            setLoading(true);
            NotificationManager.warning(
              '',
              <IntlMessages id="unauthorized.title" />,
              3000,
              null,
              null,
              ''
            );
          } else {
            setLoading(true);
            NotificationManager.error(
              <IntlMessages id="label.error" />,
              <IntlMessages id="notification.list-users" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
      setLoading(true);
    }
    fetchData();
  }, [addEvent]);

  useEffect(() => {
    document.body.classList.add('right-menu');
    getTodoListAction();

    return () => {
      document.body.classList.remove('right-menu');
    };
  }, [getTodoListAction]);

  const handleCheckChange = (event, id) => {
    if (lastChecked == null) {
      setLastChecked(id);
    }

    let selectedList = Object.assign([], selectedItems);
    if (selectedList.includes(id)) {
      selectedList = selectedList.filter((x) => x !== id);
    } else {
      selectedList.push(id);
    }
    selectedTodoItemsChangeAction(selectedList);

    if (event.shiftKey) {
      let items = todoItems;
      const start = getIndex(id, items, 'id');
      const end = getIndex(lastChecked, items, 'id');
      items = items.slice(Math.min(start, end), Math.max(start, end) + 1);
      selectedList.push(
        ...items.map((item) => {
          return item.kariotypeModel.id;
        })
      );
      selectedList = Array.from(new Set(selectedList));
      selectedTodoItemsChangeAction(selectedList);
    }
  };

  const handleChangeSelectAll = () => {
    if (!loading) {
      if (selectedItems.length >= todoItems.length) {
        selectedTodoItemsChangeAction([]);
      } else {
        selectedTodoItemsChangeAction(todoItems.map((x) => x.kariotypeModel.id));
      }
    }
  };

  const handleUpdatekariotype = async () => {
    setLoading(false);
    update(idUpdate, { status: statusUpdate })
      .then((res) => {
        return res.data;
      })
      .then(() => {
        setLoading(true);
        setAddEvent(!addEvent);
        setModalBack(false);
      })
      .catch((error) => {
        if (error?.response?.status === 403) {
          setLoading(true);
          setModalBack(false);
          NotificationManager.warning(
            '',
            <IntlMessages id="unauthorized.title" />,
            3000,
            null,
            null,
            ''
          );
        } else {
          setLoading(true);
          setModalBack(false);
          NotificationManager.error(
            <IntlMessages id="label.error" />,
            <IntlMessages id="todo.update-kariotype-error" />,
            3000,
            null,
            null,
            ''
          );
        }
      });
  };

  const handleModalUpdate = (id, status) => {
    setIdUpdate(id);
    setStatusUpdate(status);
    setModalBack(true);
  };

  const { messages } = intl;

  return (
    <>
      <Row className="app-row survey-app">
        <Modal
          isOpen={modalBack}
          toggle={() => setModalBack(!modalBack)}
          backdrop={modalBack}
        >
          <ModalHeader>Confirmação</ModalHeader>
          <ModalBody>Você está alterando o status de um Lançamento.</ModalBody>
          <ModalFooter>
            <Button color="primary" onClick={() => setModalBack(false)}>
              Cancelar
            </Button>{' '}
            <Button color="secondary" onClick={() => handleUpdatekariotype()}>
              Continuar
            </Button>
          </ModalFooter>
        </Modal>
        <Colxx xxs="12">
          <div className="mb-2">
            <h1>
              <IntlMessages id="menu.todo" />
            </h1>
            {loading && (
              <div className="text-zero top-right-button-container">
                <Button
                  color="primary"
                  size="lg"
                  className="top-right-button"
                  onClick={() => setModalOpen(true)}
                >
                  <IntlMessages id="todo.add-new" />
                </Button>{' '}
                <ButtonDropdown
                  isOpen={dropdownSplitOpen}
                  toggle={() => setDropdownSplitOpen(!dropdownSplitOpen)}
                >
                  <div className="btn btn-primary btn-lg pl-4 pr-0 check-button check-all">
                    <Input
                      className="custom-checkbox mb-0 d-inline-block"
                      type="checkbox"
                      id="checkAll"
                      checked={selectedItems.length >= todoItems.length}
                      onClick={() => handleChangeSelectAll()}
                      onChange={() => handleChangeSelectAll()}
                      label={
                        <span
                          className={`custom-control-label ${
                            selectedItems.length > 0 &&
                            selectedItems.length < todoItems.length
                              ? 'indeterminate'
                              : ''
                          }`}
                        />
                      }
                    />
                  </div>
                  <DropdownToggle
                    caret
                    color="primary"
                    className="dropdown-toggle-split btn-lg"
                  />
                  {/* <DropdownMenu right>
                    <DropdownItem>
                      <IntlMessages id="todo.action" />
                    </DropdownItem>
                    <DropdownItem>
                      <IntlMessages id="todo.another-action" />
                    </DropdownItem>
                  </DropdownMenu> */}
                </ButtonDropdown>
              </div>
            )}
            <Breadcrumb match={match} />
          </div>

          <div className="mb-2">
            <Button
              color="empty"
              className="pt-0 pl-0 d-inline-block d-md-none"
              onClick={() => setDisplayOptionsIsOpen(!displayOptionsIsOpen)}
            >
              <IntlMessages id="todo.display-options" />{' '}
              <i className="simple-icon-arrow-up align-middle" />
            </Button>
            <Collapse
              id="displayOptions"
              className="d-md-block"
              isOpen={displayOptionsIsOpen}
            >
              <div className="d-block mb-2 d-md-inline-block">
                <UncontrolledDropdown className="mr-1 float-md-left btn-group mb-1">
                  <DropdownToggle caret color="outline-dark" size="xs">
                    <IntlMessages id="todo.orderby" />
                    {orderColumn ? orderColumn.label : ''}
                  </DropdownToggle>
                  <DropdownMenu>
                    {orderColumns.map((o, index) => {
                      return (
                        <DropdownItem
                          key={index}
                          onClick={() => getTodoListWithOrderAction(o.column)}
                        >
                          {o.label}
                        </DropdownItem>
                      );
                    })}
                  </DropdownMenu>
                </UncontrolledDropdown>
                <div className="search-sm d-inline-block float-md-left mr-1 mb-1 align-top">
                  <input
                    type="text"
                    name="keyword"
                    id="search"
                    placeholder={messages['menu.search']}
                    defaultValue={searchKeyword}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        getTodoListSearchAction(e.target.value);
                      }
                    }}
                  />
                </div>
              </div>
            </Collapse>
          </div>
          <Separator className="mb-5" />
          <Row>
            {loading ? (
              todoItems.map((item, index) => (
                <TodoListItem
                  key={`todo_item_${index}`}
                  data={item}
                  handleCheckChange={handleCheckChange}
                  isSelected={
                    loading ? selectedItems.includes(item.kariotypeModel.id) : false
                  }
                  handleModalUpdate={handleModalUpdate}
                />
              ))
            ) : (
              <div className="loading" />
            )}
          </Row>
        </Colxx>
      </Row>
      {loading && (
        <TodoApplicationMenu
          todoItems={todoItems}
          loading={loading}
          setLoading={setLoading}
          setTodoItems={setTodoItems}
          displayItems={displayItems}
        />
      )}
      <AddNewTodoModal
        toggleModal={() => setModalOpen(!modalOpen)}
        modalOpen={modalOpen}
        setAddEvent={setAddEvent}
        addEvent={addEvent}
      />
    </>
  );
};

const mapStateToProps = ({ todoApp }) => {
  const {
    todoItems,
    searchKeyword,
    loading,
    orderColumn,
    orderColumns,
    selectedItems,
  } = todoApp;
  return {
    todoItems,
    searchKeyword,
    loading,
    orderColumn,
    orderColumns,
    selectedItems,
  };
};
export default injectIntl(
  connect(mapStateToProps, {
    getTodoListAction: getTodoList,
    getTodoListWithOrderAction: getTodoListWithOrder,
    getTodoListSearchAction: getTodoListSearch,
    selectedTodoItemsChangeAction: selectedTodoItemsChange,
  })(TodoApp)
);
