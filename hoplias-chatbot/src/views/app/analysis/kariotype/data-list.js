import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useNavigate } from 'react-router-dom';

import { NotificationManager } from '../../../../components/common/react-notifications';
import AddNewModal from '../../../../containers/pages/launch/AddNewTodoModal';
import ListPageHeading from '../../../../containers/pages/launch/ListPageHeading';
import ListPageListing from '../../../../containers/pages/launch/ListPageListing';
import UpdateTodoModal from '../../../../containers/pages/launch/UpdateTodoModal';
import DeletModal from '../../../../containers/pages/launch/DeletModal';
import IntlMessages from '../../../../helpers/IntlMessages';
import { RolesKeys } from '../../../../helpers/Roles';
import { calculateTotalPage } from '../../../../helpers/Utils';
import useMousetrap from '../../../../hooks/use-mousetrap';
import { getBySearch } from '../../../../services/kariotype-service';

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const pageSizes = [4, 8, 12, 20];

const DataListPages = ({ match, label }) => {
  const intl = useIntl();
  const navigate = useNavigate();

  const orderOptions = [
    { column: 'name', label: intl.messages['kariotype.name-kario-order'] },
    { column: 'date', label: intl.messages['kariotype.nmame-date-lan-order'] },
  ];

  const [isLoaded, setIsLoaded] = useState(false);
  const [displayMode, setDisplayMode] = useState('imagelist');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPageSize, setSelectedPageSize] = useState(4);
  const [selectedOrderOption, setSelectedOrderOption] = useState({
    column: 'name',
    label: intl.messages['kariotype.name-kario-order'],
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalOpenUpdate, setModalOpenUpdate] = useState(false);
  const [totalItemCount, setTotalItemCount] = useState(0);
  const [totalPage, setTotalPage] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState([]);
  const [lastChecked, setLastChecked] = useState(null);
  const [createdEvent, setCreatedEvent] = useState(false);
  const [searchCick, setSearchClick] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectedOptionsCity, setSelectedOptionsCity] = useState(null);
  const [selectedOptionsStatus, setSelectedOptionsStatus] = useState(null);
  const [deletModal, setDeletModal] = useState(false);
  const [removeItens, setRemoveItens] = useState(false);
  const [searching, setSearching] = useState(false);
  
  useEffect(() => {
    setStartDate(startDate);
    setEndDate(endDate);
    setSelectedOptionsCity(selectedOptionsCity);
    setSelectedOptionsStatus(selectedOptionsStatus);
  }, [startDate, endDate, selectedOptionsCity, selectedOptionsStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPageSize, selectedOrderOption]);

  useEffect(() => {
    async function fetchData() {
      setSearching(true);
      getBySearch(
        selectedPageSize,
        selectedOrderOption,
        currentPage,
        search,
        startDate ? `${startDate.getFullYear()}-${startDate.getMonth() + 1}-${startDate.getDate()} ${startDate.getHours()}:${startDate.getMinutes()}:00.000000` : '',
        endDate ? `${endDate.getFullYear()}-${endDate.getMonth() + 1}-${endDate.getDate()} ${endDate.getHours()}:${endDate.getMinutes()}:00.000000` : '',
        selectedOptionsCity ? selectedOptionsCity.value : '',
        selectedOptionsStatus ? selectedOptionsStatus.value : ''
      )
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setTotalPage(calculateTotalPage(data.total, data.page_size));
          setItems(data.items);
          setSelectedItems([]);
          setTotalItemCount(data.total);
          setIsLoaded(true);
          setSearching(false);
        })
        .catch((error) => {
          setIsLoaded(true);
          setSearching(false);
          setTotalPage(1);
          setItems([]);
          setSelectedItems([]);
          setTotalItemCount(0);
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
              <IntlMessages id="notification.list-error" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
    }
    fetchData();
  }, [
    selectedPageSize,
    currentPage,
    selectedOrderOption,
    search,
    createdEvent,
    startDate,
    endDate,
    selectedOptionsCity,
    selectedOptionsStatus,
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

  const onContextMenuClick = (e, data) => {};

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
      setSelectedItem(
        items.find((item) => item.id === selectedItems[0])
      );
      navigate(`/app/analysis/data-editor?e=${selectedItems[0]}`);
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

  const deletekariotype = () => {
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
        {searching && (<div className="loading" />)}
        <ListPageHeading
          label={label}
          heading="menu.list-kariotype"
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
          edit={editItem}
          deletekariotype={deletekariotype}
          onChangeValue={setSearch}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          setSelectedOptionsCity={setSelectedOptionsCity}
          setSelectedOptionsStatus={setSelectedOptionsStatus}
          startDate={startDate}
          endDate={endDate}
          selectedOptionsCity={selectedOptionsCity}
          selectedOptionsStatus={selectedOptionsStatus}
        />
        {/* <AddNewModal
          modalOpen={modalOpen}
          toggleModal={() => setModalOpen(!modalOpen)}
          setAddEvent={setCreatedEvent}
          addEvent={createdEvent}
        /> */}
        {/* {modalOpenUpdate && (
          <UpdateTodoModal
            modalOpen={modalOpenUpdate}
            toggleModal={() => setModalOpenUpdate(!modalOpenUpdate)}
            setAddEvent={setCreatedEvent}
            addEvent={createdEvent}
            kariotype={selectedItem}
          />
        )} */}
        <ListPageListing
          label={label}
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
          deletekariotype={deletekariotype}
        />
        {deletModal && (
          <DeletModal
            kariotypes={removeItens}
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
