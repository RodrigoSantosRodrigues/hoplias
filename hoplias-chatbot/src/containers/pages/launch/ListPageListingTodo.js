import React from 'react';
// import { Row } from 'reactstrap';
// import Pagination from '../Pagination';
// import ContextMenuContainer from './ContextMenuContainer';
import DataListViewTodo from './DataListViewTodo';

const ListPageListingTodo = ({
  label,
  items,
  // currentPage,
  // totalPage,
  // onContextMenuClick,
  // onContextMenu,
  // onChangePage,
  handleCheckChange,
  handleModalUpdate,
  selectedItems,
  edit,
}) => {
  return (
    <>
      {items.map((item, index) => {
        return (
          <DataListViewTodo
            label={label}
            data={item}
            handleCheckChange={handleCheckChange}
            handleModalUpdate={handleModalUpdate}
            key={`todo_item_${index}`}
            selectedItems={selectedItems}
            isSelected={selectedItems.includes(item.id)}
            edit={edit}
          />
        );
      })}{' '}
      {/* <Pagination
        currentPage={currentPage}
        totalPage={totalPage}
        onChangePage={(i) => onChangePage(i)}
      />
      <ContextMenuContainer
        onContextMenuClick={onContextMenuClick}
        onContextMenu={onContextMenu}
      /> */}
    </>
  );
};

export default React.memo(ListPageListingTodo);
