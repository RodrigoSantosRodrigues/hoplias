import { Field, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button, Card, CardTitle, FormGroup, Label, Row } from 'reactstrap';
import styled from 'styled-components';
import Logo from '../../assets/images/logo-new.png';
import { Colxx } from '../../components/common/CustomBootstrap';
import { NotificationManager } from '../../components/common/react-notifications';
import IntlMessages from '../../helpers/IntlMessages';
import { resetPassword } from '../../redux/actions';

const validateNewPassword = (values) => {
  const { newPassword, newPasswordAgain } = values;
  const errors = {};
  if (newPasswordAgain && newPassword !== newPasswordAgain) {
    errors.newPasswordAgain = 'Verifique a nova senha';
  }
  return errors;
};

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

const ResetPassword = ({
  location,
  loading,
  error,
  resetUserPassword,
  resetPasswordAction,
}) => {
  const [newPassword] = useState('');
  const [newPasswordAgain] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (error) {
      NotificationManager.warning(
        error,
        'Error in access',
        3000,
        null,
        null,
        ''
      );
    } else if (!loading && resetUserPassword && resetUserPassword.success) {
      NotificationManager.success(
        '',
        'Sucess!',
        3000,
        null,
        null,
        ''
      );
      setTimeout(() => {
        navigate('/user/login');
      }, 2000);
    }
  }, [error, navigate, resetUserPassword, loading]);

  const onResetPassword = async (values) => {
    if (values.newPassword === values.newPasswordAgain) {
      const params = new URLSearchParams(location.search);
      const code = params.get('code');

      if (code) {
        await resetPasswordAction(
          {
            password: values.newPassword,
            code,
          },
          navigate
        );
      } else {
        NotificationManager.warning(
          '',
          'Please provide a password',
          3000,
          null,
          null,
          ''
        );
      }
    }
  };

  const initialValues = { newPassword, newPasswordAgain };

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
              <IntlMessages id="user.reset-password" />
            </CardTitle>

            <Formik
              validate={validateNewPassword}
              initialValues={initialValues}
              onSubmit={onResetPassword}
            >
              {({ errors, touched }) => (
                <Form className="av-tooltip tooltip-label-bottom">
                  <FormGroup className="form-group has-float-label">
                    <Label>
                      <IntlMessages id="user.new-password" />
                    </Label>
                    <Field
                      className="form-control"
                      name="newPassword"
                      type="password"
                    />
                  </FormGroup>
                  <FormGroup className="form-group has-float-label">
                    <Label>
                      <IntlMessages id="user.new-password.again" />
                    </Label>
                    <Field
                      className="form-control"
                      name="newPasswordAgain"
                      type="password"
                    />
                    {errors.newPasswordAgain && touched.newPasswordAgain && (
                      <div className="invalid-feedback d-block">
                        {errors.newPasswordAgain}
                      </div>
                    )}
                  </FormGroup>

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
                    >
                      <span className="spinner d-inline-block">
                        <span className="bounce1" />
                        <span className="bounce2" />
                        <span className="bounce3" />
                      </span>
                      <span className="label">
                        <IntlMessages id="user.reset-password-button" />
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
  const { resetUserPassword, loading, error } = authUser;
  return { resetUserPassword, loading, error };
};

export default connect(mapStateToProps, {
  resetPasswordAction: resetPassword,
})(ResetPassword);
