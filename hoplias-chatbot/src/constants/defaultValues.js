/* eslint-disable import/no-cycle  */
import { UserRole } from '../helpers/authHelper';

/*
Menu Types:
'menu-default', 'menu-sub-hidden', 'menu-hidden'
*/
export const defaultMenuType = 'menu-default';

//export const host_api = 'https://a1l6azjbe1.execute-api.us-east-1.amazonaws.com/prd';
export const host_api = 'http://localhost:8001';

export const subHiddenBreakpoint = 1440;
export const menuHiddenBreakpoint = 768;
export const defaultLocale = 'en';
export const localeOptions = [
  { id: 'pt', name: 'Português', direction: 'ltr' },
  { id: 'en', name: 'English', direction: 'ltr' },
  { id: 'es', name: 'Español', direction: 'ltr' },
  { id: 'fr', name: 'Français', direction: 'ltr' },
  { id: 'zh', name: '普通话 (Pǔtōnghuà)', direction: 'ltr' },
  { id: 'hi', name: 'भाषा (bhāṣā)', direction: 'ltr' },
  { id: 'ar', name: 'العربية', direction: 'rtl' },
  { id: 'bn', name: 'বাংলা', direction: 'ltr' },
  { id: 'de', name: 'Deutsch', direction: 'ltr' },
  { id: 'it', name: 'Italiano', direction: 'ltr' },
  { id: 'ja', name: '日本語', direction: 'ltr' },
  { id: 'ko', name: '한국어', direction: 'ltr' },
  { id: 'ru', name: 'Русский', direction: 'ltr' },
  { id: 'tr', name: 'Türkçe', direction: 'ltr' },
  { id: 'nl', name: 'Nederlands', direction: 'ltr' },
  { id: 'pl', name: 'Polski', direction: 'ltr' },
  { id: 'sv', name: 'Svenska', direction: 'ltr' },
  { id: 'id', name: 'Bahasa Indonesia', direction: 'ltr' },
  { id: 'vi', name: 'Tiếng Việt', direction: 'ltr' },
  { id: 'th', name: 'ไทย', direction: 'ltr' },
  { id: 'uk', name: 'Українська', direction: 'ltr' },
  { id: 'ro', name: 'Română', direction: 'ltr' },
  { id: 'cs', name: 'Čeština', direction: 'ltr' },
  { id: 'el', name: 'Ελληνικά', direction: 'ltr' },
  { id: 'he', name: 'עברית', direction: 'rtl' },
  { id: 'fa', name: 'فارسی', direction: 'rtl' },
  { id: 'ms', name: 'Bahasa Melayu', direction: 'ltr' },
  { id: 'da', name: 'Dansk', direction: 'ltr' },
];

export const firebaseConfig = {
  apiKey: 'AIzaSyCWm4Y6xXIR4eSKCmc8w4ZOXl2TbVR1Bi8',
  authDomain: 'app-epublicity.firebaseapp.com',
  projectId: 'app-epublicity',
  storageBucket: 'app-epublicity.appspot.com',
  messagingSenderId: '44226407786',
  appId: '1:44226407786:web:a8db404366cd0776ca0913',
  measurementId: 'G-1MWEXJZXQW',
};

export const adminRoot = '/app';
export const validateCodePath = '/user/forgot-password?code='
export const buyUrl = '/app/settings/start';
export const searchPath = `${adminRoot}`;
export const servicePath = 'https://api.coloredstrategies.com';

export const currentUser = {
  id: 1,
  title: 'Sarah Kortney',
  img: '/assets/img/profiles/l-1.jpg',
  date: 'Last seen today 15:24',
  role: UserRole.Admin,
};

export const themeColorStorageKey = '__theme_selected_color';
export const isMultiColorActive = true;
export const defaultColor = 'dark.orangecarrot' //'light.orangecarrot';
export const isDarkSwitchActive = true;
export const defaultDirection = 'ltr';
export const themeRadiusStorageKey = '__theme_radius';
export const radius = 'rounded';
export const isAuthGuardActive = true;
export const colors = [
  'bluenavy',
  'blueyale',
  'blueolympic',
  'greenmoss',
  'greenlime',
  'purplemonster',
  'orangecarrot',
  'redruby',
  'yellowgranola',
  'greysteel',
];
export const colorkariotypesToday = {
  PENDING: 'white',
  CANCELED: '#f5dcdc',
  COMPLETED: '#dbffdd',
};
export const colorkariotypes = {
  PENDING: '#f9f4e1',
  CANCELED: '#f5dcdc',
  COMPLETED: '#dbffdd',
};

export const workArea = {
	"objects": [
		{
			"type": "image",
			"version": "3.6.3",
			"originX": "left",
			"originY": "top",
			"left": -0.64,
			"top": -75.8,
			"width": 1024,
			"height": 768,
			"fill": "rgb(0,0,0)",
			"stroke": null,
			"strokeWidth": 0,
			"strokeDashArray": null,
			"strokeLineCap": "butt",
			"strokeDashOffset": 0,
			"strokeLineJoin": "miter",
			"strokeMiterLimit": 4,
			"scaleX": 1,
			"scaleY": 1,
			"angle": 0,
			"flipX": false,
			"flipY": false,
			"opacity": 1,
			"shadow": null,
			"visible": true,
			"clipTo": null,
			"backgroundColor": "#fff",
			"fillRule": "nonzero",
			"paintFirst": "fill",
			"globalCompositeOperation": "source-over",
			"transformMatrix": null,
			"skewX": 0,
			"skewY": 0,
			"crossOrigin": "",
			"cropX": 0,
			"cropY": 0,
			"id": "workarea",
			"name": "",
			"file": {
				"uid": "rc-upload-1590638955302-2"
			},
			"src": "",
			"link": {},
			"tooltip": {
				"enabled": false
			},
			"layout": "responsive",
			"workareaWidth": 600,
			"workareaHeight": 400,
			"filters": []
		}
	],
	"animations": [],
	"styles": [],
	"dataSources": []
}
