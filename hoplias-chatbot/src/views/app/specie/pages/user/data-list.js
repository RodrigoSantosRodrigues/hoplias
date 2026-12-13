import React, { useEffect, useState } from 'react';
import { NotificationManager } from '../../../../../components/common/react-notifications';
import AddMultModal from '../../../../../containers/pages/specie/AddMultModal';
import AddNewModal from '../../../../../containers/pages/specie/AddNewModal';
import DeletModal from '../../../../../containers/pages/specie/DeletModal';
import ListPageHeading from '../../../../../containers/pages/specie/ListPageHeading';
import ListPageListing from '../../../../../containers/pages/specie/ListPageListing';
import IntlMessages from '../../../../../helpers/IntlMessages';
import { RulesKeys } from '../../../../../helpers/Rules';
import {
  calculateTotalPage,
  getCurrentUser,
} from '../../../../../helpers/Utils';
import useMousetrap from '../../../../../hooks/use-mousetrap';
import { getFilterspecies } from '../../../../../services/specie-service';

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const orderOptions = [
  { column: 'name', label: 'Nome da espécie' },
  { column: '-created_at', label: 'Data de criação' },
  { column: '-modified_at', label: 'Data de modificação' },
];
const pageSizes = [4, 8, 12, 20];

const DataListPages = ({ match }) => {
  // const userCurrent = getCurrentUser();
  // const { rules } = userCurrent.data;

  const [isLoaded, setIsLoaded] = useState(false);
  const [displayMode, setDisplayMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(4);
  const [selectedOrderOption, setSelectedOrderOption] = useState({
    column: '-created_at',
    label: 'Data de criação',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [totalItemCount, setTotalItemCount] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [items, setItems] = useState([]);
  const [lastChecked, setLastChecked] = useState(null);
  const [specie, setSpecie] = useState({});
  const [createdEvent, setCreatedEvent] = useState(false);
  const [searchCick, setSearchClick] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [deletModal, setDeletModal] = useState(false);
  const [removeItens, setRemoveItens] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPageSize, selectedOrderOption]);

  useEffect(() => {
    async function fetchData() {
      getFilterspecies(
        selectedPageSize,
        selectedOrderOption,
        currentPage,
        search
      )
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setTotalPage(calculateTotalPage(data.total, data.page_size));
          setItems(data.species);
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
              <IntlMessages id="notification.list-users-species" />,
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
    // eslint-disable-next-line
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
      setSpecie(items.find((item) => item.id === selectedItems[0]));
      setModalOpen(true);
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

  const deleteSpecie = () => {
    if (selectedItems.length >= 1) {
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

  const startIndex = (currentPage - 1) * selectedPageSize;
  const end = currentPage * selectedPageSize;
  const endIndex = end > totalItemCount ? totalItemCount : end;

  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <>
      <div className="disable-text-selection">
        <ListPageHeading
          heading="menu.list-data"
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
          selectedOrderOption={selectedOrderOption}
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
          orderOptions={orderOptions}
          pageSizes={pageSizes}
          toggleModal={() => setModalOpen(!modalOpen)}
          toggleImportModal={() => setImportModalOpen(!importModalOpen)}
          edit={editItem}
          deleteSpecie={deleteSpecie}
          onChangeValue={setSearch}
        />
        <>
          <AddMultModal
            toggleImportModal={() => setImportModalOpen(!importModalOpen)}
            setCreatedEvent={setCreatedEvent}
            createdEvent={createdEvent}
            modalOpen={importModalOpen}
          />
          <AddNewModal
            modalOpen={modalOpen}
            toggleModal={() => {
              setModalOpen(!modalOpen);
              setSpecie({});
            }}
            specie={specie}
            setCreatedEvent={setCreatedEvent}
            createdEvent={createdEvent}
          />
        </>
        <ListPageListing
          items={items}
          displayMode={displayMode}
          selectedItems={selectedItems}
          onCheckItem={onCheckItem}
          currentPage={currentPage}
          totalPage={totalPage}
          onContextMenuClick={onContextMenuClick}
          onContextMenu={onContextMenu}
          onChangePage={setCurrentPage}
          edit={editItem}
          deleteSpecie={deleteSpecie}
        />
        {deletModal && (
          <DeletModal
            species={removeItens}
            modalOpen={deletModal}
            toggleModal={() => setDeletModal(!deletModal)}
            setAddEvent={setCreatedEvent}
            addEvent={createdEvent}
          />
        )}
      </div>
    </>
  );
};

export default DataListPages;
