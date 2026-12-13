import apiService from './api-service';

async function centromere(
    objects, 
    id,
    block_threshold,
    apiToken,
) {
    const config = {
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
    };
  
    const response = await apiService.post(`/analyze-chromosome/classification/centromere`,
        {
            chromosomes: {
                objects: objects
            },
            properties: {
                id,
                block_threshold,
            }
        },
        config
    )
    // response.data.data.objects.length
    // response.data.data
    return response;
}

export {
    centromere
};
