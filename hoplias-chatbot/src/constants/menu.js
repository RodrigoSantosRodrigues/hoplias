import { RolesKeys } from '../helpers/Roles';
import { RulesKeys } from '../helpers/Rules';
import { getSelectedAccount } from '../helpers/Utils';
import { adminRoot } from './defaultValues';

const selectedAccount = getSelectedAccount();
const data = [];

data.push({
  id: 'init',
  icon: 'iconsminds-home',
  label: 'menu.init',
  to: `${adminRoot}`,
});

const analysis = {
  id: 'analysis',
  icon: 'iconsminds-dna',
  label: 'menu.analysis',
  to: `${adminRoot}/analysis`,
  subs: [],
};

if (
  selectedAccount.type === 'default' || 
  selectedAccount.roles.includes(RolesKeys.KARIOTYPE) ||
  selectedAccount.roles.includes(RolesKeys.IDEOGRAM)
) {
  analysis.subs = [
      // {
      //   icon: 'iconsminds-check',
      //   label: 'menu.inicio',
      //   to: `${adminRoot}/analysis/todo`,
      // },
      {
        icon: 'iconsminds-dna-2',
        label: 'menu.mount-kariotype',
        to: `${adminRoot}/analysis/editor`,
      },
      {
        icon: 'iconsminds-crop-2',
        label: 'menu.list-kariotype',
        to: `${adminRoot}/analysis/list-kariotype`,
      },
      {
        icon: 'iconsminds-bar-chart-4',
        label: 'menu.editor-ideogram',
        to: `${adminRoot}/analysis/data-editor`,
      },
      {
        icon: 'iconsminds-coding',
        label: 'menu.list-ideogram',
        to: `${adminRoot}/analysis/list-ideogram`,
      },
    ]
}

data.push(analysis);

// if (selectedAccount.type === 'default' || selectedAccount.roles.includes(RolesKeys.FOLDER)) {
//   data.push({
//     id: 'folder',
//     icon: 'iconsminds-folder-cloud',
//     label: 'menu.folder',
//     to: `${adminRoot}/folder`,
//     subs: [
//       {
//         icon: 'iconsminds-folders',
//         label: 'menu.list-data',
//         to: `${adminRoot}/folder/list`,
//       },
//     ],
//   });
// }

// if (selectedAccount.type === 'default' || selectedAccount.roles.includes(RolesKeys.SPECIE)) {
//   const subs = [];

//   if (selectedAccount.type === 'default' ||  selectedAccount.rules.includes(RulesKeys.VIEW_SPECIE)) {
//     subs.push({
//       icon: 'iconsminds-folders',
//       label: 'menu.list-data',
//       to: `${adminRoot}/specie/pages/user/data-list`,
//     });
//   }

//   data.push({
//     id: 'applications',
//     icon: 'iconsminds-seed',
//     label: 'menu.species',
//     to: `${adminRoot}/specie`,
//     subs,
//   });
// }

// if (selectedAccount.type === 'default' || selectedAccount.roles.includes(RolesKeys.SETTINGS)) {
//   const subs = [
//     {
//       icon: 'iconsminds-equalizer',
//       label: 'menu.start',
//       to: `${adminRoot}/settings/start`,
//     },
//     {
//       icon: 'iconsminds-location-2',
//       label: 'menu.address',
//       to: `${adminRoot}/settings/pages/address/data-list`,
//     },
//   ];

//   if (
//     selectedAccount.type === 'default' && 
//     selectedAccount.roles.includes(RolesKeys.SETTINGS)
//   ) {
//     subs.push(
//       {
//         icon: 'iconsminds-sharethis',
//         label: 'menu.teams',
//         to: `${adminRoot}/settings/pages/team/data-list`,
//       },
//     );
//   }

//   if (
//     selectedAccount.type === 'team' && 
//     selectedAccount.roles.includes(RolesKeys.SETTINGS)
//   ) {
//     subs.push(
//       {
//         icon: 'iconsminds-woman-man',
//         label: 'menu.collaborators',
//         to: `${adminRoot}/settings/pages/user/data-list`,
//       },
//     );
//   }

//   data.push({
//     id: 'settings',
//     icon: 'simple-icon-settings',
//     label: 'settings.name',
//     to: `${adminRoot}/settings`,
//     subs: subs,
//   });
// }

data.push(
  {
    id: 'knowledge',
    icon: 'simple-icon-graduation',
    label: 'menu.knowledge-base',
    to: `${adminRoot}/knowledge`,
    subs: [
      // {
      //   icon: 'iconsminds-library',
      //   label: 'menu.docs',
      //   to: `${adminRoot}/knowledge/start`,
      // },
      {
        icon: 'iconsminds-speach-bubble-asking',
        label: 'menu.faq',
        to: `${adminRoot}/knowledge/pages/faq`,
      },
    ],
  },
);

export default data;
