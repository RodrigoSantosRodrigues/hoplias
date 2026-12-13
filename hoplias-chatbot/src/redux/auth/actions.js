/* eslint-disable import/no-cycle  */
import {
  LOGIN_USER,
  LOGIN_USER_GOOGLE,
  LOGIN_USER_SUCCESS,
  LOGOUT_USER,
  REGISTER_USER,
  REGISTER_USER_SUCCESS,
  LOGIN_USER_ERROR,
  REGISTER_USER_ERROR,
  FORGOT_PASSWORD,
  FORGOT_PASSWORD_SUCCESS,
  FORGOT_PASSWORD_ERROR,
  RESET_PASSWORD,
  RESET_PASSWORD_SUCCESS,
  RESET_PASSWORD_ERROR,
} from '../actions';

export const loginUser = (user, navigate) => ({
  type: LOGIN_USER,
  payload: { user, navigate },
});
export const loginUserGoogle = (user, navigate) => ({
  type: LOGIN_USER_GOOGLE,
  payload: { user, navigate },
});
export const loginUserSuccess = (login) => ({
  type: LOGIN_USER_SUCCESS,
  payload: login,
});
export const loginUserError = (message) => ({
  type: LOGIN_USER_ERROR,
  payload: { message },
});

export const forgotPassword = (forgotUserMail, navigate) => ({
  type: FORGOT_PASSWORD,
  payload: { forgotUserMail, navigate },
});
export const forgotPasswordSuccess = (forgotUserMail) => ({
  type: FORGOT_PASSWORD_SUCCESS,
  payload: forgotUserMail,
});
export const forgotPasswordError = (message) => ({
  type: FORGOT_PASSWORD_ERROR,
  payload: { message },
});

export const resetPassword = (resetUserPassword, navigate) => ({
  type: RESET_PASSWORD,
  payload: { resetUserPassword, navigate },
});
export const resetPasswordSuccess = (resetUserPassword) => ({
  type: RESET_PASSWORD_SUCCESS,
  payload: resetUserPassword,
});
export const resetPasswordError = (message) => ({
  type: RESET_PASSWORD_ERROR,
  payload: { message },
});

export const registerUser = (user, navigate) => ({
  type: REGISTER_USER,
  payload: { user, navigate },
});
export const registerUserSuccess = (user) => ({
  type: REGISTER_USER_SUCCESS,
  payload: user,
});
export const registerUserError = (message) => ({
  type: REGISTER_USER_ERROR,
  payload: { message },
});

export const logoutUser = (navigate) => ({
  type: LOGOUT_USER,
  payload: { navigate },
});
