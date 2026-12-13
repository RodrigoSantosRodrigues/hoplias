import React, { Component } from 'react';
import { css } from "@emotion/react";
import LoadingOverlay from 'react-loading-overlay'
import BounceLoader from "react-spinners/BounceLoader";
import Modal from 'react-bootstrap/Modal';
import { ConfigProvider, Layout } from 'antd';

import ImageMapEditor from './imagemap/ImageMapEditor';
import { editorPalette } from '../../helpers/Utils';

const override = css`
  display: block;
  margin: 0 auto;
  border-color: red;
`;

function LoadModal(props) {
    return (
      <Modal
        {...props}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        backdrop='static'
        style={{ backgroundColor: "#000000b8" }}
      >
        <LoadingOverlay
            active= {props.show}
            spinner={<BounceLoader
            css={override}
            size={80}
            color={"#47a08a"}
            loading={props.show}
            />}
            text={props.message}
            styles={{
                overlay: (base) => ({
                    ...base,
                    background: 'rgba(0,0,0,0.74)'
            }),
            display: 'block',
            position: 'absolute',
            flex:1,
            resizeMode: 'cover',
            wrapper : { 
                overflow: 'hidden'    
                }
            }}
        >
        </LoadingOverlay>
      </Modal>
    );
  }

class Editor extends Component { 
    state = {
        current: 'imagemap',
        loadingProcess: false,
        loadingMessage: "",
        stepCentromere: false,
        showModal: false
    }

    handleClose = (result) => {
        if (result === false) {
            this.setState({
                showModal: false
            })
        }
    };

    handleConfirm = (result) => {
        if (result) {
            this.onChangeMenu('workspace');
        }
    };

    onChangeMenu = (key) => {
        this.setState({
            current: key,
        });
        this.setState({
            showModal: false
        })
        this.setState({
            stepCentromere: false
        });
    }

    onVerifyMenu = (key) => {
        if (key === 'workspace') {
            this.setState({
                showModal: true
            })
        }
    }

    onStartMenu = () => {
        this.setState({
            showModal: false
        })
        this.setState({
            stepCentromere: false
        });
    }

    onChangeLoading = (value) => {
        this.setState({
            loadingProcess: value
        });
    }

    onChangeMessage = (value, chooseLoad=false) => {
        if (chooseLoad) {
            this.onChangeLoading(true);
        }
        this.setState({
            loadingMessage: value
        });
    }

    onChangeStepCentromere = (value) => {
        this.setState({
            stepCentromere: value
        });
    }

    onChangeModalShowLoading = (value) => {
        this.setState({
            modal: value
        });
    }

    render() {
        const { current } = this.state;
        return (
           <ConfigProvider
            theme={{
                cssVar: false,
                hashed: false,
                minimize: false,
            }}
            >
                <Layout className="editor-layout" style={{ height: '100%', minHeight: 'calc(100dvh - 168px)', position: 'sticky', background: editorPalette().bg, color: editorPalette().text }}>
                    <div className="rde-main">
                        <ImageMapEditor 
                            onChangeMenu={this.onVerifyMenu} 
                            onChangeLoading={this.onChangeLoading} 
                            onLoading={this.state.loadingProcess} 
                            onChangeMessage={this.onChangeMessage}
                            onLoadMessage={this.state.loadingMessage}
                            onChangeStepCentromere={this.onChangeStepCentromere} 
                            stepCentromere={this.state.stepCentromere}
                        />
                        {/* <LoadModal
                            message={this.state.loadingMessage}
                            show={this.state.loadingProcess}
                            onHide={() => this.onChangeModalShowLoading(this.state.loadingProcess)}
                        /> */}
                    </div>
                </Layout>
            </ConfigProvider>
        );
    }
}

export default Editor;
