import React, { useState, useEffect } from 'react';
import { Row, Card, CardTitle, Label, FormGroup, Button } from 'reactstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import styled from 'styled-components';
import { Formik, Form, Field } from 'formik';

import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import jwt_decode from 'jwt-decode';

import { NotificationManager } from '../../components/common/react-notifications';
import GradientCardContainerVideo from '../../containers/pages/dashboard/GradientCardContainerVideo';

import { loginUser, loginUserGoogle } from '../../redux/actions';
import { Colxx } from '../../components/common/CustomBootstrap';
import IntlMessages from '../../helpers/IntlMessages';
import Logo from '../../assets/images/logo-new.png';
import LogoWhite from '../../assets/images/logo-new-white.png';
import { isDarkTheme } from '../../helpers/Utils';

const LogoDiv = styled.img`
  width: 150px;
  //margin-left: 70px;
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
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';
  if (!clientId) return null;

  const handleSuccess = (response) => {
    loginUserGoogleAction(
      {
        token: response.credential,
        invite_id: null,
      },
      navigate
    );
  };

  const handleFailure = (error) => {
    NotificationManager.warning(error, 'Login', 5000, null, null, '');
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
    error = 'Please provide a email';
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
    error = 'Invalid email';
  }
  return error;
};

const Login = ({ loading, error, loginUserAction, loginUserGoogleAction }) => {
  const isDesktopModeAuth = process.env.REACT_APP_DESKTOP_MODE_AUTH === 'true';
  const [email, setEmail] = useState(isDesktopModeAuth ? '' : 'default@mail.com');
  const [password, setPassword] = useState(isDesktopModeAuth ? '' : 'root');

  const navigate = useNavigate();

  useEffect(() => {
    if (error) {
      NotificationManager.warning(error, 'Login', 5000, null, null, '');
    }
  }, [error]);

  const onUserLogin = (values) => {
    if (!loading) {
      if (values.email !== '' && values.password !== '') {
        setEmail(values.email);
        setPassword(values.password);
        loginUserAction(values, navigate);
      }
    }
  };

  const initialValues = { email, password };

  return (
    <Row className="h-100">
      <Colxx xxs="12" md="10" className="mx-auto my-auto flex h-dvh w-screen items-start pt-12 md:pt-0 md:items-center justify-center bg-background">
        <Card className="auth-card w-full max-w-md overflow-hidden rounded-2xl flex flex-col gap-12">
          {/* <div className="position-relative image-side " /> */}
          <GradientCardContainerVideo login={true} />
          {isDesktopModeAuth && (
          <div className="form-side">
            <LogoDiv src={Logo} alt="Logo Cancela Multa" />
            <CardTitle className="mb-4">
              <IntlMessages id="user.login-title" />
            </CardTitle>

            <Formik initialValues={initialValues} onSubmit={onUserLogin}>
              {({ errors, touched }) => (
                <Form className="av-tooltip tooltip-label-bottom">
                  <FormGroup className="form-group has-float-label">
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
                  <FormGroup className="form-group has-float-label">
                    <Label>
                      <IntlMessages id="user.password" />
                    </Label>
                    <Field
                      className="form-control"
                      type="password"
                      name="password"
                      validate={validatePassword}
                    />
                    {errors.password && touched.password && (
                      <div className="invalid-feedback d-block">
                        {errors.password}
                      </div>
                    )}
                  </FormGroup>
                  <div className="d-flex justify-content-between align-items-center">
                    <Button
                      color="primary"
                      className={`btn-shadow btn-multiple-state ${
                        loading ? 'show-spinner' : ''
                      }`}
                      size="lg"
                    >
                      <span className="spinner d-inline-block">
                        <span className="bounce1" />
                        <span className="bounce2" />
                        <span className="bounce3" />
                      </span>
                      <span className="label">
                        <IntlMessages id="user.login-button" />
                      </span>
                    </Button>
                  </div>
                  <GoogleAuth loginUserGoogleAction={loginUserGoogleAction} navigate={navigate}/>
                  <div className="d-flex justify-content-between" style={{ marginTop: '1rem' }}>
                    <NavLink to="/user/forgot-password">
                      <IntlMessages id="user.forgot-password-question" />
                    </NavLink>
                    <NavLink to="/user/register">
                      <IntlMessages id="user.create-account-question" />
                    </NavLink>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        )}
        {!isDesktopModeAuth && (
          <div className="form-side">
            <LogoDiv src={isDarkTheme() ? LogoWhite : Logo} alt="Logo Cancela Multa" />
            <Formik initialValues={initialValues} onSubmit={onUserLogin}>
              {({ errors, touched }) => (
                <Form className="av-tooltip tooltip-label-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <Button
                      color="primary"
                      className={`btn-shadow btn-multiple-state ${
                        loading ? 'show-spinner' : ''
                      }`}
                      size="xl"
                      style={{ width: '100%', marginTop: '2rem' }}
                    >
                      <span className="spinner d-inline-block">
                        <span className="bounce1" />
                        <span className="bounce2" />
                        <span className="bounce3" />
                      </span>
                      <span className="label">
                        <IntlMessages id="auth-desktop.start-button" />
                      </span>
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        )}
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
  loginUserAction: loginUser,
  loginUserGoogleAction: loginUserGoogle,
})(Login);
