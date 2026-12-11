import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function classify(
    config_chromosome,
    properties,
    onChangeLoading,
    onChangeAreaProcess,
    objectsEditCentromereData,
    handleIdeogramData,
    onchangeIdeogram,
    handleDispacth,
    onChangeMessage,
    onChangeStepCentromere,
    handleErroClassification,
    setIsPollingActive,
    setObjectsClassified
) {
    const config = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('api-token')}`,
        },
    };
    
    const selectedAccount = getSelectedAccount();
    //const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;
  
    await apiService.post(`/analyze-chromosome/classification/classification`,
        {
            chromosomes: {
                image: objectsEditCentromereData.image,
                objects: objectsEditCentromereData.objects,
                config_chromosome: config_chromosome
            },
            properties,
        },
        config
    )
    .then((response) => {
        handleIdeogramData(response.data.data.ideogram);
        onchangeIdeogram(true);
        handleDispacth();
        onChangeMessage("Finalizing karyotype assembly...");
        onChangeAreaProcess(response.data.data.kariotype.objects);
        onChangeStepCentromere(false);
    })
    .catch((error) => {
        handleErroClassification();
        onChangeMessage("Error, try again.");
        onChangeLoading(false);
    });
 
}

async function preClassify(
    objects,
    properties,
    setIsLoadingCardData, 
    handleCardData, 
    onChangeMessage, 
    handlePreClassification, 
    onChangeLoading
) {
    const config = {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('api-token')}`,
        },
    };

    const selectedAccount = getSelectedAccount();
    //const payload = selectedAccount.type === 'team' ? { ...data, team_id: selectedAccount.id } : data;
    
    if (objects){
        await apiService.post(`/analyze-chromosome/classification/preclassification`,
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
         )
        .then((response) => {
            handleCardData(response.data.data.data);
            onChangeMessage("Pre-classification loaded. Check and adjust the centromere locations...")
            onChangeLoading(false);
            setIsLoadingCardData(false);
            handlePreClassification(true)
        })
        .catch(() => {
            handlePreClassification(false)
            onChangeLoading(false);
            setIsLoadingCardData(false);
        });
    } else {
        handlePreClassification(false)
        onChangeLoading(false);
        setIsLoadingCardData(false);
    }
}

export {
    preClassify,
    classify
};
