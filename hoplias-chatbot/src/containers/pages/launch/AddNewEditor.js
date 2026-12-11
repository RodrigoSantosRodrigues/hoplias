import ptBR from 'date-fns/locale/pt-BR';
import _ from 'lodash';
import React, { useEffect, useState, useRef } from 'react';
import { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { connect, useDispatch, useSelector } from 'react-redux';
import StepComponent from '../../../components/stepers/EditorStep';
import { addTodoItem } from '../../../redux/actions';
import { getById } from '../../../services/kariotype-service';
import { isDarkTheme } from '../../../helpers/Utils';
registerLocale('ptBR', ptBR);

const AddNewEditor = (props) => {
  const dispatch = useDispatch();
  const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

  const [loadWorkArea, setLoadWorkArea] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    function fetchWorkArea() {
      const kariotypeId = getQueryParam('e');
      const reIdentify = getQueryParam('re');
      const page = getQueryParam('p');
      if (kariotypeId) {
        getById(kariotypeId, page ? page : 1)
          .then((res) => {
            return res.data;
          })
          .then((data) => {
            const kario = data.data;
            dispatch({ type: 'IMAGE_METAFASE', imageMetafase: { 
              name: kario.name,
              description: kario.description,
              width: kario.width, 
              size: kario.size, 
              type: kario.type_extension,
              folderId: kario.folder_id,
              specieId: kario.specie_id,
              addressId: kario.address_id,
              specieType: kario.specie_type,
              ordenationType: kario.ordenation_type,
              block_threshold: kario.block_threshold, 
              fieldOfView: kario.field_of_view,
              imageResolution: kario.image_resolution,
              hasProcessCentromere: kario.segmented_automatic.length > 0 ? true : false,
              qtd_chromosomes: kario.chromosomes.length,
              id: kario.id 
            } });
            dispatch({ type: 'UPDATE_FIELD_OF_VIEW', fieldOfView: kario.field_of_view });
            dispatch({ type: 'UPDATE_IMAGE_RESOLUTION', imageResolution: kario.image_resolution });
            dispatch({ type: 'UPDATE_SPECIE_TYPE', specieType: kario.specie_type });
            dispatch({ type: 'UPDATE_ORDENATION_TYPE', ordenationType: kario.ordenation_type });
            if (
              kario.status === 'SEGMENTED_CHROMOSOMES' &&
              kario.segmented_automatic.length == 0
            ){
              if (kario.work_area){
                dispatch({ type: 'WORK_AREA', workArea: kario.work_area});
              }
              dispatch({ type: 'STARTED_PROCESS', startedProcess: true  });
            }
            if (
              (
                kario.status === 'SEGMENTED_CHROMOSOMES' &&
                kario.segmented_automatic.length > 0
              ) ||
              kario.status === 'CENTROMERE_LOCALIZED'
            ){
              if (kario.work_area){
                dispatch({ type: 'WORK_AREA', workArea: kario.work_area });
              }
              dispatch({ type: 'ACTIVE_FIRST_STEP', activeFirstStep: true });
              dispatch({ type: 'STARTED_PROCESS', startedProcess: true  });
            }

            if (
                kario.status === 'CENTROMERE_LOCALIZED' &&
                kario.chromosomes.length > 0 &&
                reIdentify != 'identify'
            ){
              dispatch({ type: 'ACTIVE_SECOND_STEP', activeSecondStep: true });
              dispatch({ type: 'CONTINUE_SECOND_STEP', continueSecondStep: true });
            }

            if (
              kario.chromosomes.length > 0  &&
              kario.status === 'CLASSIFIED_CHROMOSOMES' ||
              kario.status === 'IDEOGRAM_BUILDED'
            ){
              const hasUnprocessedItems = kario.chromosomes.some(
                  (item) =>
                    item.status_preclassification !== "PROCESSED" ||
                    (item.status_centromere !== "PROCESSED")
              );
           
              if (hasUnprocessedItems) {
                dispatch({ type: 'CONTINUE_THIRD_STEP', continueThirdStep: true });
              }
            
              const updatedWorkArea = { ...kario.canva };

              if (isDarkTheme()) {
                updatedWorkArea.objects = applyDarkTheme(updatedWorkArea.objects);
              }

              dispatch({
                type: 'WORK_AREA',
                workArea: updatedWorkArea,
              });
              dispatch({ type: 'CONTINUE_SECOND_STEP', continueSecondStep: false });
              dispatch({ type: 'STARTED_PROCESS', startedProcess: true  });
              dispatch({ type: 'ACTIVE_FIRST_STEP', activeFirstStep: true });
              dispatch({ type: 'ACTIVE_SECOND_STEP', activeSecondStep: false });
              dispatch({ type: 'ACTIVE_THIRD_STEP', activeThirdStep: true });
              setLoadWorkArea(true)
              setIsLoaded(true);
            }
            
            if (
              kario.status !== 'CLASSIFIED_CHROMOSOMES' &&
              kario.status !== 'IDEOGRAM_BUILDED'
            ) {
              setLoadWorkArea(true)
              setIsLoaded(true);
            }

            if (kario.ideogram && kario.ideogram.citogenetic_view) {
              dispatch({ type: 'IDEOGRAM_DATA', ideogram_data: kario.ideogram });
              dispatch({ type: 'UPDATE_TEXT', payload: { text_converted: kario.ideogram.text_gff }});
            }

            addIdentifyToCurrentPath();
          })
          .catch((error) => {
            setIsLoaded(true);
          });
      } else {
        setIsLoaded(true);
        if (!imageProcessReducer.fromHome) {
          dispatch({ type: 'RESET' });
        }
      }
    }
    if (!loadWorkArea) {
      fetchWorkArea();
    }
  }, []);

  function applyDarkTheme(objects) {
    return objects.map(obj => {
      if (obj.type === "image" && obj.id === "workarea") {
        return {
          ...obj,
          backgroundColor: "#2d2d2d"
        };
      }
  
      if (obj.type === "textbox") {
        const cleanedStyles = {};
    
        if (obj.styles && typeof obj.styles === 'object') {
          for (const line in obj.styles) {
            cleanedStyles[line] = {};
            for (const char in obj.styles[line]) {
              cleanedStyles[line][char] = {
                ...obj.styles[line][char],
                fill: "#8f8f8f"
              };
            }
          }
        }
  
        return {
          ...obj,
          fill: "#8f8f8f",
          stroke: null,
          strokeWidth: 0,
          fontSize: Number(obj.fontSize) || 16,
          styles: cleanedStyles
        };
      }
  
      return obj;
    });
  }

  const addIdentifyToCurrentPath =() => {
    const url = new URL(window.location.href);
    url.searchParams.set('re', '');
    History.prototype.replaceState.call(window.history, null, '', url.toString());
  }

  const getQueryParam = (param) => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    return urlSearchParams.get(param);
  };

  return !isLoaded ? (
    <>
      <div style={{ textAlign: 'center', marginLeft: '-20rem', backgroundColor: '#F8F8F8' }}>{message}</div>
      <div className="loading" />
    </>
  ) : (
    <StepComponent
      loadOptions
    />
  );
};

const mapStateToProps = ({ todoApp }) => {
  const { labels, categories } = todoApp;
  return {
    labels,
    categories,
  };
};
export default connect(mapStateToProps, {
  addTodoItemAction: addTodoItem,
})(AddNewEditor);
