import React from 'react';
import {
  CardText,
  Row,
  Card,
  CardTitle,
  CardImg,
  CardImgOverlay,
} from 'reactstrap';
import IntlMessages from '../../helpers/IntlMessages';
import { Colxx } from '../../components/common/CustomBootstrap';

const ImageOverlayCard = () => {
  return (
    <Row>
      <Colxx>
     
          <Card inverse style={{ marginBottom: '1rem' }}>
            <CardImg
              src="https://img.freepik.com/fotos-gratis/diversidade-de-antecedentes-dos-trabalhadores_1409-6271.jpg?t=st=1727372436~exp=1727376036~hmac=d0dde726b1378816be773db120b2bb2beedef114a3589fb546967b089f8a06eb&w=1380"
              alt="Card image cap"
            />
            <CardImgOverlay>
              <CardTitle>Humanos</CardTitle>
              <CardText>
                This is a wider card with supporting text below as a natural
                lead-in to additional content.
              </CardText>
            </CardImgOverlay>
          </Card>

          <Card inverse style={{ marginTop: '1rem' }}>
            <CardImg
              src="https://img.freepik.com/fotos-gratis/close-up-de-roxo-flores-ligado-arvore_23-2147924825.jpg?t=st=1727371953~exp=1727375553~hmac=ea29dd6499560a1f540ffd058778b205f263555f4e2da9d5140a04d4c8242649&w=1380"
              alt="Card image cap"
            />
            <CardImgOverlay>
              <CardTitle>Plantas</CardTitle>
              <CardText>
                This is a wider card with supporting text below as a natural
                lead-in to additional content.
              </CardText>
            </CardImgOverlay>
          </Card>
    
      
      </Colxx>
      <Colxx>
          <Card inverse style={{ marginBottom: '1rem' }}>
            <CardImg
              src="https://img.freepik.com/fotos-gratis/peixe-bonito-debaixo-d-agua_23-2150699343.jpg?t=st=1727372160~exp=1727375760~hmac=6ed2a1f08e7992cc0236178a8c97bc25a925e9da5574f968ef38310c0f903477&w=1380"
              alt="Card image cap"
            />
            <CardImgOverlay>
              <CardTitle>Peixes</CardTitle>
              <CardText>
                This is a wider card with supporting text below as a natural
                lead-in to additional content.
              </CardText>
            </CardImgOverlay>
          </Card>
           
        
            <Card inverse style={{ marginTop: '1rem' }}>
              <CardImg
                src="https://img.freepik.com/fotos-gratis/grupo-de-animais-fofos-em-fundo-branco_23-2150038555.jpg?t=st=1727371741~exp=1727375341~hmac=5d7513b09d04fda313a684e1f0e970105731ca71629305370f752b5ce679d9b2&w=1380"
                alt="Card image cap"
              />
              <CardImgOverlay>
                <CardTitle>Animais</CardTitle>
                <CardText>
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content.
                </CardText>
              </CardImgOverlay>
            </Card>
         
      </Colxx>
    </Row>
  );
};
export default ImageOverlayCard;
