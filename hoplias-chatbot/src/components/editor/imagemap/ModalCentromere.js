import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';

import { centromere } from "../../../services/centromere-service";


function ModalCentromere(props) {
    const intl = useIntl();
    const dispatch = useDispatch();
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    const [hasExecuted, setHasExecuted] = useState(false);

    useEffect(() => {
        if (imageProcessReducer.activeSecondStep && !hasExecuted && !imageProcessReducer.continueSecondStep && !imageProcessReducer.activeThirdStep) {
            onCentromere();
            setHasExecuted(true);
        }
        if (imageProcessReducer.continueSecondStep) {
            setHasExecuted(true);
        }
    }, [imageProcessReducer.activeSecondStep]);

    const handleErroCentromere= () => {
        setHasExecuted(false);
        dispatch({ type: 'ACTIVE_SECOND_STEP', activeSecondStep: false });
    }

    const handleUpdateQtdChromosomes = (data) => {
        dispatch({ type: 'IMAGE_METAFASE', imageMetafase: { 
            ...imageProcessReducer.imageMetafase,
            qtd_chromosomes: data.length,
        } });
    }

    const onCentromere = async () => {
        props.onChangeMessage(intl.messages['kariotype.message-calculating'])
        props.onChangeLoading(true)
        const objects = props.canvasRef.handler.exportJSON().objects;

        await centromere(
            objects,
            props.onChangeLoading,
            props.onChangeCentromereUpdate,
            props.onChangeNextStep,
            props.onChangeMessage,
            handleErroCentromere,
            imageProcessReducer.imageMetafase.id,
            imageProcessReducer.imageMetafase.block_threshold,
            handleUpdateQtdChromosomes
        );
    }

    return (
        <>
        </>
    );
}

export default ModalCentromere;
