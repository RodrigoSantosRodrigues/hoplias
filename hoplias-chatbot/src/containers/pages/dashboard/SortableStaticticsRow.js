import React, { useEffect, useState } from 'react';
import { ReactSortable } from 'react-sortablejs';

import { Colxx } from '../../../components/common/CustomBootstrap';
import RadialProgressCard from '../../../components/cards/RadialProgressCard';

const SortableStaticticsRow = ({ messages, kariotypes }) => {
  const [state, setState] = useState([
    {
      key: 1,
      title: 'dashboards.status-pending',
      percent: kariotypes.filter((item) => item.kariotypeModel.status === 'PENDING')
        .length,
    },
    {
      key: 2,
      title: 'dashboards.status-done',
      percent: kariotypes.filter((item) => item.kariotypeModel.status === 'COMPLETED')
        .length,
    },
    {
      key: 3,
      title: 'dashboards.status-canceled',
      percent: kariotypes.filter((item) => item.kariotypeModel.status === 'CANCELED')
        .length,
    },
  ]);

  useEffect(() => {
    setState([
      {
        key: 1,
        title: 'dashboards.status-pending',
        percent: kariotypes.filter((item) => item.kariotypeModel.status === 'PENDING')
          .length,
      },
      {
        key: 2,
        title: 'dashboards.status-done',
        percent: kariotypes.filter((item) => item.kariotypeModel.status === 'COMPLETED')
          .length,
      },
      {
        key: 3,
        title: 'dashboards.status-canceled',
        percent: kariotypes.filter((item) => item.kariotypeModel.status === 'CANCELED')
          .length,
      },
    ]);
  }, [kariotypes]);

  return (
    <ReactSortable
      list={state}
      setList={setState}
      options={{ handle: '.handle' }}
      className="row"
    >
      {state.map((x) => {
        return (
          <Colxx xl="4" lg="6" className="mb-4" key={x.key}>
            <RadialProgressCard
              title={messages[x.title]}
              percent={x.percent}
              isSortable
            />
          </Colxx>
        );
      })}
    </ReactSortable>
  );
};
export default SortableStaticticsRow;
