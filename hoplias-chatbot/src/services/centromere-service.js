import apiService from './api-service';

import { getSelectedAccount } from '../helpers/Utils';

async function centromere(
    objects, 
    onChangeLoading,
    onChangeCentromereUpdate, 
    onChangeNextStep, 
    onChangeMessage,
    handleErroCentromere,
    id,
    block_threshold,
    handleUpdateQtdChromosomes
) {
    const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('api-token')}`,
        },
      };
    
      const selectedAccount = getSelectedAccount();
      //const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;
    
    if (objects[0].src){
        if (objects[2].points){
            await apiService.post(`/analyze-chromosome/classification/centromere`,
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
            .then((response) => {
                onChangeMessage("Almost there, finishing pre-classification...")
                onChangeNextStep();
                handleUpdateQtdChromosomes(response.data.data.objects.length)
                try {
                    onChangeCentromereUpdate(response.data.data);
                } catch (e) {}
            })
            .catch((error) => {
                handleErroCentromere();
            });
        }
        onChangeLoading(false);
    } else {
        onChangeLoading(false);
        handleErroCentromere();
    }
}

export {
    centromere
};
