import React, { useEffect, useState } from 'react';
import { NotificationManager } from '../../../../../components/common/react-notifications';
import AddNewModal from '../../../../../containers/pages/team/AddNewModal';
import ListPageHeading from '../../../../../containers/pages/team/ListPageHeading';
import ListPageListing from '../../../../../containers/pages/team/ListPageListing';
import UpdateTodoModal from '../../../../../containers/pages/team/UpdateTodoModal';
import DeletModal from '../../../../../containers/pages/team/DeletModal';
import ExitModal from '../../../../../containers/pages/team/ExitModal';
import IntlMessages from '../../../../../helpers/IntlMessages';
import { calculateTotalPage } from '../../../../../helpers/Utils';
import useMousetrap from '../../../../../hooks/use-mousetrap';
import { getBySearch } from '../../../../../services/team-service';

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const orderOptions = [
  { column: 'name', label: 'Nome' },
  { column: 'date', label: 'Data de criação' }
];
const pageSizes = [4, 8, 12, 20];

const DataListPages = ({ match }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [displayMode, setDisplayMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(4);
  const [selectedOrderOption, setSelectedOrderOption] = useState({
    column: 'name',
    label: 'Nome',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalOpenUpdate, setModalOpenUpdate] = useState(false);
  const [totalItemCount, setTotalItemCount] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState([]);
  const [items, setItems] = useState([]);
  const [lastChecked, setLastChecked] = useState(null);
  const [createdEvent, setCreatedEvent] = useState({});
  const [searchCick, setSearchClick] = useState(false);
  const [deletModal, setDeletModal] = useState(false);
  const [removeItens, setRemoveItens] = useState(false);
  const [exitModal, setExitModal] = useState(false);
  const [exitItens, setExitItens] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPageSize, selectedOrderOption]);

  useEffect(() => {
    async function fetchData() {
      getBySearch(selectedPageSize, selectedOrderOption, currentPage, search)
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setTotalPage(calculateTotalPage(data.total, data.page_size));
          setItems(data.teams);
          setSelectedItems([]);
          setTotalItemCount(data.total);
          setIsLoaded(true);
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
          } else {
            NotificationManager.error(
              <IntlMessages id="label.error" />,
              <IntlMessages id="notification.list-team" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
      setIsLoaded(true);
    }
    fetchData();
  }, [
    selectedPageSize,
    currentPage,
    selectedOrderOption,
    search,
    searchCick,
    createdEvent,
  ]);

  const onCheckItem = (event, id) => {
    if (
      event.target.tagName === 'A' ||
      (event.target.parentElement && event.target.parentElement.tagName === 'A')
    ) {
      return true;
    }
    if (lastChecked === null) {
      setLastChecked(id);
    }

    let selectedList = [...selectedItems];
    if (selectedList.includes(id)) {
      selectedList = selectedList.filter((x) => x !== id);
    } else {
      selectedList.push(id);
    }
    setSelectedItems(selectedList);

    if (event.shiftKey) {
      let newItems = [...items];
      const start = getIndex(id, newItems, 'id');
      const end = getIndex(lastChecked, newItems, 'id');
      newItems = newItems.slice(Math.min(start, end), Math.max(start, end) + 1);
      selectedItems.push(
        ...newItems.map((item) => {
          return item.id;
        })
      );
      selectedList = Array.from(new Set(selectedItems));
      setSelectedItems(selectedList);
    }
    document.activeElement.blur();
    return false;
  };

  const handleChangeSelectAll = (isToggle) => {
    if (selectedItems.length >= items.length) {
      if (isToggle) {
        setSelectedItems([]);
      }
    } else {
      setSelectedItems(items.map((x) => x.id));
    }
    document.activeElement.blur();
    return false;
  };

  const onContextMenuClick = (e, data) => {
  
  };

  const onContextMenu = (e, data) => {
    const clickedProductId = data.data;
    if (!selectedItems.includes(clickedProductId)) {
      setSelectedItems([clickedProductId]);
    }

    return true;
  };

  useMousetrap(['ctrl+a', 'command+a'], () => {
    handleChangeSelectAll(false);
  });

  useMousetrap(['ctrl+d', 'command+d'], () => {
    setSelectedItems([]);
    return false;
  });

  const editItem = () => {
    if (selectedItems.length === 1) {
      setSelectedItem(items.find((item) => item.id === selectedItems[0]));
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

  const deleteTeam = () => {
    if (selectedItems.length === 1) {
      setRemoveItens(() => {
        const updatedItems = items.filter((item) => selectedItems.includes(item.id));
        return updatedItems;
      });
      setDeletModal(true);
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

  const exitTeam = () => {
    if (selectedItems.length === 1) {
      setExitItens(() => {
        const updatedItems = items.filter((item) => selectedItems.includes(item.id));
        return updatedItems;
      });
      setExitModal(true);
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
  }

  const startIndex = (currentPage - 1) * selectedPageSize;
  const end = currentPage * selectedPageSize;
  const endIndex = end > totalItemCount ? totalItemCount : end;

  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <>
      <div className="disable-text-selection">
        <ListPageHeading
          heading="menu.team"
          displayMode={displayMode}
          changeDisplayMode={setDisplayMode}
          handleChangeSelectAll={handleChangeSelectAll}
          changeOrderBy={(column) => {
            setSelectedOrderOption(
              orderOptions.find((x) => x.column === column)
            );
          }}
          changePageSize={setSelectedPageSize}
          selectedPageSize={selectedPageSize}
          totalItemCount={totalItemCount}
          // selectedOrderOption={selectedOrderOption}
          match={match}
          startIndex={startIndex}
          endIndex={endIndex}
          selectedItemsLength={selectedItems ? selectedItems.length : 0}
          itemsLength={items ? items.length : 0}
          onSearchKey={(e) => {
            if (e === 'search') {
              setSearchClick(!searchCick);
            } else if (e.key === 'Enter') {
              setSearch(e.target.value.toLowerCase());
            }
          }}
          // orderOptions={orderOptions}
          pageSizes={pageSizes}
          toggleModal={() => setModalOpen(!modalOpen)}
          edit={editItem}
          onChangeValue={setSearch}
        />
        <AddNewModal
          modalOpen={modalOpen}
          toggleModal={() => setModalOpen(!modalOpen)}
          setCreatedEvent={setCreatedEvent}
          createdEvent={createdEvent}
        />
        {modalOpenUpdate && (
          <UpdateTodoModal
            modalOpen={modalOpenUpdate}
            toggleModal={() => setModalOpenUpdate(!modalOpenUpdate)}
            setAddEvent={setCreatedEvent}
            addEvent={createdEvent}
            team={selectedItem}
          />
        )}
        <ListPageListing
          items={items}
          displayMode={displayMode}
          selectedItems={selectedItems}
          selectedItemsLength={selectedItems ? selectedItems.length : 0}
          onCheckItem={onCheckItem}
          currentPage={currentPage}
          totalPage={totalPage}
          onContextMenuClick={onContextMenuClick}
          onContextMenu={onContextMenu}
          onChangePage={setCurrentPage}
          edit={editItem}
          deleteTeam={deleteTeam}
          exitTeam={exitTeam}
        />
      </div>
      {deletModal && (
        <DeletModal
          teams={removeItens}
          modalOpen={deletModal}
          toggleModal={() => setDeletModal(!deletModal)}
          setAddEvent={setCreatedEvent}
          addEvent={createdEvent}
        />
      )}
      {exitModal && (
        <ExitModal 
          teams={exitItens}
          modalOpen={exitModal}
          toggleModal={() => setExitModal(!exitModal)}
          setAddEvent={setCreatedEvent}
          addEvent={createdEvent}
        />
      )}
    </>
  );
};

export default DataListPages;
