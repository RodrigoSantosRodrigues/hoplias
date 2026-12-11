import apiService from './api-service';

async function convertImage(data, apiToken) {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = await apiService.post(
    '/analyze-chromosome/segmentation/convert-image',
    {
      chromosomes: {
          src: data
      },
      properties: {}
    },
    config,
  );
  return res;
}

async function getById(id, page=1, filter_type='', apiToken='') {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = await apiService.get(`/kariotype/${id}?page=${page}&filter_type=${filter_type}`, config);
  return res;
}

async function getBySearch(
  selectedPageSize=10,
  selectedOrderOption='',
  currentPage=1,
  search='',
  startDate='',
  endDate='',
  selectedOptionsCity='',
  selectedOptionsStatus='',
  apiToken=''
) {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const teamIdQuery = '';

  const res = apiService.get(
    `kariotype/search?&page_size=${selectedPageSize}&page=${currentPage}&order_by=${selectedOrderOption.column}&search=${search}&start_date=${startDate}&end_date=${endDate}&city=${selectedOptionsCity}&status=${selectedOptionsStatus}&team_id=${teamIdQuery}`,
    config
  );
  return res;
}

async function update(id, data, apiToken='') {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = await apiService.put(`/kariotype/${id}`, data, config);
  return res;
}

async function deletekariotype(id, apiToken='') {
  const config = {
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
  };

  const res = await apiService.delete(`/kariotype/${id}`, config);
  return res;
}

export { convertImage, update, getBySearch, getById, deletekariotype };
