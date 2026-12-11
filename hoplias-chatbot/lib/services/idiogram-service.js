import apiService from './api-service';

async function getById(id, apiToken) {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = await apiService.get(`/ideogram/${id}`, config);
  return res;
}

async function getBySearch(
  selectedPageSize,
  selectedOrderOption,
  currentPage,
  search,
  startDate,
  endDate,
  selectedOptionsCity,
  selectedOptionsStatus,
  apiToken
) {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = apiService.get(
    `ideogram/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption}&search=${search}&start_date=${startDate}&end_date=${endDate}&city=${selectedOptionsCity}&status=${selectedOptionsStatus}&team_id=`,
    config
  );
  return res;
}


async function deleteIdiogram(id, apiToken) {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = await apiService.delete(`/ideogram/${id}`, config);
  return res;
}

export { getBySearch, getById, deleteIdiogram };
