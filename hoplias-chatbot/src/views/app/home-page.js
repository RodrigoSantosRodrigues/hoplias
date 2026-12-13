import React, { useEffect, useState, useRef } from 'react';
import { Row, Card, CardBody, CardTitle } from 'reactstrap';
import { injectIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';

import { Colxx, Separator } from '../../components/common/CustomBootstrap';
import GradientCardContainerVideo from '../../containers/pages/dashboard/GradientCardContainerVideo';
import GradientCardContainer from '../../containers/pages/dashboard/GradientCardContainer';
import { NotificationManager } from '../../components/common/react-notifications';
import Dropzone from '../../components/DropzoneMetafase';
import Breadcrumb from '../../containers/navs/Breadcrumb';
import IntlMessages from '../../helpers/IntlMessages';
import GlideComponent from '../../components/carousel/GlideComponent';
import GradientWithButtonCard from '../../components/cards/GradientWithButtonCard';
//import ImageOverlayCard from '../../components/cards/ImageOverlayCard';
import { convertImage, getBySearch } from '../../services/kariotype-service';
import { getSelectedAccount, isAcceptedFileType, convertNameToJpg } from '../../helpers/Utils';
import ImageChomosome from '../../assets/chromosomes/51_metafase.png';
import { workArea } from '../../constants/defaultValues';
import AiIcon from '../../assets/images/ia-icon.png'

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
  width: 3%;
  height: auto;
  animation: ${glowAnimation} 2s infinite;
  transition: transform 0.3s ease, filter 0.3s ease;
  &:hover {
    transform: scale(1.1);
    filter: brightness(2.5);
  }
`;

const addPermissions = [
  'ADD_FOLDER',
  'ADD_SPECIE',
];

const HomePage = ({ intl, match }) => {
  const statusMapper = {
    PENDING: intl.messages['status.pending'],
    CANCELED: intl.messages['status.canceled'],
    COMPLETED: intl.messages['status.completed'],
    PLANNED: intl.messages['status.planned'],
    PAUSED: intl.messages['status.paused'],
    SEGMENTED_CHROMOSOMES: intl.messages['status.segmented_chromosomes'],
    CENTROMERE_LOCALIZED: intl.messages['status.centromere_localized'],
    CLASSIFIED_CHROMOSOMES: intl.messages['status.classified_chromosomes'],
    IDEOGRAM_BUILDED: intl.messages['status.ideogram_builded'],
  };

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const dropzone = useRef();

  const { messages } = intl;
  const selectedOrderOption = {
    column: '-created_at',
    label: '',
  };
  const [kariotypes, setKariotypes] = useState([]);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [loadingButtonImage, setLoadingButtonImage] = useState(false);
  const [loadingCard, setLoadingCard] = useState(true);

  const selectedAccount = getSelectedAccount();
  const isAdministrator = selectedAccount.roles.includes('ADMINISTRATOR');

  const canAdd =  addPermissions.some(permission => selectedAccount.rules.includes(permission)) || isAdministrator;

  useEffect(() => {
    async function fetchData() {
      getBySearch(5, selectedOrderOption, 1, '')
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          setKariotypes(data.items);
          setLoadingCard(false);
        })
        .catch((error) => {
          setLoadingCard(false);
          if (error?.response?.status === 403) {
            NotificationManager.warning(
              '',
              <IntlMessages id="notification.list-users-not-auth" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
    }
    fetchData();
  }, []);//eslint-disable-line

  const handleInputInContext = async () => {
    let url = null;
    if (uploadedFile){
      if (!isAcceptedFileType(uploadedFile.type)) {
        const responseImage = await convertImage(uploadedFile.dataURL);
        url = responseImage.data.data.src

      } else {
        url = uploadedFile.dataURL
      }
      const objectImage = { ...workArea.objects[0], src: url, width: uploadedFile.width }
      const work  = { ...workArea, objects: [objectImage] }
      dispatch({ type: 'FROM_HOME', fromHome: true });
      dispatch({ type: 'WORK_AREA', workArea: work });
      dispatch({ type: 'IMAGE_METAFASE', imageMetafase: { name: uploadedFile.name, width: uploadedFile.width, size: uploadedFile.size, type: uploadedFile.type, id: null } });
      setTimeout(() => {
        setLoadingButtonImage(false);
        navigate('/app/analysis/editor');
      }, 500);
    }
  };

  const handleFileChange = (file) => {
    setUploadedFile(file);
  };

  const handleButtonClick =  async (value) => {
    if (uploadedFile){
      dispatch({ type: 'RESET' });
      setLoadingButtonImage(true);
      await handleInputInContext();
    }
  };

  const handleButtonClickCard = (id) => {
    navigate(`/app/analysis/editor?e=${id}`);
  };

  const BasicCarouselItem = ({ name, modified_at: modifiedAt, status, id, base64 }) => {
    return (
      <div className="glide-item">
        <Card className="flex-row">
          <div className="w-50 position-relative" onClick={() => handleButtonClickCard(id)}>
            {base64 && (
              <img
                className="card-img-left"
                src={base64}
                alt='chromosome'
                style={{ width: 200, height: 200, cursor: 'pointer' }}
              />
            )}
          </div>
          {/* <div className="w-50"> */}
          <div className="w-100">
            {status && (
              <span
                key={id}//eslint-disable-line
                className="badge badge-pill badge-theme-1 position-absolute badge-top-left"
              >
                {statusMapper[status]}
              </span>
            )}
            <CardBody>
              <p
                className="list-item-heading mb-1 truncate"
                style={{ minHeight: '2.5rem', marginTop: '1rem', cursor: 'pointer' }}
                onClick={() => handleButtonClickCard(id)}
              >
                {name}
              </p>
              <div>
                <p className="text-muted text-small mb-0 font-weight-light">
                  {new Date(modifiedAt).toLocaleString('pt-BR')}
                </p>
              </div>
            </CardBody>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <>
      <Row>
        <Colxx xxs="12">
          <Breadcrumb heading="menu.blank-page" match={match} />
          <Separator className="mb-5" />
        </Colxx>
      </Row>
      <Row className="mb-4 justify-content-center">
      <Colxx xxs="12" style={{ marginBottom: '4rem' }}>
        <CardBody className="d-flex flex-column align-items-center">
          <CardTitle style={{ marginBottom: '1rem', textAlign: 'center' }}>
            <IntlMessages id="portal.upload-image" />
            {loadingButtonImage && (
              <StyledImage src={AiIcon.src || AiIcon} alt="AI Icon" />
            )}
            {!loadingButtonImage && (
              <img src={AiIcon.src || AiIcon} alt="AI Icon" style={{ width: '5%', height: '24px' }} />
            )}
          </CardTitle>
          <div style={{ marginBottom: '1rem', width: '50%' }}>
            <Dropzone ref={dropzone} onFileChange={handleFileChange} />
          </div>
          <div className="position-relative d-lg-inline-block">
            {loadingButtonImage &&  <div className="loading" style={{ marginLeft: '3%' }} />}
            {!loadingButtonImage && (
              <a
                className="btn btn-outline-primary btn-sm ml-2"
                target="_top"
                href="#"
                onClick={handleButtonClick}
              >
                <IntlMessages id="portal.button-upload" />
                {' '}
                <i className="simple-icon-arrow-right-circle header-icons d-inline-block align-middle" />
              </a>
            )}
          </div>
        </CardBody>
      </Colxx>
    </Row>
      <Row>
        <Colxx>
          <GradientCardContainerVideo />
        </Colxx>
        <Colxx>
          <GradientCardContainer />
        </Colxx>
        {/* <Colxx>
          <ImageOverlayCard />
        </Colxx> */}
      </Row>
      <Row>
        <div className="position-relative d-lg-inline-block">
          {loadingCard &&  <div className="loading" style={{ marginLeft: '3%' }} />}
        </div>
        {!!kariotypes.length && (
          <>
            <Colxx xxs="12">
              <CardTitle>
                <IntlMessages id="carousel.title-folder" />
              </CardTitle>
            </Colxx>
            <Colxx xxs="12" className="pl-0 pr-0 mb-5">
              <GlideComponent
                settings={{
                  gap: 5,
                  perView: 3,
                  type: 'carousel',
                  autoplay: 10000,
                  breakpoints: {
                    600: { perView: 1 },
                    1400: { perView: 2 },
                  },
                }}
              >
                {kariotypes.map((item) => {
                  return (
                    <div key={item.id}>
                      <BasicCarouselItem {...item} />
                    </div>
                  );
                })}
              </GlideComponent>
            </Colxx>
          </>
        )}
        { !loadingCard && kariotypes.length === 0 && (
          <Colxx xxs="12">
            <CardTitle style={{ marginBottom: '2rem', marginTop: '1rem' }}>
              <IntlMessages id="portal.no-items" />
            </CardTitle>
          </Colxx>
        )}
      </Row>
      <Row>
        {/* { canAdd && (
          <>
            <Colxx lg="4" md="6" className="mb-4">
              <GradientWithButtonCard
                icon="iconsminds-folder-cloud"
                title=""
                detail={messages['ideogram.card-portal-folder']}
                idMessage="ideogram.card-button-folder"
                page="/app/folder/list"
              />
            </Colxx>
            <Colxx lg="4" md="6" className="mb-4">
              <GradientWithButtonCard
                icon="iconsminds-seed"
                title=""
                detail={messages['ideogram.card-portal-specie']}
                idMessage="ideogram.card-button-specie"
                page="/app/specie/pages/user/data-list"
              />
            </Colxx>
          </>
        )} */}
        <Colxx lg="6" md="6" className="mb-4">
          <GradientWithButtonCard
            icon="iconsminds-speach-bubble-asking"
            title=""
            detail={messages['help.card-portal']}
            idMessage="help.card-button-home"
            page="/app/knowledge/pages/faq"
            fisrt={true}
          />
        </Colxx>
        <Colxx lg="6" md="6" className="mb-4">
          <GradientWithButtonCard
            icon="iconsminds-woman-man"
            title=""
            detail={messages['ideogram.card-portal-access']}
            idMessage="ideogram.card-button-access"
            page="/app/profile/pages/user/account"
          />
        </Colxx>
      </Row>
    </>
  );
};

export default injectIntl(HomePage);
