import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Tabs } from 'antd';
import classnames from 'classnames';

import NodeProperties from './properties/NodeProperties';
import MapProperties from './properties/MapProperties';
import Animations from './animations/Animations';
import Styles from './styles/Styles';
import DataSources from './datasources/DataSources';
import Icon from '../icon/Icon';
import CommonButton from '../common/CommonButton';
import { isDarkTheme } from '../../../helpers/Utils';

class ImageMapConfigurations extends Component {
    static propTypes = {
        canvasRef: PropTypes.any,
        showLoading: PropTypes.func,
        selectedItem: PropTypes.object,
        onChange: PropTypes.func,
        onChangeAnimations: PropTypes.func,
        onChangeStyles: PropTypes.func,
        onChangeDataSources: PropTypes.func,
        onChangeMessage: PropTypes.func,
        animations: PropTypes.array,
        styles: PropTypes.array,
        dataSources: PropTypes.array,
        imageProcessReducer: PropTypes.func,
    }

    constructor(props) {
        super(props);
        this.state = {
            activeKey: 'map',
            collapse: false,
        }
        this.handleResize = this.handleResize.bind(this);
    }

    state = {
        activeKey: 'map',
        collapse: false,
    }

    handlers = {
        onChangeTab: (activeKey) => {
            this.setState({
                activeKey,
            });
        },
        onCollapse: () => {
            this.setState({
                collapse: !this.state.collapse,
            });
        },
    }

    handleResize() {
        const isSmall = window.innerWidth <= 1250;
        if (isSmall !== this.state.collapse) {
          this.setState({ collapse: isSmall });
        }
    }

    componentDidMount() {
        this.handleResize();
        window.addEventListener('resize', this.handleResize);
    }
    
    componentWillUnmount() {
     window.removeEventListener('resize', this.handleResize);
    }

    render() {
        const {
            onChange,
            selectedItem,
            canvasRef,
            animations,
            styles,
            dataSources,
            onChangeAnimations,
            onChangeStyles,
            onChangeDataSources,
        } = this.props;
        const { collapse, activeKey } = this.state;
        const { onChangeTab, onCollapse } = this.handlers;
        const className = classnames('rde-editor-configurations', {
            minimize: collapse,
        });
     
        return (
            (!this.props.imageProcessReducer.startedProcess || this.props.imageProcessReducer.activeThirdStep) && (
                <div 
                    className={className} 
                    style={{ 
                    background: isDarkTheme() === true ? '#2d2c2b' : '#FFFFFF', 
                    borderTopRightRadius: '10px',
                    borderBottomRightRadius: '10px',
                    marginTop: '2rem',
                    height: '89%',
                    zIndex: 133,
                    position: 'absolute',
                    right: 0,
                }}>
                <CommonButton
                    className="rde-action-btn"
                    shape="circle"
                    icon={collapse ? 'angle-double-left' : 'angle-double-right'}
                    onClick={onCollapse}
                    style={{ position: 'absolute', top: 16, right: 16, zIndex: 1000 }}
                />
                <Tabs
                    tabPosition="right"
                    style={{ height: '100%' }}
                    activeKey={activeKey}
                    onChange={onChangeTab}
                    tabBarStyle={{ paddingTop: 60, bordertLeft: isDarkTheme() === true ? '1px solid #000000 !important' : '1px solid #e8e8e8 !important' }}
                >
                    <Tabs.TabPane tab={<Icon name="cog" />} key="map" style={{ bordertLeft: isDarkTheme() === true ? '1px solid #000000 !important' : '1px solid #e8e8e8 !important' }}>
                        <MapProperties onChange={onChange} canvasRef={canvasRef} onChangeMessage={this.props.onChangeMessage} showLoading={this.props.showLoading}   />
                    </Tabs.TabPane>
                    <Tabs.TabPane tab={<Icon name="cogs" />} key="node" style={{ bordertLeft: isDarkTheme() === true ? '1px solid #000000 !important' : '1px solid #e8e8e8 !important', backgroundColor: isDarkTheme() === true ?  '#333232': '#fff' }}>
                        <NodeProperties onChange={onChange} selectedItem={selectedItem} canvasRef={canvasRef} />
                    </Tabs.TabPane>
                    {/* <Tabs.TabPane tab={<Icon name="vine" prefix="fab" />} key="animations">
                        <Animations animations={animations} onChangeAnimations={onChangeAnimations} />
                    </Tabs.TabPane>
                    <Tabs.TabPane tab={<Icon name="star-half-alt" />} key="styles">
                        <Styles styles={styles} onChangeStyles={onChangeStyles} />
                    </Tabs.TabPane> */}
                    {/* <Tabs.TabPane tab={<Icon name="table" />} key="datasources">
                        <DataSources ref={(c) => { this.dataSourcesRef = c; }} dataSources={dataSources} onChangeDataSources={onChangeDataSources} />
                    </Tabs.TabPane> */}
                </Tabs>
            </div>
            )
        );
    }
}

export default ImageMapConfigurations;
