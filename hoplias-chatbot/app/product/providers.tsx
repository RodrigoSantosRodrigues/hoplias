'use client';

import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { IntlProvider } from 'react-intl';
import { useSelector } from 'react-redux';
import AppLocale from '../../src/lang';
import { configureStore } from '../../src/redux/store';
import { initEditorI18n } from '../../src/next/editor-i18n';
import '../../src/next/editor-styles';

initEditorI18n('pt');

function IntlBridge({ children }: { children: React.ReactNode }) {
  const locale = useSelector((state: { settings?: { locale?: string } }) => state.settings?.locale || 'pt');
  const current = AppLocale[locale] || AppLocale.pt;
  initEditorI18n(locale);
  return (
    <IntlProvider locale={current.locale} messages={current.messages}>
      {children}
    </IntlProvider>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [{ store, persistor }] = useState(() => configureStore());
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <IntlBridge>{children}</IntlBridge>
      </PersistGate>
    </Provider>
  );
}
