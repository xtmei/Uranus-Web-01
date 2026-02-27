import type { Unit } from '../types';

export const units: Unit[] = [
  // =========================
  // AXIS (German 6th Army core + Romanian 3rd/4th armies)
  // =========================
  { id: 'axis_6a', battle_id: 'stalingrad_1942', name: 'German 6th Army', side: 'Axis', unit_type: 'Army', parent: null, emblem_seed: 'AXIS-6A', notes: 'Paulus' },
  { id: 'axis_iv_corps', battle_id: 'stalingrad_1942', name: 'IV Army Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_6a', emblem_seed: 'AXIS-IV', notes: '' },
  { id: 'axis_29_mot', battle_id: 'stalingrad_1942', name: '29th Motorized Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_iv_corps', emblem_seed: 'AXIS-29MOT', notes: '' },
  { id: 'axis_297_inf', battle_id: 'stalingrad_1942', name: '297th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_iv_corps', emblem_seed: 'AXIS-297ID', notes: '' },
  { id: 'axis_371_inf', battle_id: 'stalingrad_1942', name: '371st Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_iv_corps', emblem_seed: 'AXIS-371ID', notes: '' },

  { id: 'axis_viii_corps', battle_id: 'stalingrad_1942', name: 'VIII Army Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_6a', emblem_seed: 'AXIS-VIII', notes: '' },
  { id: 'axis_76_inf', battle_id: 'stalingrad_1942', name: '76th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_viii_corps', emblem_seed: 'AXIS-76ID', notes: '' },
  { id: 'axis_113_inf', battle_id: 'stalingrad_1942', name: '113th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_viii_corps', emblem_seed: 'AXIS-113ID', notes: '' },

  { id: 'axis_xi_corps', battle_id: 'stalingrad_1942', name: 'XI Army Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_6a', emblem_seed: 'AXIS-XI', notes: '' },
  { id: 'axis_44_inf', battle_id: 'stalingrad_1942', name: '44th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_xi_corps', emblem_seed: 'AXIS-44ID', notes: '' },
  { id: 'axis_376_inf', battle_id: 'stalingrad_1942', name: '376th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_xi_corps', emblem_seed: 'AXIS-376ID', notes: '' },
  { id: 'axis_384_inf', battle_id: 'stalingrad_1942', name: '384th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_xi_corps', emblem_seed: 'AXIS-384ID', notes: '' },

  { id: 'axis_xiv_pz_corps', battle_id: 'stalingrad_1942', name: 'XIV Panzer Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_6a', emblem_seed: 'AXIS-XIVPZ', notes: '' },
  { id: 'axis_3_mot', battle_id: 'stalingrad_1942', name: '3rd Motorized Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_xiv_pz_corps', emblem_seed: 'AXIS-3MOT', notes: '' },
  { id: 'axis_60_mot', battle_id: 'stalingrad_1942', name: '60th Motorized Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_xiv_pz_corps', emblem_seed: 'AXIS-60MOT', notes: '' },
  { id: 'axis_16_pz', battle_id: 'stalingrad_1942', name: '16th Panzer Division', side: 'Axis', unit_type: 'Division', parent: 'axis_xiv_pz_corps', emblem_seed: 'AXIS-16PZ', notes: '' },

  { id: 'axis_li_corps', battle_id: 'stalingrad_1942', name: 'LI Army Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_6a', emblem_seed: 'AXIS-LI', notes: '' },
  { id: 'axis_71_inf', battle_id: 'stalingrad_1942', name: '71st Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-71ID', notes: '' },
  { id: 'axis_79_inf', battle_id: 'stalingrad_1942', name: '79th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-79ID', notes: '' },
  { id: 'axis_94_inf', battle_id: 'stalingrad_1942', name: '94th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-94ID', notes: '' },
  { id: 'axis_100_jager', battle_id: 'stalingrad_1942', name: '100th Jäger Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-100JG', notes: '' },
  { id: 'axis_295_inf', battle_id: 'stalingrad_1942', name: '295th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-295ID', notes: '' },
  { id: 'axis_305_inf', battle_id: 'stalingrad_1942', name: '305th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-305ID', notes: '' },
  { id: 'axis_389_inf', battle_id: 'stalingrad_1942', name: '389th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-389ID', notes: '' },
  { id: 'axis_14_pz', battle_id: 'stalingrad_1942', name: '14th Panzer Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-14PZ', notes: '' },
  { id: 'axis_24_pz', battle_id: 'stalingrad_1942', name: '24th Panzer Division', side: 'Axis', unit_type: 'Division', parent: 'axis_li_corps', emblem_seed: 'AXIS-24PZ', notes: '' },

  { id: 'axis_lw', battle_id: 'stalingrad_1942', name: 'Luftwaffe (Stalingrad sector)', side: 'Axis', unit_type: 'Air', parent: 'axis_6a', emblem_seed: 'AXIS-LW', notes: '' },
  { id: 'axis_9_flak', battle_id: 'stalingrad_1942', name: '9th Flak Division', side: 'Axis', unit_type: 'Flak', parent: 'axis_lw', emblem_seed: 'AXIS-9FLAK', notes: '' },

  { id: 'axis_rom_3a', battle_id: 'stalingrad_1942', name: 'Romanian Third Army', side: 'Axis', unit_type: 'Army', parent: null, emblem_seed: 'AXIS-RO-3A', notes: '' },
  { id: 'axis_rom_1_corps', battle_id: 'stalingrad_1942', name: 'Romanian 1st Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_rom_3a', emblem_seed: 'AXIS-RO-1C', notes: '' },
  { id: 'axis_rom_7_inf', battle_id: 'stalingrad_1942', name: 'Romanian 7th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_1_corps', emblem_seed: 'AXIS-RO-7ID', notes: '' },
  { id: 'axis_rom_11_inf', battle_id: 'stalingrad_1942', name: 'Romanian 11th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_1_corps', emblem_seed: 'AXIS-RO-11ID', notes: '' },

  { id: 'axis_rom_2_corps', battle_id: 'stalingrad_1942', name: 'Romanian 2nd Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_rom_3a', emblem_seed: 'AXIS-RO-2C', notes: '' },
  { id: 'axis_rom_9_inf', battle_id: 'stalingrad_1942', name: 'Romanian 9th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_2_corps', emblem_seed: 'AXIS-RO-9ID', notes: '' },
  { id: 'axis_rom_14_inf', battle_id: 'stalingrad_1942', name: 'Romanian 14th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_2_corps', emblem_seed: 'AXIS-RO-14ID', notes: '' },
  { id: 'axis_rom_7_cav', battle_id: 'stalingrad_1942', name: 'Romanian 7th Cavalry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_2_corps', emblem_seed: 'AXIS-RO-7CAV', notes: '' },

  { id: 'axis_rom_4_corps', battle_id: 'stalingrad_1942', name: 'Romanian 4th Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_rom_3a', emblem_seed: 'AXIS-RO-4C', notes: '' },
  { id: 'axis_rom_1_cav', battle_id: 'stalingrad_1942', name: 'Romanian 1st Cavalry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_4_corps', emblem_seed: 'AXIS-RO-1CAV', notes: '' },
  { id: 'axis_rom_13_inf', battle_id: 'stalingrad_1942', name: 'Romanian 13th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_4_corps', emblem_seed: 'AXIS-RO-13ID', notes: '' },
  { id: 'axis_rom_15_inf', battle_id: 'stalingrad_1942', name: 'Romanian 15th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_4_corps', emblem_seed: 'AXIS-RO-15ID', notes: '' },

  { id: 'axis_rom_5_corps', battle_id: 'stalingrad_1942', name: 'Romanian 5th Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_rom_3a', emblem_seed: 'AXIS-RO-5C', notes: '' },
  { id: 'axis_rom_5_inf', battle_id: 'stalingrad_1942', name: 'Romanian 5th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_5_corps', emblem_seed: 'AXIS-RO-5ID', notes: '' },
  { id: 'axis_rom_6_inf', battle_id: 'stalingrad_1942', name: 'Romanian 6th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_5_corps', emblem_seed: 'AXIS-RO-6ID', notes: '' },

  { id: 'axis_rom_4a', battle_id: 'stalingrad_1942', name: 'Romanian Fourth Army', side: 'Axis', unit_type: 'Army', parent: null, emblem_seed: 'AXIS-RO-4A', notes: '' },
  { id: 'axis_rom_6_corps', battle_id: 'stalingrad_1942', name: 'Romanian 6th Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_rom_4a', emblem_seed: 'AXIS-RO-6C', notes: '' },
  { id: 'axis_rom_1_inf', battle_id: 'stalingrad_1942', name: 'Romanian 1st Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_6_corps', emblem_seed: 'AXIS-RO-1ID', notes: '' },
  { id: 'axis_rom_2_inf', battle_id: 'stalingrad_1942', name: 'Romanian 2nd Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_6_corps', emblem_seed: 'AXIS-RO-2ID', notes: '' },
  { id: 'axis_rom_18_inf', battle_id: 'stalingrad_1942', name: 'Romanian 18th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_6_corps', emblem_seed: 'AXIS-RO-18ID', notes: '' },
  { id: 'axis_rom_20_inf', battle_id: 'stalingrad_1942', name: 'Romanian 20th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_6_corps', emblem_seed: 'AXIS-RO-20ID', notes: '' },

  { id: 'axis_rom_7_corps', battle_id: 'stalingrad_1942', name: 'Romanian 7th Corps', side: 'Axis', unit_type: 'Corps', parent: 'axis_rom_4a', emblem_seed: 'AXIS-RO-7C', notes: '' },
  { id: 'axis_rom_4_inf', battle_id: 'stalingrad_1942', name: 'Romanian 4th Infantry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_7_corps', emblem_seed: 'AXIS-RO-4ID', notes: '' },
  { id: 'axis_rom_5_cav', battle_id: 'stalingrad_1942', name: 'Romanian 5th Cavalry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_7_corps', emblem_seed: 'AXIS-RO-5CAV', notes: '' },
  { id: 'axis_rom_8_cav', battle_id: 'stalingrad_1942', name: 'Romanian 8th Cavalry Division', side: 'Axis', unit_type: 'Division', parent: 'axis_rom_7_corps', emblem_seed: 'AXIS-RO-8CAV', notes: '' },

  // =========================
  // SOVIET (Stalingrad Front core)
  // =========================
  { id: 'sov_stf', battle_id: 'stalingrad_1942', name: 'Stalingrad Front', side: 'Soviet', unit_type: 'Front', parent: null, emblem_seed: 'SOV-STF', notes: 'Yeryomenko' },
  { id: 'sov_62a', battle_id: 'stalingrad_1942', name: '62nd Army', side: 'Soviet', unit_type: 'Army', parent: 'sov_stf', emblem_seed: 'SOV-62A', notes: 'Chuikov' },
  { id: 'sov_13g', battle_id: 'stalingrad_1942', name: '13th Guards Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-13G', notes: '' },
  { id: 'sov_37g', battle_id: 'stalingrad_1942', name: '37th Guards Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-37G', notes: '' },
  { id: 'sov_39g', battle_id: 'stalingrad_1942', name: '39th Guards Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-39G', notes: '' },
  { id: 'sov_45rd', battle_id: 'stalingrad_1942', name: '45th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-45RD', notes: '' },
  { id: 'sov_95rd', battle_id: 'stalingrad_1942', name: '95th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-95RD', notes: '' },
  { id: 'sov_112rd', battle_id: 'stalingrad_1942', name: '112th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-112RD', notes: '' },
  { id: 'sov_138rd', battle_id: 'stalingrad_1942', name: '138th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-138RD', notes: '' },
  { id: 'sov_193rd', battle_id: 'stalingrad_1942', name: '193rd Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-193RD', notes: '' },
  { id: 'sov_308rd', battle_id: 'stalingrad_1942', name: '308th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_62a', emblem_seed: 'SOV-308RD', notes: '' },
  { id: 'sov_42rb', battle_id: 'stalingrad_1942', name: '42nd Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-42RB', notes: '' },
  { id: 'sov_92rb', battle_id: 'stalingrad_1942', name: '92nd Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-92RB', notes: '' },
  { id: 'sov_115rb', battle_id: 'stalingrad_1942', name: '115th Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-115RB', notes: '' },
  { id: 'sov_124rb', battle_id: 'stalingrad_1942', name: '124th Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-124RB', notes: '' },
  { id: 'sov_149rb', battle_id: 'stalingrad_1942', name: '149th Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-149RB', notes: '' },
  { id: 'sov_160rb', battle_id: 'stalingrad_1942', name: '160th Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-160RB', notes: '' },
  { id: 'sov_84tb', battle_id: 'stalingrad_1942', name: '84th Tank Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_62a', emblem_seed: 'SOV-84TB', notes: '' },

  { id: 'sov_64a', battle_id: 'stalingrad_1942', name: '64th Army', side: 'Soviet', unit_type: 'Army', parent: 'sov_stf', emblem_seed: 'SOV-64A', notes: 'Shumilov' },
  { id: 'sov_7rc', battle_id: 'stalingrad_1942', name: '7th Rifle Corps', side: 'Soviet', unit_type: 'Corps', parent: 'sov_64a', emblem_seed: 'SOV-7RC', notes: '' },
  { id: 'sov_93rb', battle_id: 'stalingrad_1942', name: '93rd Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_7rc', emblem_seed: 'SOV-93RB', notes: '' },
  { id: 'sov_96rb', battle_id: 'stalingrad_1942', name: '96th Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_7rc', emblem_seed: 'SOV-96RB', notes: '' },
  { id: 'sov_97rb', battle_id: 'stalingrad_1942', name: '97th Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_7rc', emblem_seed: 'SOV-97RB', notes: '' },
  { id: 'sov_36g', battle_id: 'stalingrad_1942', name: '36th Guards Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_64a', emblem_seed: 'SOV-36G', notes: '' },
  { id: 'sov_29rd', battle_id: 'stalingrad_1942', name: '29th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_64a', emblem_seed: 'SOV-29RD', notes: '' },
  { id: 'sov_38rd', battle_id: 'stalingrad_1942', name: '38th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_64a', emblem_seed: 'SOV-38RD', notes: '' },
  { id: 'sov_157rd', battle_id: 'stalingrad_1942', name: '157th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_64a', emblem_seed: 'SOV-157RD', notes: '' },
  { id: 'sov_204rd', battle_id: 'stalingrad_1942', name: '204th Rifle Division', side: 'Soviet', unit_type: 'Division', parent: 'sov_64a', emblem_seed: 'SOV-204RD', notes: '' },
  { id: 'sov_66nav', battle_id: 'stalingrad_1942', name: '66th Naval Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_64a', emblem_seed: 'SOV-66NAV', notes: '' },
  { id: 'sov_154nav', battle_id: 'stalingrad_1942', name: '154th Naval Rifle Brigade', side: 'Soviet', unit_type: 'Brigade', parent: 'sov_64a', emblem_seed: 'SOV-154NAV', notes: '' },

  { id: 'sov_57a', battle_id: 'stalingrad_1942', name: '57th Army', side: 'Soviet', unit_type: 'Army', parent: 'sov_stf', emblem_seed: 'SOV-57A', notes: 'Tolbukhin' },
  { id: 'sov_28a', battle_id: 'stalingrad_1942', name: '28th Army', side: 'Soviet', unit_type: 'Army', parent: 'sov_stf', emblem_seed: 'SOV-28A', notes: 'Gerasimenko' },
  { id: 'sov_51a', battle_id: 'stalingrad_1942', name: '51st Army', side: 'Soviet', unit_type: 'Army', parent: 'sov_stf', emblem_seed: 'SOV-51A', notes: 'Trufanov' },
];

export function getUnitById(id: string): Unit | undefined {
  return units.find((u) => u.id === id);
}

export function getUnitsByParent(parentId: string | null): Unit[] {
  return units.filter((u) => u.parent === parentId);
}

export function getUnitsBySide(side: 'Axis' | 'Soviet'): Unit[] {
  return units.filter((u) => u.side === side);
}
