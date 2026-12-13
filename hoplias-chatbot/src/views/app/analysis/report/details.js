/* eslint-disable react/no-danger */
import React, { useEffect, useState } from 'react';
import { Row, Card, CardBody, Table, Col } from 'reactstrap';
import { useIntl } from 'react-intl';

import Canvas from '../../../../components/editor/canvas/CanvasSegmentation';
import Breadcrumb from '../../../../containers/navs/Breadcrumb';
import KarioplotIdeogram from "../../../../components/karioplotIdeogram.js";
import {
  Separator,
  Colxx,
} from '../../../../components/common/CustomBootstrap';
import IntlMessages from '../../../../helpers/IntlMessages';
import { getById } from '../../../../services/kariotype-service';
import { isDarkTheme } from '../../../../helpers/Utils';

const Invoice = ({ match }) => {
  const intl = useIntl();
  const reportHost = typeof window !== 'undefined' ? window.location.host : '';
  const reportLabel = String(intl.messages['kariotype.report-label'] || 'Report created on {host}')
    .replaceAll('{host}', reportHost)
    .replace(/hoplias\.com/gi, reportHost)
    .replace('हॉपलियास.कॉम', reportHost);

  const query = new URLSearchParams(window.location.search);

  const [loadWorkArea, setLoadWorkArea] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const [objects, setObjects] = useState(null)
  const [karioData, setKarioData] = useState(null);
  const [canvaObjects, setCanvaObjects] = useState(null);

  useEffect(() => {
    function fetchData() {
      const kariotypeId = query.get('e');
      if (kariotypeId) {
        getById(kariotypeId, 1, 'report')
          .then((res) => {
            return res.data;
          })
          .then((data) => {
            const kario = data.data;
            const textEx = kario.canva.objects.find((item) => item.type === "textbox")
            const textLabelList = []
            const dataObjects = kario.work_area.objects.map((obj) => {
              if (obj.type === 'polygon') {
                textLabelList.push({ ...textEx, id: String(obj.id), top: obj.top -10, left: obj.left + 5, text: String(obj.id), fill: '#ed7117', stroke: '#ed7117', "fontSize": "13"});
                return {
                  ...obj,
                  angle: 0
                };
              }
              return obj;
            });
            const obj = dataObjects.concat(textLabelList);
         
            setObjects(obj);
            setCanvaObjects(applyDarkTheme(kario.canva.objects))
            setKarioData(kario);
            setIsLoaded(true);
          })
          .catch((error) => {
            setIsLoaded(true);
          });
      } else {
        setIsLoaded(true);
      }
    }
    if (!loadWorkArea) {
      fetchData();
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  function applyDarkTheme(objects) {
    if (isDarkTheme()) {
      return objects.map(obj => {
        if (obj.type === "image" && obj.id === "workarea") {
          return {
            ...obj,
            backgroundColor: "#2d2d2d"
          };
        }
    
        if (obj.type === "textbox") {
          const cleanedStyles = {};
      
          if (obj.styles && typeof obj.styles === 'object') {
            for (const line in obj.styles) {
              cleanedStyles[line] = {};
              for (const char in obj.styles[line]) {
                cleanedStyles[line][char] = {
                  ...obj.styles[line][char],
                  fill: "#8f8f8f"
                };
              }
            }
          }
    
          return {
            ...obj,
            fill: "#8f8f8f",
            stroke: null,
            strokeWidth: 0,
            fontSize: Number(obj.fontSize) || 16,
            styles: cleanedStyles
          };
        }
    
        return obj;
      });
    }
    return objects;
  }

  const chromosomeTypes = {
    metacentric: 'm',
    acrocentric: 'a',
    subtelocentric: 'st',
    submetacentric: 'sm'
  };

  return !isLoaded ? (
    <>
      <span>
        {intl.messages['kariotype.message-loading']}
      </span>
      <div className="loading" />
    </>
  ) : (
    <>
      {karioData && (
      <>
      <Row>
        <Colxx xxs="12">
          <Breadcrumb heading="menu.report" match={match} />
          <Separator className="mb-5" />
        </Colxx>
      </Row>
      <Row>
        <Colxx xxs="12">
          <Card className="mb-5">
            <CardBody>
              <Row>
                <div className="col">
                  <IntlMessages id="pages.report-info-print" />
                </div>
                <Col className="col-auto">
                  <i className="simple-icon-printer" style={{ fontSize: 30 }} onClick={handlePrint} />
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Colxx>
      </Row>

      <Row className="invoice flex justify-between items-center">
        <Colxx xxs="12" md="6" className="mb-4">
          <Card className="mb-5 invoice-contents">
            <CardBody className="d-flex flex-column justify-content-between">
              <div className="d-flex flex-column">
                <div className="d-flex flex-row justify-content-between mb-5">
                  <div className="d-flex flex-column w-50 mr-2 p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">
                      {`ID: ${karioData.id}`}
                    </p>
                  </div>
                  <div className="d-flex w-50 flex-column text-right p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">{`Chrom #: ${karioData.chromosomes.length}`}</p>
                    <p className="mb-0">{karioData.created_at}</p>
                  </div>
                </div>

                <div style={{ height: 500, marginBottom: '2rem' }}>
                  {objects && (
                    <CardBody style={{ width: "100%", height: "100%", overflow: 'auto', padding: 0 }}>
                      <Canvas 
                        imageNow={applyDarkTheme(objects)}
                        id={1}
                        editable={false}
                      />
                    </CardBody>
                  )}
                </div>
                <div className="border-bottom pt-3 mb-5" />
                <p className="text-muted text-small text-center">
                  {reportLabel}.{' '}
                </p>
              </div>
            </CardBody>
          </Card>
        </Colxx>

        <Colxx xxs="12" md="6" className="mb-4">
          <Card className="mb-5 invoice-contents">
            <CardBody className="d-flex flex-column justify-content-between">
              <div className="d-flex flex-column">
                <div className="d-flex flex-row justify-content-between mb-5">
                  <div className="d-flex flex-column w-50 mr-2 p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">
                      {`ID: ${karioData.id}`}
                    </p>
                  </div>
                  <div className="d-flex w-50 flex-column text-right p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">{`Chrom #: ${karioData.chromosomes.length}`}</p>
                    <p className="mb-0">{karioData.created_at}</p>
                  </div>
                </div>
                <div style={{ height: 500, marginBottom: '2rem' }}>
                  {canvaObjects && (
                    <CardBody style={{ width: "100%", height: "100%", overflow: 'auto', padding: 0 }}>
                      <Canvas 
                        imageNow={canvaObjects}
                        id={2}
                        editable={false}
                      />
                    </CardBody>
                  )}
                </div>
                <div className="border-bottom pt-3 mb-5" />
                <p className="text-muted text-small text-center">
                  {reportLabel}.{' '}
                </p>
              </div>
            </CardBody>
          </Card>
        </Colxx>

        <Colxx xxs="12" md="6" className="mb-4">
          <Card className="mb-5 invoice-contents">
            <CardBody className="d-flex flex-column justify-content-between">
              <div className="d-flex flex-column">
                <div className="d-flex flex-row justify-content-between mb-5">
                  <div className="d-flex flex-column w-50 mr-2 p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">
                      {`ID: ${karioData.id}`}
                    </p>
                  </div>
                  <div className="d-flex w-50 flex-column text-right p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">{`Chrom #: ${karioData.chromosomes.length}`}</p>
                    <p className="mb-0">{karioData.created_at}</p>
                  </div>
                </div>
                <div style={{ height: 500, marginBottom: '2rem' }}>
                    <CardBody style={{ width: "100%", height: "100%", overflow: 'auto', padding: 0 }}>
                      <KarioplotIdeogram karioplotIdeo={karioData.ideogram.citogenetic_view} report={true} />
                    </CardBody>
                </div>
                <div className="border-bottom pt-3 mb-5" />
                <p className="text-muted text-small text-center">
                  {reportLabel}.{' '}
                </p>
              </div>
            </CardBody>
          </Card>
        </Colxx>

        <Colxx xxs="12" md="6">
          <Card className="mb-5 invoice-contents">
            <CardBody className="d-flex flex-column justify-content-between">
              <div className="d-flex flex-column">
                <div className="d-flex flex-row justify-content-between mb-5">
                  <div className="d-flex flex-column w-50 mr-2 p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">
                      {`ID: ${karioData.id}`}
                    </p>
                  </div>
                  <div className="d-flex w-50 flex-column text-right p-4 text-semi-muted bg-semi-muted">
                    <p className="mb-0">{`Chrom #: ${karioData.chromosomes.length}`}</p>
                    <p className="mb-0">{karioData.created_at}</p>
                  </div>
                </div>

                <div style={{ maxHeight: 500, overflowY: 'auto', marginBottom: '2rem' }}>
                  <Table borderless style={{ minHeight: 500 }}>
                    <thead>
                      <tr>
                        <th className="text-muted text-extra-small mb-2">CHROM ID</th>
                        <th className="text-muted text-extra-small mb-2">LOWER (px)</th>
                        <th className="text-muted text-extra-small mb-2">UPPER (px)</th>
                        <th className="text-muted text-extra-small mb-2">RA</th>
                        <th className="text-muted text-extra-small mb-2">CLASS</th>
                        <th className="text-right text-muted text-extra-small mb-2">SIZE (px/μm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {karioData.chromosomes.map((chromosome, index) => (
                        <tr key={index} style={{ fontSize: "0.45rem", lineHeight: "0.2rem" }}>
                          <td style={{ paddingTop: '.2rem', paddingBottom: '.2rem' }}>{chromosome.id_chromosome}</td>
                          <td style={{ paddingTop: '.2rem', paddingBottom: '.2rem' }}>{chromosome.lower_chromatide_size}px</td>
                          <td style={{ paddingTop: '.2rem', paddingBottom: '.2rem' }}>{chromosome.upper_chromatide_size}px</td>
                          <td style={{ paddingTop: '.2rem', paddingBottom: '.2rem' }}>{chromosome.rb_mean.toFixed(2)}</td>
                          <td style={{ paddingTop: '.2rem', paddingBottom: '.2rem' }}>{chromosomeTypes[chromosome.chromosomes_class]}</td>
                          <td className="text-right" style={{ paddingTop: '.2rem', paddingBottom: '.2rem' }}>{`${chromosome.size_chrom}px / ${chromosome.base_pairs}μm`}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </div>
              <div className="d-flex flex-column">
                <div className="border-bottom pt-3 mb-5" />
                <p className="text-muted text-small text-center">
                  {reportLabel}.{' '}
                </p>
              </div>
            </CardBody>
          </Card>
        </Colxx>
      </Row>
      </>
      )}
    {!karioData && (
      <span>
        Nenhum registro carregado
      </span>
    )}
    </>
  );
};

export default Invoice;
