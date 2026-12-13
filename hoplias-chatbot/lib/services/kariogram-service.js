import apiService from './api-service';

async function idiogram(id, text_converted, apiToken) {
    const config = {
        headers: {
            Authorization: `Bearer ${apiToken}`,
        },
    };

    const response = await apiService.post(`/analyze-chromosome/ideogram/ideogram`,
        {
            chromosomes: {
                text_file: text_converted
            },
            properties: {
                id: id
            }
        },
        config
    )
    // response.data.data.karioplot
    // response.data.data.detail_plot
    // response.data.data.ideogram
    return response;
}

export {
    idiogram
};
