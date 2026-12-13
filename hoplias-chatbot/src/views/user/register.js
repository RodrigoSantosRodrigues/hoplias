import React, { useState, useEffect } from 'react';
import {
  Row,
  Card,
  CardTitle,
  FormGroup,
  Label,
  Input,
  Button,
} from 'reactstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { registerUser, loginUserGoogle } from '../../redux/actions';
import styled from 'styled-components';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
//import jwt_decode from 'jwt-decode';
import { Formik, Form, Field } from 'formik';
import { useIntl } from 'react-intl';

import IntlMessages from '../../helpers/IntlMessages';
import { Colxx } from '../../components/common/CustomBootstrap';
import { adminRoot } from '../../constants/defaultValues';
import Logo from '../../assets/images/logo-new.png';
import { NotificationManager } from '../../components/common/react-notifications';

const LogoDiv = styled.img`
  width: 150px;
  margin-left: 70px;
  margin-bottom: 20px;

  @media (max-width: 1450px) {
    margin-left: 18px;
  }

  @media (max-width: 1000px) {
    margin-left: 100px;
  }

  @media (max-width: 576px) {
    margin-left: 18px;
  }
`;

function GoogleAuth({ loginUserGoogleAction, navigate }) {
  const query = new URLSearchParams(window.location.search);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';
  if (!clientId) return null;

  const inviteId = query.get('invite') ? query.get('invite') : null;

  const handleSuccess = (response) => {
    loginUserGoogleAction(
      {
        token: response.credential,
        invite_id: inviteId,
      },
      navigate
    );
  };

  const handleFailure = (error) => {
    NotificationManager.warning(error, 'Register', 5000, null, null, '');
  };

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div className="App" style={{ marginTop: '1rem' }}>
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={handleFailure}
        />
      </div>
    </GoogleOAuthProvider>
  );
}

const validatePassword = (value) => {
  let error;
  if (!value) {
    error = 'Please provide a password';
  } else if (value.length < 6) {
    error = 'Minimum 6 characters';
  }
  return error;
};

const validateEmail = (value) => {
  let error;
  if (!value) {
    error = 'Por favor, informe um email';
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
    error = 'Invalid mail';
  }
  return error;
};

const Register = ({ loading, error, registerUserAction, loginUserGoogleAction }) => {
  const intl = useIntl();
  const navigate = useNavigate();
  const query = new URLSearchParams(window.location.search);

  const [email, setEmail] = useState('');
  // const [password] = useState('');
  const [name, setName] = useState('');
  const inviteId = query.get('invite') ? query.get('invite') : null;

  useEffect(() => {
    if (error) {
      NotificationManager.warning(error, 'Register', 5000, null, null, '');
    }
  }, [error]);

  const onUserRegister = (values) => {
    if (!loading) {
      if (values.email !== '' && values.name !== '') {
        setName(values.name);
        setEmail(values.email);
        registerUserAction({ ...values, invite_id: inviteId }, navigate);
      }
    }
  };

  const initialValues = { email, name };

  return (
    <Row className="h-100">
      <Colxx xxs="12" md="12" className="mx-auto my-auto">
        <Card className="auth-card">
          <div className="position-relative image-side ">
          </div>
          <div className="form-side">
            <LogoDiv src={Logo} alt="Logo hoplias" />
            <CardTitle className="mb-4">
              <IntlMessages id="user.register" />
            </CardTitle>

            <Formik initialValues={initialValues} onSubmit={onUserRegister}>
              {({ errors, touched }) => (
                <Form>
                  <FormGroup className="form-group has-float-label  mb-4">
                    <Label>
                      <IntlMessages id="user.fullname" />
                    </Label>
                    <Field
                      className="form-control"
                      name="name"
                    />
                  </FormGroup>

                  <FormGroup className="form-group has-float-label  mb-4">
                    <Label>
                      <IntlMessages id="user.email" />
                    </Label>
                    <Field
                      className="form-control"
                      name="email"
                      validate={validateEmail}
                    />
                    {errors.email && touched.email && (
                      <div className="invalid-feedback d-block">
                        {errors.email}
                      </div>
                    )}
                  </FormGroup>

                  {/* <FormGroup className="form-group has-float-label  mb-4">
                    <Label>
                      <IntlMessages id="user.password" defaultValue={password} />
                    </Label>
                    <Input type="password" />
                  </FormGroup> */}

                  <div className="d-flex justify-content-between">
                    <Button
                      color="primary"
                      className={`btn-shadow btn-multiple-state ${
                        loading ? 'show-spinner' : ''
                      }`}
                      size="lg"
                    >
                      <IntlMessages id="user.register-button" />
                    </Button>
                  </div>
                  <GoogleAuth loginUserGoogleAction={loginUserGoogleAction} navigate={navigate} />
                  <div className="d-flex justify-content-between" style={{ marginTop: '1rem' }}>
                    <NavLink to="/user/forgot-password">
                      <IntlMessages id="user.forgot-password-question" />
                    </NavLink>
                    <NavLink to="/user/login">
                      {intl.messages['user-has-account']}
                    </NavLink>
                  </div>
                </Form>
              )}
              </Formik>
          </div>
        </Card>
      </Colxx>
    </Row>
  );
};
const mapStateToProps = ({ authUser }) => {
  const { loading, error } = authUser;
  return { loading, error };
};


export default connect(mapStateToProps, {
  registerUserAction: registerUser,
  registerUserGoogleAction: loginUserGoogle
})(Register);
