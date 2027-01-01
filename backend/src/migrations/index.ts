import * as migration_20270101_081634_initial from './20270101_081634_initial';
import * as migration_20270101_091335_instagram_switch from './20270101_091335_instagram_switch';
import * as migration_20270101_092315_guides_and_skills from './20270101_092315_guides_and_skills';
import * as migration_20270101_093221_google_ids from './20270101_093221_google_ids';
import * as migration_20270101_122047_week1 from './20270101_122047_week1';

export const migrations = [
  {
    up: migration_20270101_081634_initial.up,
    down: migration_20270101_081634_initial.down,
    name: '20270101_081634_initial',
  },
  {
    up: migration_20270101_091335_instagram_switch.up,
    down: migration_20270101_091335_instagram_switch.down,
    name: '20270101_091335_instagram_switch',
  },
  {
    up: migration_20270101_092315_guides_and_skills.up,
    down: migration_20270101_092315_guides_and_skills.down,
    name: '20270101_092315_guides_and_skills',
  },
  {
    up: migration_20270101_093221_google_ids.up,
    down: migration_20270101_093221_google_ids.down,
    name: '20270101_093221_google_ids',
  },
  {
    up: migration_20270101_122047_week1.up,
    down: migration_20270101_122047_week1.down,
    name: '20270101_122047_week1'
  },
];
