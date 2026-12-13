import ptBR from './entries/pt-BR';
import enUS from './entries/en-US';
import esES from './entries/es-ES';
import frFR from './entries/fr-FR';
import zhCN from './entries/zh-CN';
import hiHI from './entries/hi-HI';
import arAR from './entries/ar-AR';
import bnBN from './entries/bn-BN';
import enMessages from './locales/en_US';
import { extraLocaleTags, shellMessages } from './shell-messages';
import { homeMessages } from './home-messages';
import { chatPageMessages } from './chat-page-messages';

const extraLocales = Object.fromEntries(
  Object.entries(shellMessages).map(([id, messages]) => [
    id,
    {
      messages: {
        ...enMessages,
        ...messages,
        ...(homeMessages[id] || {}),
        ...(chatPageMessages[id] || {}),
      },
      locale: extraLocaleTags[id],
    },
  ]),
);

const AppLocale = {
  pt: ptBR,
  en: enUS,
  es: esES,
  fr: frFR,
  zh: zhCN,
  hi: hiHI,
  ar: arAR,
  bn: bnBN,
  ...extraLocales,
};

export default AppLocale;
