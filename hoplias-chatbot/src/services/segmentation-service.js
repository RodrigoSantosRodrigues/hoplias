import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function segmentation(
    objects,
    block_value,
    hardProcess,
    properties,
    onChangeLoading, 
    handleListSegmenteds, 
    handleMessageErrorImage, 
    onChangeMessage, 
    handleErroSegmentation,
    handleUpdateMetafaseIdAfterSegmentation, 
) {
    const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('api-token')}`,
        },
      };
    
      const selectedAccount = getSelectedAccount();
      const payloadProperties = selectedAccount.type === 'team' ? { ...properties, team_id: selectedAccount.id } : properties;
 
    if (objects[0].src){
        await apiService.post(`/analyze-chromosome/segmentation/json`,
        {
            chromosomes: {
                src: objects[0].src,
                block_value,
                hard_process: hardProcess
            },
            properties: payloadProperties
        },
        config
    )
        .then((response) => {
            handleListSegmenteds(
                response.data.data.chromosomes.objects,
                response.data.data.properties.id               
            );
            handleUpdateMetafaseIdAfterSegmentation(response.data.data.properties.id); 
        })
        .catch(() => {
            onChangeLoading(false);
            if (!properties.id) {
                onChangeMessage("Error process...");
            }
            handleErroSegmentation();
        });

    } else {
        handleErroSegmentation();
        onChangeLoading(false);
        handleMessageErrorImage();
        if (!properties.id) {
            onChangeMessage("Not image selected.");
        }
    }
}

export {
  segmentation
};
