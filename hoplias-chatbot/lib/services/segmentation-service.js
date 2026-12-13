import apiService from './api-service';

async function segmentation(
    image_base64,
    block_value,
    hardProcess,
    properties,
    apiToken,
) {
    const config = {
        headers: {
            Authorization: `Bearer ${apiToken}`,
        },
    };

    const response = await apiService.post(`/analyze-chromosome/segmentation/json`,
        {
            chromosomes: {
                src: image_base64,
                block_value,
                hardProcess
            },
            properties,
        },
        config
    );

    // INFO: example response fields
    // response.data.data.chromosomes.objects
    // response.data.data.properties.id
    return response;
 
}

export {
    segmentation
};
