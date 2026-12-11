import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Upload } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { connect } from 'react-redux';
import { injectIntl } from 'react-intl';

import { workArea } from '../../../constants/defaultValues';
import { isDarkTheme, convertNameToJpg } from '../../../helpers/Utils';
import { isAcceptedFileType } from '../../../helpers/Utils';
import { convertImage } from '../../../services/kariotype-service';

const { Dragger } = Upload;

class FileUpload extends Component {
    static propTypes = {
        onChange: PropTypes.func,
        limit: PropTypes.number,
        accept: PropTypes.string,
        dispatch: PropTypes.func.isRequired,
        workArea: PropTypes.object.isRequired,
        onChangeMessage: PropTypes.func,
        showLoading: PropTypes.func,
        imageProcessReducer: PropTypes.object,
    }

    static defaultProps = {
        limit: 10,
    }

    state = {
        fileList: this.props.value ? [this.props.value] : [],
    }

    UNSAFE_componentWillReceiveProps(nextProps) {
        this.setState({
            fileList: nextProps.value ? [nextProps.value] : [],
        });
    }

    getImageDimensions = async (file) => {
        return new Promise((resolve) => {
            const img = new Image();
            const reader = new FileReader();
            
            reader.onload = (e) => {
                img.src = e.target.result;
                img.onload = () => {
                    resolve({
                        width: img.width,
                        height: img.height
                    });
                };
            };
            
            reader.readAsDataURL(file);
        });
    };

    render() {
        const { accept, limit } = this.props;
        const { fileList } = this.state;
        const props = {
            accept,
            name: 'file',
            multiple: false,
            onChange: async (info) => {
                const isLimit = info.file.size / 1024 / 1024 < limit;
                if (!isLimit) {
                    return false;
                }
                const { onChange, dispatch } = this.props;
                const uploadedFile = info.file;
                let fileUpload = info.file;

                const dimensions = await this.getImageDimensions(uploadedFile);
                const reader = new FileReader();
                reader.onloadend = async () => {
                    let dataURL = reader.result;

                    if (!isAcceptedFileType(uploadedFile.type)) {
                        this.props.showLoading(true);
                        const responseImage = await convertImage(dataURL);
                        dataURL = responseImage.data.data.src
                   
                        const byteCharacters = atob(dataURL.split(",")[1]);
                        const byteNumbers = Array.from(byteCharacters, char => char.charCodeAt(0));
                        const byteArray = new Uint8Array(byteNumbers);
                        const blob = new Blob([byteArray], { type: 'image/jpeg' });
                        const fileUpload = new File([blob], convertNameToJpg(uploadedFile.name), { type: 'image/jpeg' });

                        const objectImage = { ...workArea.objects[0], src: dataURL, width: fileUpload.width };
                        const work = { ...workArea, objects: [objectImage] };
                        dispatch({
                            type: 'IMAGE_METAFASE',
                            imageMetafase: {
                                name: fileUpload.name,
                                width: fileUpload.width ? fileUpload.width  : uploadedFile.width,
                                size: fileUpload.size,
                                type: fileUpload.type,
                                id_hoplias: null,
                            }
                        });

                        dispatch({ type: 'WORK_AREA', workArea: work });

                        fileUpload.uid = `rc-upload-${Date.now()}`;
                        this.setState({ fileList: [fileUpload] });
                        this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.next-step' }))
                        this.props.showLoading(false);
                        onChange(fileUpload);
                    } else {
                        const objectImage = { ...workArea.objects[0], src: dataURL, width: uploadedFile.width };
                        const work = { ...workArea, objects: [objectImage] };
                        dispatch({
                            type: 'IMAGE_METAFASE',
                            imageMetafase: {
                                name: uploadedFile.name,
                                width: dimensions.width,
                                height: dimensions.height,
                                type: uploadedFile.type,
                                id_hoplias: null,
                            }
                        });

                        dispatch({ type: 'WORK_AREA', workArea: work });
                        this.setState({ fileList: [uploadedFile] });
                        this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.next-step' }))
                        onChange(fileUpload);
                    }
                };

                reader.readAsDataURL(uploadedFile);
            },
            onRemove: (file) => {
                this.setState(({ fileList }) => {
                    const index = fileList.indexOf(file);
                    const newFileList = fileList.slice();
                    newFileList.splice(index, 1);
                    return {
                        fileList: newFileList,
                    };
                }, () => {
                    const { onChange } = this.props;
                    onChange(null);
                });
            },
            beforeUpload: (file) => {
                const isLimit = file.size / 1024 / 1024 < limit;
                if (!isLimit) {
                    return false;
                }
                this.setState({
                    fileList: [file],
                });
                return false;
            },
            fileList,
        };
        return (
            !this.props.imageProcessReducer.startedProcess && (
                <Dragger
                {...props}
                style={{
                    background: isDarkTheme() === true ? '#2d2c2b' : '#FFFFFF'
                }}
                >
                <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                </p>
                <p className="ant-upload-text">
                    {this.props.intl.formatMessage({ id: 'kariotype.upload-label' })}
                </p>
                <p className="ant-upload-hint">
                    {this.props.intl.formatMessage({ id: 'kariotype.upload-file-label' })}
                </p>
                </Dragger>
            )
        );
    }
}

const mapStateToProps = (state) => ({
    imageMetafase: state.imageProcessReducer.imageMetafase,
    imageProcessReducer: state.imageProcessReducer
});

export default connect(mapStateToProps)(injectIntl(FileUpload));
