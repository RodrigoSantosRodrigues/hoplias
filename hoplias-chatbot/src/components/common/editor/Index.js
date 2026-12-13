import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import RichTextEditor from './Editor';

import { ideogram } from "../../../services/kariogram-service";

const TextEditor = (props) => {
    const dispatch = useDispatch();
    const editorReducer = useSelector((state) => state.editorReducer);
    const ideogramReducer = useSelector((state) => state.ideogramReducer);
    const [ loaded, setLoaded ] = useState(false);

    useEffect(() => {
        if (props.loadIdeogram) {
          handleIdeogram();
          setLoaded(true);
        }
    }, [props.loadIdeogram]);

    const handleIdeogram = () => {
        const text_converted = editorReducer.text_converted;
        const id = ideogramReducer?.ideogram_data?.id ? ideogramReducer.ideogram_data.id : null;
        if (editorReducer.text_converted) {
            ideogram(id, text_converted, props.handleLoadFalse, props.handleKarioplotIdeo, props.handleKarioplot, props.handleMessageErrorImage, dispatch);
        }
    }

    return <RichTextEditor {...props} dispatch={dispatch} editorReducer={editorReducer} ideogramReducer={ideogramReducer} />;
};

export default TextEditor;
