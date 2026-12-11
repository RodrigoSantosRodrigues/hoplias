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
  onCheckItem,
  currentPage,
  totalPage,
  onContextMenuClick,
  onContextMenu,
  onChangePage,
  edit,
  deleteAddress,
}) => {
  return (
    <Row>
      {items.map((item) => {
        if (displayMode === 'imagelist') {
          return (
            <ImageListView
              key={item.id}
              item={item}
              selectedItems={selectedItems}
              isSelect={selectedItems.includes(item.id)}
              collect={collect}
              onCheckItem={onCheckItem}
              edit={edit}
              deleteAddress={deleteAddress}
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
              deleteAddress={deleteAddress}
            />
          );
        }
        return (
          <DataListView
            key={item.id}
            item={item}
            selectedItems={selectedItems}
            isSelect={selectedItems.includes(item.id)}
            edit={edit}
            onCheckItem={onCheckItem}
            collect={collect}
            deleteAddress={deleteAddress}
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
