/* eslint import/no-cycle: [2, { maxDepth: 1 }] */
import {
  defaultColor,
  defaultDirection,
  defaultLocale,
  localeOptions,
  themeColorStorageKey,
  themeRadiusStorageKey,
} from '../constants/defaultValues';

export const mapOrder = (array, order, key) => {
  array.sort(function (a, b) {
    const A = a[key];
    const B = b[key];
    if (order.indexOf(`${A}`) > order.indexOf(`${B}`)) {
      return 1;
    }
    return -1;
  });
  return array;
};

export const getDateWithFormat = () => {
  const today = new Date();
  let dd = today.getDate();
  let mm = today.getMonth() + 1; // January is 0!

  const yyyy = today.getFullYear();
  if (dd < 10) {
    dd = `0${dd}`;
  }
  if (mm < 10) {
    mm = `0${mm}`;
  }
  return `${dd}.${mm}.${yyyy}`;
};

export const getCurrentTime = () => {
  const now = new Date();
  return `${now.getHours()}:${now.getMinutes()}`;
};

export const getDirection = () => {
  let direction = defaultDirection;

  try {
    if (localStorage.getItem('direction')) {
      const localValue = localStorage.getItem('direction');
      if (localValue === 'rtl' || localValue === 'ltr') {
        direction = localValue;
      }
    }
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : getDirection -> error', error);
    direction = defaultDirection;
  }
  return {
    direction,
    isRtl: direction === 'rtl',
  };
};
export const setDirection = (localValue) => {
  let direction = 'ltr';
  if (localValue === 'rtl' || localValue === 'ltr') {
    direction = localValue;
  }
  try {
    localStorage.setItem('direction', direction);
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : setDirection -> error', error);
  }
};

export const getCurrentColor = () => {
  let currentColor = defaultColor;
  try {
    if (localStorage.getItem(themeColorStorageKey)) {
      currentColor = localStorage.getItem(themeColorStorageKey);
    }
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : getCurrentColor -> error', error);
    currentColor = defaultColor;
  }
  return currentColor;
};

export const setCurrentColor = (color) => {
  try {
    localStorage.setItem(themeColorStorageKey, color);
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : setCurrentColor -> error', error);
  }
};

export const getCurrentRadius = () => {
  let currentRadius = 'rounded';
  try {
    if (localStorage.getItem(themeRadiusStorageKey)) {
      currentRadius = localStorage.getItem(themeRadiusStorageKey);
    }
  } catch (error) {
    console.log(
      '>>>>: src/helpers/Utils.js : getCurrentRadius -> error',
      error
    );
    currentRadius = 'rounded';
  }
  return currentRadius;
};
export const setCurrentRadius = (radius) => {
  try {
    localStorage.setItem(themeRadiusStorageKey, radius);
  } catch (error) {
    console.log(
      '>>>>: src/helpers/Utils.js : setCurrentRadius -> error',
      error
    );
  }
};

export const getCurrentLanguage = () => {
  let language = defaultLocale;
  if (typeof window === 'undefined') return language;
  try {
    language =
      localStorage.getItem('currentLanguage') &&
      localeOptions.filter(
        (x) => x.id === localStorage.getItem('currentLanguage')
      ).length > 0
        ? localStorage.getItem('currentLanguage')
        : defaultLocale;
  } catch (error) {
    console.log(
      '>>>>: src/helpers/Utils.js : getCurrentLanguage -> error',
      error
    );
    language = defaultLocale;
  }
  return language;
};
export const setCurrentLanguage = (locale) => {
  try {
    localStorage.setItem('currentLanguage', locale);
  } catch (error) {
    console.log(
      '>>>>: src/helpers/Utils.js : setCurrentLanguage -> error',
      error
    );
  }
};

export const getCurrentToken = () => {
  let user = null;
  try {
    user = localStorage.getItem('api-token') || null;
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js  : getAuth -> error', error);
    user = null;
  }
  return user;
};

export const setCurrentToken = (token) => {
  try {
    if (token) {
      localStorage.setItem('api-token', JSON.stringify(token));
    } else {
      localStorage.removeItem('api-token');
    }
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : token -> error', error);
  }
};

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('data_user'));
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : get user -> error', error);
    return null;
  }
};

export const setCurrentUser = (user) => {
  try {
    if (user) {
      localStorage.setItem('data_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('data_user');
    }
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : user -> error', error);
  }
};

export const setSelectedAccount = (value) => {
  try {
    localStorage.setItem('selected_account', JSON.stringify(value));
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : user -> error', error);
  }
};

export const getSelectedAccount = () => {
  try {
    return JSON.parse(localStorage.getItem('selected_account'));
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : get selected account -> error', error);
    return null;
  }
};

export const getCurrentCustomer = () => {
  try {
    return JSON.parse(localStorage.getItem('data_customer'));
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : get customer -> error', error);
    return null;
  }
};

export const setCurrentCustomer = (customer) => {
  try {
    if (customer) {
      localStorage.setItem('data_customer', JSON.stringify(customer));
    } else {
      localStorage.removeItem('data_customer');
    }
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : customer -> error', error);
  }
};

export const clearLocalStorage = () => {
  try {
    localStorage.clear();
  } catch (error) {
    console.log(
      '>>>>: src/helpers/Utils.js : local storage clear -> error',
      error
    );
  }
};

export const calculateTotalPage = (total, size) => {
  try {
    const value = Math.ceil(total / size);
    if (value < 0) return 1;
    return value;
  } catch (error) {
    console.log(
      '>>>>: src/helpers/Utils.js : calculate total page -> error',
      error
    );
    return 0;
  }
};

export const formatCnpjCpf = (value) => {
  try {
    const cnpjCpf = value.replace(/\D/g, '');

    if (cnpjCpf.length === 11) {
      return cnpjCpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, '$1.$2.$3-$4');
    }

    return cnpjCpf.replace(
      /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/g,
      '$1.$2.$3/$4-$5'
    );
  } catch (error) {
    console.log('>>>>: src/helpers/Utils.js : format document -> error', error);
    return value;
  }
};

export const validateLink = (link) => {
  const regex = /^(https?|ftp):\/\/[^\s/$?#].[^\s]*\.[^\s]{2,}$/i;

  if (
    regex.test(link) &&
    (link.startsWith('http://') || link.startsWith('https://'))
  ) {
    return true;
  }
  return false;
};

export const formatCPF = (value) => {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/^(\d{3})(\d{3})(\d{3})(\d{2}).*/, '$1.$2.$3-$4');
};

export const formatRG = (value) => {
  return value
    .replace(/\D/g, '')
    .slice(0, 9)
    .replace(/^(\d{2})(\d{3})(\d{3})(\d{1}).*/, '$1.$2.$3-$4');
};

export const formatPhoneNumber = (value) => {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
};

export const isDarkTheme = () => {
  if (typeof document === 'undefined') return true;
  const root = document.documentElement;
  if (root.classList.contains('dark')) return true;
  if (root.classList.contains('light')) return false;
  const themeColor = localStorage.getItem(themeColorStorageKey) || '';
  if (themeColor) {
    return themeColor.toLowerCase().includes('dark');
  }
  return false;
}

export const editorPalette = () => {
  const dark = isDarkTheme();
  return {
    bg: dark ? '#09090b' : '#ffffff',
    panel: dark ? '#18181b' : '#fafafa',
    well: dark ? '#09090b' : '#ffffff',
    surface: dark ? '#27272a' : '#f4f4f5',
    text: dark ? '#fafafa' : '#18181b',
    muted: dark ? '#a1a1aa' : '#71717a',
    border: dark ? '#3f3f46' : '#e4e4e7',
  };
}

export const  isAcceptedFileType = (type) => {
  const acceptedTypes = ["image/png", "image/jpeg", "image/jpg"];
  return acceptedTypes.includes(type);
}

export const convertNameToJpg = (filename) => {
  return filename.replace(/\.\w+$/, '.jpg');
}
