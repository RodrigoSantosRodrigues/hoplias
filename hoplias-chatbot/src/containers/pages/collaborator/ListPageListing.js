import React from 'react';
import { Row } from 'reactstrap';
import ContextMenuContainer from './ContextMenuContainer';
import DataListView from './DataListView';
import ImageListView from './ImageListView';
import Pagination from './Pagination';
import ThumbListView from './ThumbListView';

function collect(props) {
  return { data: props.data };
}

const ListPageListing = ({
  items,
  displayMode,
  selectedItems,
  selectedItemsLength,
  onCheckItem,
  currentPage,
  totalPage,
  onContextMenuClick,
  onContextMenu,
  onChangePage,
  edit,
  deleteUser,
  setModalBack,
}) => {
  return (
    <Row>
      {items.map((item) => {
        if (displayMode === 'imagelist') {
          return (
            <ImageListView
              deleteUser={deleteUser}
              edit={edit}
              key={item.id}
              item={item}
              selectedItems={selectedItems}
              isSelect={selectedItems.includes(item.id)}
              onCheckItem={onCheckItem}
              collect={collect}
              selectedItemsLength={selectedItemsLength}
              setModalBack={setModalBack}
            />
          );
        }
        if (displayMode === 'thumblist') {
          return (
            <ThumbListView
              key={item.id}
              item={item}
              selectedItems={selectedItems}
              isSelect={selectedItems.includes(item.id)}
              collect={collect}
              onCheckItem={onCheckItem}
              edit={edit}
              selectedItemsLength={selectedItemsLength}
              setModalBack={setModalBack}
              deleteUser={deleteUser}
            />
          );
        }
        return (
          <DataListView
            key={item.id}
            item={item}
            selectedItems={selectedItems}
            isSelect={selectedItems.includes(item.id)}
            onCheckItem={onCheckItem}
            collect={collect}
            edit={edit}
            setModalBack={setModalBack}
            deleteUser={deleteUser}
          />
        );
      })}
      <Pagination
        currentPage={currentPage}
        totalPage={totalPage}
        onChangePage={(i) => onChangePage(i)}
      />
      <ContextMenuContainer
        onContextMenuClick={onContextMenuClick}
        onContextMenu={onContextMenu}
      />
    </Row>
  );
};

export default React.memo(ListPageListing);
