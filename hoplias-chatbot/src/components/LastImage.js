import React from "react";
import { useIntl } from 'react-intl';
import { Card, CardBody, CardTitle, Container, Row, Col } from "reactstrap";
import { useSelector } from 'react-redux';

const LastImage = ({ text: source }) => {
    const intl = useIntl();
    const ideogramReducer = useSelector((state) => state.ideogramReducer);
    const stored = ideogramReducer.ideogram_data ? ideogramReducer.ideogram_data.text_gff : "";
    const textData = source != null ? source : stored;
    const text = (id, fallback) => intl.messages[id] || fallback;

    const handleDownload = () => {
        const blob = new Blob([textData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'ideogram.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
      <>
        <Container fluid>
          <div className="header-body">
            <Row>
              <Col lg="12" xl="12">
                <Card className="card-stats mb-4 mb-xl-0">
                  <CardBody>
                    <Row>
                      <div className="col">
                        <CardTitle
                          tag="h5"
                          className="text-muted mb-0"
                        >
                          {text('ideogram.txt-file', 'TXT file')}
                        </CardTitle>
                        <span className="h4 font-weight-bold mb-0">
                          {text('ideogram.download', 'Download')}
                        </span>
                      </div>
                      <Col className="col-auto">
                        <i className="simple-icon-cloud-download" style={{ fontSize: 30 }} onClick={handleDownload} />
                      </Col>
                    </Row>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </div>
        </Container>
      </>
    );
  }


export default LastImage;
