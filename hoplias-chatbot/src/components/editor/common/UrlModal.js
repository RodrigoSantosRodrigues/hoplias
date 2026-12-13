import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Form, Modal, Button, Input } from 'antd';
import i18n from 'i18next';
import { connect } from 'react-redux';
import { injectIntl } from 'react-intl';

// import Icon from '../icon/Icon';

class UrlModal extends Component {
    handlers = {
        onOk: () => {
            const { onChange } = this.props;
            const { tempUrl } = this.state;
            onChange(tempUrl);
            this.setState({
                visible: false,
                url: tempUrl,
            });
        },
        onCancel: () => {
            this.modalHandlers.onHide();
        },
        onClick: () => {
            this.modalHandlers.onShow();
        },
    }

    modalHandlers = {
        onShow: () => {
            this.setState({
                visible: true,
            });
        },
        onHide: () => {
            this.setState({
                visible: false,
            });
        },
    }

    static propTypes = {
        value: PropTypes.any,
        onChange: PropTypes.func,
        form: PropTypes.any,
    }

    state = {
        url: this.props.value || '',
        tempUrl: '',
        visible: false,
    }

    UNSAFE_componentWillReceiveProps(nextProps) {
        this.setState({
            url: nextProps.value || '',
        });
    }

    render() {
        const { onOk, onCancel, onClick } = this.handlers;
        const { form } = this.props;
        const { getFieldDecorator } = form;
        const { url, visible } = this.state;
        const label = (
            <React.Fragment>
                <span className="editor-file-label" style={{ marginRight: 8 }}>{this.props.intl.formatMessage({ id: 'kariotype.name-file-label' })}</span>
                {/* <Button onClick={onClick} shape="circle" className="rde-action-btn">
                    <Icon name="edit" />
                </Button> */}
            </React.Fragment>
        );
        return (
            <React.Fragment>
                <Form.Item label={label} colon={false} required>
                    {
                        getFieldDecorator('url', {
                            rules: [{
                                required: true,
                                message: i18n.t('validation.enter-property', { arg: 'Not valid file' }),
                            }],
                            initialValue: url || '',
                        })(
                            <span className="editor-file-name" style={{ wordBreak: 'break-all' }}>
                                {this.props.imageMetafase ? this.props.imageMetafase.name : ''}
                            </span>,
                        )
                    }
                </Form.Item>
                {/* <Modal
                    onCancel={onCancel}
                    onOk={onOk}
                    visible={visible}
                >
                    <Form.Item label={'Insira o link'} colon={false}>
                        <Input defaultValue={url} onChange={(e) => { this.setState({ tempUrl: e.target.value }); }} />
                    </Form.Item>
                </Modal> */}
            </React.Fragment>
        );
    }
}
const mapStateToProps = (state) => ({
    imageMetafase: state.imageProcessReducer.imageMetafase,
});

export default connect(mapStateToProps)(injectIntl(UrlModal));

