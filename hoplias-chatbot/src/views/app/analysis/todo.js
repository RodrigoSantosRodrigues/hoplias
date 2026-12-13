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
import UpdateTodoModal from '../../../containers/pages/launch/UpdateTodoModal';
import ListPageListingTodo from '../../../containers/pages/launch/ListPageListingTodo';

import {
  getTodoList,
  getTodoListWithOrder,
  getTodoListSearch,
  selectedTodoItemsChange,
} from '../../../redux/actions';
import AddNewTodoModal from '../../../containers/pages/launch/AddNewTodoModal';
import TodoApplicationMenu from '../../../containers/pages/launch/TodoApplicationMenu';

import { getBySearch, update } from '../../../services/kariotype-service';
import { RolesKeys, Roles } from '../../../helpers/Roles';
import { calculateTotalPage } from '../../../helpers/Utils';

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

// const pageSizes = [4, 8, 12, 20];

const TodoApp = ({
  match,
  intl,
  searchKeyword,
  orderColumn,
  orderColumns,
  selectedItems,
  getTodoListAction,
  getTodoListWithOrderAction,
  getTodoListSearchAction,
  selectedTodoItemsChangeAction,
  role,
  label,
}) => {
  const [selectedOrderOption, setSelectedOrderOption] = useState({
    column: 'name',
    label: 'Nome do cariótipo',
  });
  const [currentPage, setCurrentPage] = useState(1);
  // const [totalItemCount, setTotalItemCount] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(4);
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
  const [modalOpenUpdate, setModalOpenUpdate] = useState(false);
  const [updateItem, setUpdateItem] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [search, setSearch] = useState('');

  const roleKey = RolesKeys[role];
  const roleLabel = Roles[role];

  useEffect(() => {
    async function fetchData() {
      getBySearch(
        selectedPageSize,
        selectedOrderOption,
        currentPage,
        search,
        startDate ? `${startDate.getFullYear()}-${startDate.getMonth() + 1}-${startDate.getDate()} ${startDate.getHours()}:${startDate.getMinutes()}:00.000000` : '',
        endDate ? `${endDate.getFullYear()}-${endDate.getMonth() + 1}-${endDate.getDate()} ${endDate.getHours()}:${endDate.getMinutes()}:00.000000` : '',
        '',
        ''
      )
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setTodoItems(data.items);
          setDisplayItems(data.items);
          setTotalPage(calculateTotalPage(data.total, data.page_size));
          // setTotalItemCount(data.total);
          setLoading(true);
        })
        .catch((error) => {
          setTodoItems([]);
          setDisplayItems([]);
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
  }, [addEvent, role, roleKey]);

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

  const editItem = () => {
    if (selectedItems.length === 1) {
      setUpdateItem(
        todoItems.find((item) => item.kariotypeModel.id === selectedItems[0])
      );
      setModalOpenUpdate(true);
    } else {
      NotificationManager.warning(
        '',
        <IntlMessages id="pages.selected-many-items" />,
        3000,
        null,
        null,
        ''
      );
    }
  };

  const handleModalUpdate = (id, status) => {
    setIdUpdate(id);
    setStatusUpdate(status);
    setModalBack(true);
  };

  const onContextMenuClick = (e, data) => {

  };

  const onContextMenu = (e, data) => {
   
  };

  const { messages } = intl;

  // const startIndex = (currentPage - 1) * selectedPageSize;
  // const end = currentPage * selectedPageSize;
  // const endIndex = end > totalItemCount ? totalItemCount : end;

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
                  <DropdownMenu right>
                    {selectedItems.length === 1 && (
                      <DropdownItem onClick={() => editItem()}>
                        <IntlMessages id="todo.action" />
                      </DropdownItem>
                    )}
                    {selectedItems.length >= 1 && (
                      <DropdownItem>
                        <IntlMessages id="todo.another-action" />
                      </DropdownItem>
                    )}
                  </DropdownMenu>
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
              {/* <div className="float-md-right pt-1">
                <span className="text-muted text-small mr-1">{`Exibindo ${startIndex}-${endIndex} de ${totalItemCount} `}</span>
                <UncontrolledDropdown className="d-inline-block">
                  <DropdownToggle caret color="outline-dark" size="xs">
                    {selectedPageSize}
                  </DropdownToggle>
                  <DropdownMenu right>
                    {pageSizes.map((size, index) => {
                      return (
                        <DropdownItem
                          key={index}
                          onClick={() => setSelectedPageSize(size)}
                        >
                          {size}
                        </DropdownItem>
                      );
                    })}
                  </DropdownMenu>
                </UncontrolledDropdown>
              </div> */}
            </Collapse>
          </div>
          <Separator className="mb-5" />
          <Row>
            {loading ? (
              <>
                <ListPageListingTodo
                  label={label}
                  currentPage={currentPage}
                  totalPage={totalPage}
                  onContextMenuClick={onContextMenuClick}
                  onContextMenu={onContextMenu}
                  onChangePage={setCurrentPage}
                  items={todoItems}
                  handleCheckChange={handleCheckChange}
                  handleModalUpdate={handleModalUpdate}
                  selectedItems={selectedItems}
                  edit={editItem}
                />
              </>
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
          roleLabel={roleLabel}
        />
      )}
      <AddNewTodoModal
        toggleModal={() => setModalOpen(!modalOpen)}
        modalOpen={modalOpen}
        setAddEvent={setAddEvent}
        addEvent={addEvent}
        role={roleKey}
      />
      {modalOpenUpdate && (
        <UpdateTodoModal
          modalOpen={modalOpenUpdate}
          toggleModal={() => setModalOpenUpdate(!modalOpenUpdate)}
          setAddEvent={setAddEvent}
          addEvent={addEvent}
          kariotype={updateItem}
        />
      )}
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
