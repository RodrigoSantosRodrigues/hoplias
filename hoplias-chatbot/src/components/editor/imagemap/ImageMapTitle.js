import React, { Component } from 'react';
import styled, { keyframes, css } from 'styled-components';
import IntlMessages from '../../../helpers/IntlMessages';
import { FlexBox, FlexItem } from '../flex';
import { isDarkTheme } from '../../../helpers/Utils';
import AiIcon from '../../../assets/images/ia-icon.png'

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-360deg);
  }
`;

const RefreshIcon = styled.i`
  font-size: 20px;
  margin-right: 1rem;
  margin-bottom: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
  ${({ loading }) => loading && css`
    animation: ${rotate} 1s linear infinite;
  `}
`;

const glowAnimation = keyframes`
  0% {
    filter: brightness(1);
    transform: scale(1);
  }
  50% {
    filter: brightness(2);
    transform: scale(1.05);
  }
  100% {
    filter: brightness(1);
    transform: scale(1);
  }
`;

const StyledImage = styled.img`
  width: 2rem;
  height: auto;
  animation: ${glowAnimation} 2s infinite;
  transition: transform 0.3s ease, filter 0.3s ease;
  &:hover {
    transform: scale(1.1);
    filter: brightness(2.5);
  }
`;

const TitleContainer = styled(FlexBox)`
  background: ${isDarkTheme() ? '#242322' : '#FFFFFF'};
  border-bottom: ${isDarkTheme() ? '0px solid #353535' : '0px solid #f3f3f3'};
  align-items: center;
  flex-wrap: wrap;
`;

class ImageMapTitle extends Component {
  render() {
    const { action, children, onLoading, onLoadMessage, imageProcessReducer } = this.props;
    return children || (
      <TitleContainer className="rde-content-layout-title">
        <FlexItem flex="0 1 auto">
          <FlexBox className="rde-content-layout-title-title" justifyContent="flex-left" alignItems="left">
            {imageProcessReducer?.imageMetafase?.qtd_chromosomes ? (
              <p className="ant-upload-text" style={{ paddingLeft: '1rem', color: isDarkTheme() ? '#838383' : '#353535' }}>
                {`${imageProcessReducer.imageMetafase.qtd_chromosomes} `}
                <IntlMessages id="label.quantity-chromosome" />
              </p>
            ): null}
          </FlexBox>
        </FlexItem>
        <FlexItem flex="auto">
          <FlexBox className="rde-content-layout-title-content" justifyContent="flex-end" style={{ marginLeft: '2rem' }}>
            <RefreshIcon className="simple-icon-refresh preview-icon" loading={onLoading} />
            <p className="ant-upload-text" style={{ marginTop: '0.5rem' }}>{onLoadMessage}</p>
            {onLoading && (
              <StyledImage src={AiIcon.src || AiIcon} alt="AI Icon" />
            )}
            {!onLoading && (
              <img src={AiIcon.src || AiIcon} alt="AI Icon" style={{ width: '2rem', height: '2rem' }} />
            )}
          </FlexBox>
        </FlexItem>
        <FlexItem flex="auto">
          <FlexBox className="rde-content-layout-title-action" justifyContent="flex-end" alignItems="center">
            {action}
          </FlexBox>
        </FlexItem>
      </TitleContainer>
    );
  }
}

export default ImageMapTitle;
