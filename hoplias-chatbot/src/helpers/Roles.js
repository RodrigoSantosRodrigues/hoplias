const Roles = {
  ADMINISTRATOR: 'Administrador',
  KARIOTYPE: 'Cariotipo',
  IDEOGRAM: 'Ideograma',
  FOLDER: 'Pasta',
  SPECIE: 'Espécie',
  SETTINGS: 'Configuração'
};

const RolesKeys = {
  ADMINISTRATOR: 'ADMINISTRATOR',
  KARIOTYPE: 'KARIOTYPE',
  IDEOGRAM: 'IDEOGRAM',
  FOLDER: 'FOLDER',
  SPECIE: 'SPECIE',
  SETTINGS: 'SETTINGS'
};

const RolesPaths = {
  ADMINISTRATOR: 'dashboard',
  KARIOTYPE: 'karyotype',
  IDEOGRAM: 'ideogram',
  FOLDER: 'folders',
  SPECIE: 'species',
  SETTINGS: 'setting'
};

const RolesColor = {
  ADMINISTRATOR: 'primary',
  KARIOTYPE: 'secondary',
  IDEOGRAM: 'success',
  FOLDER: 'warning',
  SPECIE: 'info',
  SETTINGS: 'light'
};

const RolesUser = {};

const roles = [
  "ADMINISTRATOR",
  "KARIOTYPE",
  "IDEOGRAM",
  "FOLDER",
  "SPECIE",
  "SETTINGS"
]

export { Roles, RolesColor, RolesKeys, RolesPaths, RolesUser, roles };
