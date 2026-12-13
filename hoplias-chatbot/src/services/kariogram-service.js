import apiService from './api-service';
import { getSelectedAccount } from '../helpers/Utils';

async function ideogram(id, text_converted, handleLoadFalse, handleKarioplotIdeo, handleKarioplot, handleMessageErrorImage, dispatch) {
    const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('api-token')}`,
        },
      };
    
      const selectedAccount = getSelectedAccount() || { type: 'default' };
      const payloadProperties = selectedAccount.type === 'team' ? { team_id: selectedAccount.id } : {};

    if (text_converted){
        await apiService.post(`/analyze-chromosome/ideogram/ideogram`,
            {
                chromosomes: {
                    text_file: text_converted
                },
                properties: {
                  ...payloadProperties,
                  id: id
                }
            },
        config
    )
        .then((response) => {
            handleLoadFalse(false);
            handleKarioplotIdeo(response.data.data.karioplot);
            handleKarioplot(response.data.data.detail_plot);
            dispatch({ type: 'IDEOGRAM_DATA', ideogram_data: response.data.data.ideogram});
        })
        .catch(() => {
            handleMessageErrorImage('Erro in load ideogram, try again!');
            handleLoadFalse(false);
        });

    } else {
        handleLoadFalse(false);
        handleMessageErrorImage('Enter the pairs');
    }
}

export {
    ideogram
};
