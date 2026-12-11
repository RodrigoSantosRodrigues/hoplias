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
  deleteSpecie,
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
              deleteSpecie={deleteSpecie}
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
              deleteSpecie={deleteSpecie}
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
            deleteSpecie={deleteSpecie}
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
