import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function getBySearchNotification(
  selectedPageSize,
  selectedOrderOption,
  currentPage,
  search
) {
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('api-token')}`,
    },
  };

  const res = apiService.get(
    `notification/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}`,
    config
  );
  return res;
}

export { getBySearchNotification };
