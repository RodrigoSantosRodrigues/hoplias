import { Field, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Alert,
  Button,
  Card,
  CardTitle,
  FormGroup,
  Label,
  Row,
} from 'reactstrap';
import styled from 'styled-components';
import Logo from '../../assets/images/logo-new.png';
import { Colxx } from '../../components/common/CustomBootstrap';
import { NotificationManager } from '../../components/common/react-notifications';
import IntlMessages from '../../helpers/IntlMessages';
import { forgotPassword } from '../../redux/actions';
import { recoverValidateCode } from '../../services/user-service';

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

const validateEmail = (value) => {
  let error;
  if (!value) {
    error = 'Por favor insira um email';
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
    error = 'E-mail invalido';
  }
  return error;
};

const ForgotPassword = ({
  forgotUserMail,
  loading,
  error,
  forgotPasswordAction,
}) => {
  const query = new URLSearchParams(window.location.search);
  const navigate = useNavigate();
  const [emailVerified, setEmailVerified] = useState(false);
  const [verificationCode, setVerificationCode] = useState(
    query.get('code') ? query.get('code') : ''
  );
  const [initialValues, setInitialValues] = useState({
    email: '',
    verificationCode: '',
  });
  const [showAlert, setShowAlert] = useState(false);

  const onForgotPassword = async (values) => {
    if (values && values.email) {
      await forgotPasswordAction(values, navigate);
    }
  };

  const onVerifyCode = async () => {
    if (verificationCode) {
      const response = await recoverValidateCode({
        code: verificationCode,
      });

      if (response.status === 200) {
        NotificationManager.success(
          '',
          'Token validado com sucesso',
          5000,
          null,
          null,
          ''
        );
        setEmailVerified(false);
        setShowAlert(true);
        setTimeout(() => {
          setShowAlert(true);
        }, 50000);
        navigate(`/user/reset-password?code=${verificationCode}`);
      } else {
        NotificationManager.warning(
          '',
          'Código de verificação inválido',
          5000,
          null,
          null,
          ''
        );
      }
    }
  };

  useEffect(() => {
    if (error) {
      NotificationManager.warning(
        error,
        'Error ao recuperar senha',
        3000,
        null,
        null,
        ''
      );
    } else if (!loading && forgotUserMail) {
      setEmailVerified(true);
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
      }, 50000);
      NotificationManager.success(
        '',
        'Email enviado com sucesso',
        3000,
        null,
        null,
        ''
      );
    }
  }, [error, forgotUserMail, loading]);

  useEffect(() => {
    if (verificationCode) {
      setInitialValues({
        email: '',
        verificationCode,
      });
      setEmailVerified(true);
      setShowAlert(true);
      setShowAlert(false);
    }
  }, [verificationCode]);

  return (
    <Row className="h-100">
      <Colxx xxs="12" md="10" className="mx-auto my-auto">
        <Card className="auth-card">
          <div className="position-relative image-side " />
          <div className="form-side">
            <NavLink to="/" className="white">
              <LogoDiv src={Logo} alt="Logo Cancela Multa" />
            </NavLink>
            <CardTitle className="mb-4">
              <IntlMessages id="user.forgot-password" />
            </CardTitle>

            <Formik
              initialValues={initialValues}
              onSubmit={emailVerified ? onVerifyCode : onForgotPassword}
            >
              {({ errors, touched }) => (
                <Form className="av-tooltip tooltip-label-bottom">
                  {!emailVerified && (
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
                  )}

                  {emailVerified && (
                    <>
                      {showAlert && (
                        <Alert color="primary" className="rounded">
                          <IntlMessages id="user.verification.alert" />
                        </Alert>
                      )}
                      <FormGroup className="form-group has-float-label">
                        <Label>
                          <IntlMessages id="user.verification.title" />
                        </Label>
                        <Field
                          id="verificationCode"
                          className="form-control"
                          name="verificationCode"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value)}
                        />
                      </FormGroup>
                    </>
                  )}

                  <div className="d-flex justify-content-between align-items-center">
                    <NavLink to="/user/login">
                      <IntlMessages id="user.back" />
                    </NavLink>
                    <Button
                      color="primary"
                      className={`btn-shadow btn-multiple-state ${
                        loading ? 'show-spinner' : ''
                      }`}
                      size="lg"
                      type="submit"
                    >
                      <span className="label">
                        {emailVerified ? (
                          <IntlMessages id="user.verification" />
                        ) : (
                          <IntlMessages id="user.reset-password-button" />
                        )}
                      </span>
                    </Button>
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
  const { forgotUserMail, loading, error } = authUser;
  return { forgotUserMail, loading, error };
};

export default connect(mapStateToProps, {
  forgotPasswordAction: forgotPassword,
})(ForgotPassword);
