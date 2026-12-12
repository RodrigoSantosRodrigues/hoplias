import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Upload } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { connect } from 'react-redux';
import { injectIntl } from 'react-intl';

import { workArea } from '../../../constants/defaultValues';
import { convertNameToJpg } from '../../../helpers/Utils';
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

    getImageDimensionsFromUrl = (src) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve({ width: img.width, height: img.height });
            img.onerror = () => reject(new Error('preview'));
            img.src = src;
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
                const uploadedFile = info.file.originFileObj || info.file;
                const reader = new FileReader();
                reader.onloadend = async () => {
                    let dataURL = reader.result;
                    const accepted = isAcceptedFileType(uploadedFile.type);
                    try {
                        if (!accepted) {
                            if (this.props.showLoading) this.props.showLoading(true);
                            const responseImage = await convertImage(dataURL);
                            dataURL = responseImage.data.data.src;
                        }
                        const dimensions = await this.getImageDimensionsFromUrl(dataURL);
                        let fileUpload = uploadedFile;
                        if (!accepted) {
                            const byteCharacters = atob(dataURL.split(",")[1]);
                            const byteNumbers = Array.from(byteCharacters, char => char.charCodeAt(0));
                            const byteArray = new Uint8Array(byteNumbers);
                            const blob = new Blob([byteArray], { type: 'image/jpeg' });
                            fileUpload = new File([blob], convertNameToJpg(uploadedFile.name), { type: 'image/jpeg' });
                            fileUpload.uid = `rc-upload-${Date.now()}`;
                        }
                        const objectImage = { ...workArea.objects[0], src: dataURL, width: dimensions.width, height: dimensions.height };
                        dispatch({
                            type: 'IMAGE_METAFASE',
                            imageMetafase: {
                                name: fileUpload.name,
                                width: dimensions.width,
                                height: dimensions.height,
                                size: fileUpload.size,
                                type: fileUpload.type,
                                id_hoplias: null,
                            }
                        });
                        dispatch({ type: 'WORK_AREA', workArea: { ...workArea, objects: [objectImage] } });
                        this.setState({ fileList: [fileUpload] });
                        this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'kariotype.next-step' }));
                        onChange(fileUpload);
                    } catch (error) {
                        this.props.onChangeMessage(this.props.intl.formatMessage({ id: 'home.upload-failed' }));
                    } finally {
                        if (this.props.showLoading) this.props.showLoading(false);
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
                    background: 'var(--editor-well)'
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
