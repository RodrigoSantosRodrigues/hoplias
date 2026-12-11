import { all, call, fork, put, takeEvery } from 'redux-saga/effects';
import { auth } from '../../helpers/Firebase';
import { useNavigate } from 'react-router-dom';
import {
  login,
  loginGoogle,
  register,
  recoverEmail,
  recoverPassword,
} from '../../services/user-service';

import {
  FORGOT_PASSWORD,
  LOGIN_USER,
  LOGIN_USER_GOOGLE,
  LOGOUT_USER,
  REGISTER_USER,
  RESET_PASSWORD,
} from '../actions';

import {
  forgotPasswordError,
  forgotPasswordSuccess,
  loginUserError,
  loginUserSuccess,
  registerUserError,
  registerUserSuccess,
  resetPasswordError,
  resetPasswordSuccess,
} from './actions';

import { adminRoot, radius, validateCodePath } from '../../constants/defaultValues';
import {
  setCurrentRadius,
  setCurrentToken,
  setCurrentUser,
  setSelectedAccount,
} from '../../helpers/Utils';
import { roles } from '../../helpers/Roles';
import {rules } from '../../helpers/Rules';

const loginWithEmailPasswordAsync = async (email, password) => {
  const res = await login({ email, password });
  return res;
};

function* loginWithEmailPassword({ payload }) {
  const { email, password } = payload.user;
  const { navigate } = payload;
  try {
    const loginUser = yield call(loginWithEmailPasswordAsync, email, password);
    if (!loginUser.data.error) {
      setCurrentToken(loginUser.data.token);
      setCurrentUser(loginUser.data);
      setSelectedAccount({ type: 'default', id: loginUser.data.data.id, name:  loginUser.data.data.name.split(' ').slice(0, 2).join(' '), roles, rules  });
      setCurrentRadius(radius);
      yield put(loginUserSuccess(loginUser.data));
      navigate(adminRoot);
      // navigate.go(0);
    } else {
      yield put(loginUserError(loginUser.data.message));
    }
  } catch (error) {
    console.log(error);
    yield put(loginUserError(error.response.data.message));
  }
}

const loginWithGoogleAsync = async (token, invite_id) => {
  const res = await loginGoogle({ token, invite_id });
  return res;
};

function* loginWithGoogle({ payload }) {
  const { token, invite_id } = payload.user;
  const { navigate } = payload;
  try {
    const loginUser = yield call(loginWithGoogleAsync, token, invite_id);
    if (!loginUser.data.error) {
      setCurrentToken(loginUser.data.token);
      setCurrentUser(loginUser.data);
      setSelectedAccount({ type: 'default', id: loginUser.data.data.id, name:  loginUser.data.data.name.split(' ').slice(0, 2).join(' '), roles, rules });
      setCurrentRadius(radius);
      yield put(loginUserSuccess(loginUser.data));
      navigate(adminRoot);
      // navigate.go(0);
    } else {
      yield put(loginUserError(loginUser.data.message));
    }
  } catch (error) {
    yield put(loginUserError(error.response.data.message));
  }
}

export function* watchLoginUser() {
  yield takeEvery(LOGIN_USER, loginWithEmailPassword);
}

export function* watchLoginUserGoogle() {
  yield takeEvery(LOGIN_USER_GOOGLE, loginWithGoogle);
}

const registerWithEmailPasswordAsync = async (name, email, invite_id) => {
  const res = await register({ name, email, invite_id });
  return res;
};

function* registerWithEmailPassword({ payload }) {
  const { email, name, invite_id } = payload.user;
  const { navigate } = payload;
  try {
    const registerUser = yield call(
      registerWithEmailPasswordAsync,
      name,
      email,
      invite_id
    );
    if (!registerUser.data.error) {
      yield put(registerUserSuccess(registerUser.data));
      navigate(validateCodePath);
    } else {
      yield put(registerUserError(registerUser.data.message));
    }
  } catch (error) {
    yield put(registerUserError(error.response.data.message));
  }
}

export function* watchRegisterUser() {
  yield takeEvery(REGISTER_USER, registerWithEmailPassword);
}

const logoutAsync = async (navigate) => {
  await auth
    .signOut()
    .then((user) => user)
    .catch((error) => error);
  navigate(adminRoot);
};

function* logout({ payload }) {
  const { navigate } = payload;
  setCurrentToken();
  yield call(logoutAsync, navigate);
}

export function* watchLogoutUser() {
  yield takeEvery(LOGOUT_USER, logout);
}

const forgotPasswordAsync = async (email) => {
  const recover = await recoverEmail({ email });
  return recover;
};

function* forgotPassword({ payload }) {
  const { email } = payload.forgotUserMail;
  try {
    const recoverData = yield call(forgotPasswordAsync, email);
    if (!recoverData.data.error) {
      yield put(forgotPasswordSuccess(recoverData.data));
    } else {
      yield put(forgotPasswordError(recoverData.data.message));
    }
  } catch (error) {
    if (error.response) {
      yield put(forgotPasswordError(error.response.data.message));
    } else {
      yield put(forgotPasswordError(error));
    }
  }
}

export function* watchForgotPassword() {
  yield takeEvery(FORGOT_PASSWORD, forgotPassword);
}

const resetPasswordAsync = async (code, password) => {
  const recover = await recoverPassword({ code, password });
  return recover;
};

function* resetPassword({ payload }) {
  const { password, code } = payload.resetUserPassword;
  try {
    const resetPasswordStatus = yield call(resetPasswordAsync, code, password);
    if (!resetPasswordStatus.data.error) {
      yield put(resetPasswordSuccess(resetPasswordStatus.data));
    } else {
      yield put(resetPasswordError(resetPasswordStatus.data.message));
    }
  } catch (error) {
    if (error.response) {
      yield put(resetPasswordError(error.response.data.message));
    } else {
      yield put(resetPasswordError(error));
    }
  }
}

export function* watchResetPassword() {
  yield takeEvery(RESET_PASSWORD, resetPassword);
}

export default function* rootSaga() {
  yield all([
    fork(watchLoginUser),
    fork(watchLoginUserGoogle),
    fork(watchLogoutUser),
    fork(watchRegisterUser),
    fork(watchForgotPassword),
    fork(watchResetPassword),
  ]);
}
