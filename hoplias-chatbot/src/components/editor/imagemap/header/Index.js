import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ImageMapHeaderToolbar from './ImageMapHeaderToolbar';

const ImageMapHeader = (props) => {
    const dispatch = useDispatch();
    const imageProcessReducer = useSelector((state) => state.imageProcessReducer);

    return <ImageMapHeaderToolbar {...props} dispatch={dispatch} imageProcessReducer={imageProcessReducer} />;
};

export default ImageMapHeader;
