import apiService from './api-service';

async function classification(
    properties,
    objectsEditCentromereData,
    apiToken
) {
    const config = {
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
    };

    const response = await apiService.post(`/analyze-chromosome/classification/classification`,
        {
            chromosomes: {
                image: objectsEditCentromereData.image,
                objects: objectsEditCentromereData.objects,
                config_chromosome: {
                    field_of_view: properties.field_of_view,
                    image_resolution: properties.image_resolution,
                }
            },
            properties,
        },
        config
    )
    // response.data.data.ideogram
    // response.data.data.kariotype.objects
    return response;
}

async function preClassification(
    objects,
    properties,
    apiToken
) {
    const config = {
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
    };
   
    const response = await apiService.post(`/analyze-chromosome/classification/preclassification`,
        {
            chromosomes: {
                image: '',
                objects: objects,
                config_chromosome: {
                    field_of_view: properties.field_of_view,
                    image_resolution: properties.image_resolution,
                }
            },
            properties,
        },
        config
    );

    // response.data.data.data
    return response;
}

export {
    preClassification,
    classification
};
