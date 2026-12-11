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

import { injectIntl } from 'react-intl';
import Breadcrumb from '../../../../../containers/navs/Breadcrumb';
import {
  Separator,
  Colxx,
} from '../../../../../components/common/CustomBootstrap';
import { NotificationManager } from '../../../../../components/common/react-notifications';
import IntlMessages from '../../../../../helpers/IntlMessages';
import { getMe, updateMe } from '../../../../../services/user-service';
import { formatCnpjCpf } from '../../../../../helpers/Utils';

const AccountPages = ({ match }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [id, setId] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [document, setDocument] = useState('');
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
          setName(user.name);
          setEmail(user.email);
          setDocument(formatCnpjCpf(user.cpf_cnpj));
          setPhone(user.phone);
          setTimeout(setIsLoaded(true), 3000);
        })
        .catch((error) => {
          if (error?.response?.status === 403) {
            NotificationManager.warning(
              '',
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
        phone,
        cpf_cnpj: document,
      };
    }
    return {
      name,
      email,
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

                  <InputGroup className="mb-3">
                      <Button outline color="secondary" size="lg">
                        Nome
                      </Button>
                    <Input
                      placeholder="Digite o nome"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </InputGroup>

                  <InputGroup className="mb-3">
                      <Button outline color="secondary" size="lg">
                        Email
                      </Button>
                    <Input
                      placeholder="Digite o email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </InputGroup>

                  <InputGroup className="mb-3">
                      <Button outline color="secondary" size="lg">
                        Senha
                      </Button>
                    <Input
                      placeholder="Digite a senha, mínimo 6 caracteres"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </InputGroup>

                  <InputGroup className="mb-3">
                      <Button outline color="secondary" size="lg">
                        CPF
                      </Button>
                    <Input
                      placeholder="Digite o documento"
                      value={formatCnpjCpf(document)}
                      onChange={(e) => setDocument(
                        formatCnpjCpf(e.target.value)
                      )}
                    />
                  </InputGroup>

                  <InputGroup className="mb-3">
                      <Button outline color="secondary" size="lg">
                        Telefone
                      </Button>
                    <Input
                      placeholder="Digite o telefone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </InputGroup>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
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
                                'Usuário',
                                'Usuário alterado com sucesso!',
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
                        email.length === 0 ||
                        document.length === 0 ||
                        phone.length === 0
                      }
                    >
                      Salvar alteração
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
