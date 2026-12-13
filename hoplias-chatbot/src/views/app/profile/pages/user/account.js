import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Row,
  Card,
  CardTitle,
  CardBody,
  InputGroup,
  Input,
  Button,
} from 'reactstrap';
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { injectIntl, useIntl } from 'react-intl';

import Breadcrumb from '../../../../../containers/navs/Breadcrumb';
import {
  Separator,
  Colxx,
} from '../../../../../components/common/CustomBootstrap';
import { NotificationManager } from '../../../../../components/common/react-notifications';
import IntlMessages from '../../../../../helpers/IntlMessages';
import { getMe, updateMe } from '../../../../../services/user-service';
import { formatCnpjCpf, formatPhoneNumber } from '../../../../../helpers/Utils';

const AccountPages = ({ match }) => {
  const intl = useIntl();

  const [isLoaded, setIsLoaded] = useState(false);
  const [id, setId] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [document, setDocument] = useState('');
  const [codePhone, setCodePhone] = useState("");
  const [phone, setPhone] = useState('');

  useEffect(() => {
    async function fetchData() {
      getMe()
        .then((res) => {
          return res.data;
        })
        .then((data) => {
          const user = data;
          setId(user.id);
          setName(user?.name ? user.name : '');
          setEmail(user?.email ? user.email : '');
          setDocument(user?.cpf_cnpj ? user.cpf_cnpj: '');
          setCodePhone(user?.code_country ? user.code_country : '')
          setPhone(user?.phone ? user.phone : '');
          setTimeout(setIsLoaded(true), 3000);
        })
        .catch((error) => {
          if (error?.response?.status === 403) {
            NotificationManager.warning(
              <IntlMessages id="label.authorization" />,
              <IntlMessages id="notification.list-users-not-auth" />,
              3000,
              null,
              null,
              ''
            );
          } else {
            NotificationManager.error(
              <IntlMessages id="label.error" />,
              <IntlMessages id="notification.list-error" />,
              3000,
              null,
              null,
              ''
            );
          }
        });
      setTimeout(setIsLoaded(true), 3000);
    }
    fetchData();
    // eslint-disable-next-line
  }, []);

  const getPayload = () => {
    if (password.length >= 6) {
      return {
        name,
        email,
        password,
        code_country: codePhone,
        phone,
        cpf_cnpj: document,
      };
    }
    return {
      name,
      email,
      code_country: codePhone,
      phone,
      cpf_cnpj: document,
    };
  };

  return !isLoaded ? (
    <div className="loading" />
  ) : (
    <>
      <Row>
        <Colxx xxs="12">
          <h1>
            <IntlMessages id="pages.details-title" />
          </h1>
          <div className="text-zero top-right-button-container">
            <NavLink to="/app">
              <Button color="secondary" outline>
                <IntlMessages id="pages.go-home" />
              </Button>
            </NavLink>
          </div>

          <Breadcrumb match={match} />
          <Separator className="mb-5" />

          <Row>
            <Colxx xxs="12" xl="12" className="col-left">
              <Card className="mb-4">
                <CardBody>
                  <CardTitle>
                    <IntlMessages id="pages-input-account" />
                  </CardTitle>

                  <InputGroup className="mb-4">
                      <Button outline color="secondary" size="lg">
                        <IntlMessages id="pages.complete-name" />
                      </Button>
                    <Input
                      placeholder={intl.formatMessage({ id: "profile.placeholder-name" })}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </InputGroup>

                  <InputGroup className="mb-4">
                      <Button outline color="secondary" size="lg">
                        <IntlMessages id="pages.email" />
                      </Button>
                    <Input
                      placeholder={intl.formatMessage({ id: "profile.placeholder-email" })}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </InputGroup>

                  <InputGroup className="mb-4">
                      <Button outline color="secondary" size="lg">
                        <IntlMessages id="pages.password" />
                      </Button> 
                    <Input
                      placeholder={intl.formatMessage({ id: "profile.placeholder-password" })}
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </InputGroup>

                  <InputGroup className="mb-4">
                      <Button outline color="secondary" size="lg">
                        <IntlMessages id="pages.document-cpf" />
                      </Button>
                    <Input
                      placeholder={intl.formatMessage({ id: "profile.placeholder-document" })}
                      value={document}
                      maxLength={18}
                      onChange={(e) => setDocument(formatCnpjCpf(e.target.value))}
                    />
                  </InputGroup>
                  <InputGroup className="mb-4">
                      <Button outline color="secondary" size="lg">
                        <IntlMessages id="pages.phone" />
                      </Button>
                    <Input
                      placeholder={intl.formatMessage({ id: "profile.placeholder-phone" })}
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
                    />
                  </InputGroup>
                  <InputGroup className="mb-4">
                    <PhoneInput
                    style={{ width: '100%' }}
                      country={"br"}
                      value={codePhone}
                      onChange={(code) => setCodePhone(code)}
                      placeholder={intl.formatMessage({ id: "profile.placeholder-code" })}
                    />
                  </InputGroup>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      marginTop: '1rem'
                    }}
                  >
                    <Button
                      className="mr-1 mb-2"
                      color="secondary"
                      onClick={() =>
                        updateMe(id, getPayload())
                          .then((response) => {
                            if (response === false) {
                              NotificationManager.warning(
                                <IntlMessages id="label.error" />,
                                <IntlMessages id="pages.error-update" />,
                                3000,
                                null,
                                null,
                                ''
                              );
                            }
                            if (response.status === 200) {
                              NotificationManager.success(
                                <IntlMessages id="user.profile-label" />,
                                <IntlMessages id="user.profile-updated" />,
                                3000,
                                null,
                                null,
                                ''
                              );
                            }
                          })
                          .catch(console.error)
                      }
                      disabled={
                        name.length === 0 ||
                        email.length === 0
                      }
                    >
                      <IntlMessages id="pages.submit" />
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </Colxx>
          </Row>
        </Colxx>
      </Row>
    </>
  );
};
export default injectIntl(AccountPages);
