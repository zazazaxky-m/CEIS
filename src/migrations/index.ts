import * as migration_20261124_153540_initial from './20261124_153540_initial';
import * as migration_20261202_050222_cms_content from './20261202_050222_cms_content';

export const migrations = [
  {
    up: migration_20261124_153540_initial.up,
    down: migration_20261124_153540_initial.down,
    name: '20261124_153540_initial',
  },
  {
    up: migration_20261202_050222_cms_content.up,
    down: migration_20261202_050222_cms_content.down,
    name: '20261202_050222_cms_content'
  },
];
