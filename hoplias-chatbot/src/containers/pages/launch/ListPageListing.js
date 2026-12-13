import React from 'react';
import { Row } from 'reactstrap';
import Pagination from '../Pagination';
import ContextMenuContainer from './ContextMenuContainer';
import DataListView from './DataListView';
import ImageListView from './ImageListView';
import ThumbListView from './ThumbListView';

function collect(props) {
  return { data: props.data };
}

const ListPageListing = ({
  label,
  role,
  displayMode,
  items,
  selectedItems,
  onCheckItem,
  currentPage,
  totalPage,
  onContextMenuClick,
  onContextMenu,
  onChangePage,
  edit,
  deletekariotype,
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
              deletekariotype={deletekariotype}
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
              deletekariotype={deletekariotype}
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
            deletekariotype={deletekariotype}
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
