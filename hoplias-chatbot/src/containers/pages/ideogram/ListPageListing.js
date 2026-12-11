import React from 'react';
import { Row } from 'reactstrap';
import Pagination from '../Pagination';
import ContextMenuContainer from './ContextMenuContainer';
import DataListView from './DataListView';

function collect(props) {
  return { data: props.data };
}

const ListPageListing = ({
  label,
  role,
  items,
  selectedItems,
  onCheckItem,
  currentPage,
  totalPage,
  onContextMenuClick,
  onContextMenu,
  onChangePage,
  edit,
  deleteideogram,
}) => {
  return (
    <Row>
      {items.map((item) => {
        return (
          <DataListView
            label={label}
            role={role}
            key={item.id}
            item={item}
            isSelect={selectedItems.includes(item.id)}
            selectedItems={selectedItems}
            onCheckItem={onCheckItem}
            collect={collect}
            edit={edit}
            deleteideogram={deleteideogram}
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
