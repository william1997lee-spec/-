
import { Zone, CheckType } from './types';

// --- INSPECTION CONSTANTS (Existing) ---

// Helper to generate standard checks quickly
const standardChecks = (prefix: string) => [
  { id: `${prefix}_smell`, label: '气味', type: CheckType.BINARY },
  { id: `${prefix}_sound`, label: '声音', type: CheckType.BINARY },
  { id: `${prefix}_temp`, label: '温度', type: CheckType.BINARY },
  { id: `${prefix}_vibration`, label: '振动', type: CheckType.BINARY },
  { id: `${prefix}_current`, label: '电流', type: CheckType.BINARY },
];

const beltChecks = (prefix: string) => [
  ...standardChecks(prefix),
  { id: `${prefix}_runout`, label: '是否跑偏', type: CheckType.BINARY },
  { id: `${prefix}_slip`, label: '是否打滑', type: CheckType.BINARY },
  { id: `${prefix}_water`, label: '水量', type: CheckType.BINARY },
];

const screenChecks = (prefix: string) => [
  ...standardChecks(prefix),
  { id: `${prefix}_even`, label: '筛面物料均匀', type: CheckType.BINARY },
  { id: `${prefix}_block`, label: '下料斗是否堵塞', type: CheckType.BINARY },
  { id: `${prefix}_water`, label: '水量', type: CheckType.BINARY },
];

const pumpChecksWithCooling = (prefix: string) => [
  ...standardChecks(prefix),
  { id: `${prefix}_cooling`, label: '冷却水', type: CheckType.BINARY },
];

const galleryChecks = (prefix: string) => [
  ...standardChecks(prefix),
  { id: `${prefix}_leak`, label: '是否漏料/漏砂', type: CheckType.BINARY },
];

export const INSPECTION_ZONES: Zone[] = [
  {
    id: 'area1',
    name: '1号区域', 
    machines: [
      { 
        id: 'gyratory', 
        name: '旋回破碎机', 
        points: [
          ...standardChecks('gyratory'), 
          {id: 'hyd', label: '液压系统', type: CheckType.BINARY}, 
          {id: 'lube', label: '润滑系统', type: CheckType.BINARY}, 
          {id: 'bolt', label: '机架螺栓', type: CheckType.BINARY},
          {id: 'spill', label: '抛洒滴漏', type: CheckType.BINARY} 
        ] 
      },
      { id: 'buffer_feeder', name: '缓冲仓给料机', points: [...standardChecks('buf'), {id: 'bolt', label: '螺栓', type: CheckType.BINARY}] },
      { id: 'belt_1', name: '1号皮带', points: beltChecks('b1') },
      { id: 'belt_3', name: '3号皮带', points: beltChecks('b3') },
      { id: 'belt_7', name: '7号皮带', points: beltChecks('b7') },
      { id: 'belt_9', name: '9号皮带', points: beltChecks('b9') },
      { id: 'belt_15', name: '15号皮带', points: beltChecks('b15') },
      { id: 'belt_38', name: '38号皮带', points: beltChecks('b38') },
      { 
        id: 'cone', 
        name: '圆锥破碎机', 
        points: [...standardChecks('cone'), {id: 'hyd', label: '液压系统', type: CheckType.BINARY}, {id: 'lube', label: '润滑系统', type: CheckType.BINARY}, {id: 'bolt', label: '机架螺栓', type: CheckType.BINARY}] 
      },
      { id: 'cone_feeder', name: '圆锥给料机', points: [...standardChecks('conef'), {id: 'silo', label: '高位料仓', type: CheckType.BINARY}, {id: 'bolt', label: '螺栓', type: CheckType.BINARY}] },
      { id: 'sand_maker', name: '对辊制砂机', points: [...standardChecks('sand'), {id: 'silo', label: '高位料仓', type: CheckType.BINARY}, {id: 'lube', label: '润滑系统', type: CheckType.BINARY}, {id: 'bolt', label: '机架螺栓', type: CheckType.BINARY}, {id: 'cooling', label: '冷却水', type: CheckType.BINARY}] },
      { id: 'roller_feeder', name: '对辊给料机', points: [...standardChecks('rollf'), {id: 'bolt', label: '螺栓', type: CheckType.BINARY}] },
      { id: 'vsi', name: '立轴破', points: [...standardChecks('vsi'), {id: 'lube', label: '润滑系统', type: CheckType.BINARY}, {id: 'silo', label: '高位料仓', type: CheckType.BINARY}, {id: 'bolt', label: '机架螺栓', type: CheckType.BINARY}] },
      { id: 'impact', name: '反击破', points: [...standardChecks('imp'), {id: 'silo', label: '高位料仓', type: CheckType.BINARY}, {id: 'bolt', label: '机架螺栓', type: CheckType.BINARY}] },
      { id: 'impact_feeder', name: '反击破给料机', points: [...standardChecks('impf'), {id: 'bolt', label: '螺栓', type: CheckType.BINARY}] },
    ]
  },
  {
    id: 'area2',
    name: '2号区域',
    machines: [
      { id: 'transfer_feeder', name: '中转仓给料机', points: standardChecks('trans') },
      { id: 'screen_1', name: '1号筛', points: screenChecks('s1') },
      { id: 'screen_2', name: '2号筛', points: screenChecks('s2') },
      { id: 'screen_3', name: '3号筛', points: screenChecks('s3') },
      { id: 'screen_4', name: '4号筛', points: screenChecks('s4') },
      { id: 'belt_2', name: '2号皮带', points: beltChecks('b2') },
      { id: 'belt_4', name: '4号皮带', points: beltChecks('b4') },
      { id: 'belt_5', name: '5号皮带', points: beltChecks('b5') },
      { id: 'belt_6', name: '6号皮带', points: beltChecks('b6') },
      { id: 'belt_8_a2', name: '8号皮带', points: beltChecks('b8_a2') },
      { id: 'belt_10', name: '10号皮带', points: beltChecks('b10') },
      { id: 'belt_11', name: '11号皮带', points: beltChecks('b11') },
      { id: 'belt_13', name: '13号皮带', points: beltChecks('b13') },
      { id: 'belt_14', name: '14号皮带', points: beltChecks('b14') },
      { id: 'spiral', name: '螺旋洗砂机', points: [...standardChecks('spi'), {id: 'coupling', label: '联轴器紧固', type: CheckType.BINARY}, {id: 'level', label: '水位', type: CheckType.BINARY}, {id: 'oil', label: '润滑油', type: CheckType.BINARY}] },
      { id: 'cyclone', name: '旋流器', points: [{id: 'vib', label: '振动', type: CheckType.BINARY}, {id: 'pressure', label: '压力表指数', type: CheckType.BINARY}, {id: 'underflow', label: '底流', type: CheckType.BINARY}] },
      { id: 'cyclone_pump', name: '旋流器入料泵', points: [...standardChecks('cycp'), {id: 'inlet_level', label: '进料口水位', type: CheckType.BINARY}, {id: 'cooling', label: '冷却水', type: CheckType.BINARY}] },
    ]
  },
  {
    id: 'area3',
    name: '3号区域', 
    machines: [
      { id: 'prod_screen_5', name: '成品筛5号', points: screenChecks('ps5') },
      { id: 'prod_screen_6', name: '成品筛6号', points: screenChecks('ps6') },
      { id: 'belt_12', name: '12号皮带', points: beltChecks('b12') },
      { id: 'belt_16', name: '16号皮带', points: beltChecks('b16') },
      { id: 'belt_17', name: '17号皮带', points: beltChecks('b17') },
      { id: 'belt_18', name: '18号皮带', points: beltChecks('b18') },
      { id: 'belt_22', name: '22号皮带', points: beltChecks('b22') },
      { id: 'belt_23', name: '23号皮带', points: beltChecks('b23') },
      { id: 'wheel_1', name: '轮斗1号', points: [{id: 'smell', label: '气味', type: CheckType.BINARY}, {id: 'sound', label: '声音', type: CheckType.BINARY}, {id: 'temp', label: '温度', type: CheckType.BINARY}, {id: 'curr', label: '电流', type: CheckType.BINARY}] },
      { id: 'wheel_2', name: '轮斗2号', points: [{id: 'smell', label: '气味', type: CheckType.BINARY}, {id: 'sound', label: '声音', type: CheckType.BINARY}, {id: 'temp', label: '温度', type: CheckType.BINARY}, {id: 'curr', label: '电流', type: CheckType.BINARY}] },
      { id: 'dewater_1', name: '脱水筛1号', points: [...standardChecks('dw1'), {id: 'water_content', label: '物料含水量', type: CheckType.BINARY}, {id: 'mud_content', label: '物料含泥量', type: CheckType.BINARY}] },
      { id: 'dewater_2', name: '脱水筛2号', points: [...standardChecks('dw2'), {id: 'water_content', label: '物料含水量', type: CheckType.BINARY}, {id: 'mud_content', label: '物料含泥量', type: CheckType.BINARY}] },
      { id: 'cyclone_g1', name: '旋流器组1号', points: [{id: 'vib', label: '振动', type: CheckType.BINARY}, {id: 'pressure', label: '压力表指数', type: CheckType.BINARY}, {id: 'underflow', label: '底流', type: CheckType.BINARY}] },
      { id: 'cyclone_g2', name: '旋流器组2号', points: [{id: 'vib', label: '振动', type: CheckType.BINARY}, {id: 'pressure', label: '压力表指数', type: CheckType.BINARY}, {id: 'underflow', label: '底流', type: CheckType.BINARY}] },
      { id: 'cyclone_pump_1', name: '旋流器入料泵1号', points: pumpChecksWithCooling('cp1') },
      { id: 'cyclone_pump_2', name: '旋流器入料泵2号', points: pumpChecksWithCooling('cp2') },
      { id: 'sewage_pump_4', name: '污水提升泵4号', points: pumpChecksWithCooling('sp4') },
      { id: 'vert_pump_1', name: '立式提升泵1号', points: standardChecks('vp1') },
      { id: 'vert_pump_2', name: '立式提升泵2号', points: standardChecks('vp2') },
    ]
  },
  {
    id: 'area4',
    name: '4号区域',
    machines: [
      { id: 'belt_19', name: '19号皮带', points: beltChecks('b19') },
      { id: 'belt_20', name: '20号皮带', points: beltChecks('b20') },
      { id: 'belt_21', name: '21号皮带', points: beltChecks('b21') },
      { id: 'belt_24', name: '24号皮带', points: beltChecks('b24') },
      { id: 'belt_25', name: '25号皮带', points: beltChecks('b25') },
      { id: 'belt_26', name: '26号皮带', points: beltChecks('b26') },
      { id: 'belt_27', name: '27号皮带', points: beltChecks('b27') },
      { id: 'belt_28', name: '28号皮带', points: beltChecks('b28') },
      { id: 'belt_29', name: '29号皮带', points: beltChecks('b29') },
      { id: 'wash_screen_12', name: '12洗石筛', points: screenChecks('ws12') },
      { id: 'wash_screen_23', name: '23洗石筛', points: screenChecks('ws23') },
      { id: 'vert_pump_3', name: '立式提升泵3号', points: standardChecks('vp3') },
      { id: 'belt_30', name: '30号皮带', points: beltChecks('b30') },
      { id: 'belt_31', name: '31号皮带', points: beltChecks('b31') },
      { id: 'belt_32', name: '32号皮带', points: beltChecks('b32') },
      { id: 'belt_33', name: '33号皮带', points: beltChecks('b33') },
      { id: 'belt_34', name: '34号皮带', points: beltChecks('b34') },
      { id: 'belt_35', name: '35号皮带', points: beltChecks('b35') },
      { id: 'belt_36', name: '36号皮带', points: beltChecks('b36') },
      { id: 'belt_37', name: '37号皮带', points: beltChecks('b37') },
      { id: 'gallery_1', name: '1号地廊', points: galleryChecks('g1') },
      { id: 'gallery_2', name: '2号地廊', points: galleryChecks('g2') },
      { id: 'gallery_3', name: '3号地廊', points: galleryChecks('g3') },
      { id: 'gallery_4', name: '4号地廊', points: galleryChecks('g4') },
    ]
  },
  {
    id: 'loading',
    name: '装车站',
    machines: [
      { id: 'load_1', name: '装车线1号', points: galleryChecks('l1') },
      { id: 'load_2', name: '装车线2号', points: galleryChecks('l2') },
      { id: 'load_3', name: '装车线3号', points: galleryChecks('l3') },
      { id: 'load_4', name: '装车线4号', points: galleryChecks('l4') },
      { id: 'load_5', name: '装车线5号', points: galleryChecks('l5') },
      { id: 'load_6', name: '装车线6号', points: galleryChecks('l6') },
      { id: 'load_7', name: '装车线7号', points: galleryChecks('l7') },
    ]
  },
  {
    id: 'filter_press',
    name: '压滤车间',
    machines: [
      { id: 'press_1', name: '1号压滤机', points: [{id: 'plate', label: '滤布滤板', type: CheckType.BINARY}, {id: 'sound', label: '声音', type: CheckType.BINARY}, {id: 'temp', label: '温度', type: CheckType.BINARY}, {id: 'curr', label: '电流', type: CheckType.BINARY}, {id: 'hyd', label: '液压系统', type: CheckType.BINARY}, {id: 'pres', label: '进料压力', type: CheckType.BINARY}] },
      { id: 'press_2', name: '2号压滤机', points: [{id: 'plate', label: '滤布滤板', type: CheckType.BINARY}, {id: 'sound', label: '声音', type: CheckType.BINARY}, {id: 'temp', label: '温度', type: CheckType.BINARY}, {id: 'curr', label: '电流', type: CheckType.BINARY}, {id: 'hyd', label: '液压系统', type: CheckType.BINARY}, {id: 'pres', label: '进料压力', type: CheckType.BINARY}] },
      { id: 'press_3', name: '3号压滤机', points: [{id: 'plate', label: '滤布滤板', type: CheckType.BINARY}, {id: 'sound', label: '声音', type: CheckType.BINARY}, {id: 'temp', label: '温度', type: CheckType.BINARY}, {id: 'curr', label: '电流', type: CheckType.BINARY}, {id: 'hyd', label: '液压系统', type: CheckType.BINARY}, {id: 'pres', label: '进料压力', type: CheckType.BINARY}] },
      { id: 'pump_1', name: '上料泵1号', points: pumpChecksWithCooling('p1') },
      { id: 'pump_2', name: '上料泵2号', points: pumpChecksWithCooling('p2') },
      { id: 'pump_3', name: '上料泵3号', points: pumpChecksWithCooling('p3') },
      { id: 'sewage_1', name: '污水提升泵1号', points: pumpChecksWithCooling('sp1') },
      { id: 'sewage_2', name: '污水提升泵2号', points: pumpChecksWithCooling('sp2') },
      { id: 'sewage_3', name: '污水提升泵3号', points: pumpChecksWithCooling('sp3') },
      { id: 'drug_pump_1', name: '上药泵1号', points: standardChecks('dp1') },
      { id: 'drug_pump_2', name: '上药泵2号', points: standardChecks('dp2') },
      { id: 'drug_pump_3', name: '上药泵3号', points: standardChecks('dp3') },
      { id: 'mix_tank_1', name: '搅拌罐1号', points: standardChecks('mt1') },
      { id: 'mix_tank_2', name: '搅拌罐2号', points: standardChecks('mt2') },
      { id: 'mix_tank_3', name: '搅拌罐3号', points: standardChecks('mt3') },
      { id: 'sludge_tank', name: '污泥罐', points: standardChecks('sludge') },
      { 
        id: 'solenoid', 
        name: '电磁阀', 
        points: [
            {id: 'v1', label: '1号', type: CheckType.BINARY},
            {id: 'v2', label: '2号', type: CheckType.BINARY},
            {id: 'v3', label: '3号', type: CheckType.BINARY},
            {id: 'v4', label: '4号', type: CheckType.BINARY}
        ] 
      },
    ]
  }
];

// --- MAINTENANCE CONSTANTS (New) ---

// Helper for Maintenance Belt Points
const maintBeltChecks = (prefix: string) => [
  { id: `${prefix}_head_bearing`, label: '机头轴承及润滑', type: CheckType.BINARY },
  { id: `${prefix}_tail_bearing`, label: '机尾轴承及润滑', type: CheckType.BINARY },
  { id: `${prefix}_conveyor`, label: '输送带', type: CheckType.BINARY },
  { id: `${prefix}_idler`, label: '托辊', type: CheckType.BINARY },
  { id: `${prefix}_scraper`, label: '刮刀、刮板', type: CheckType.BINARY },
  { id: `${prefix}_oil_level`, label: '润滑油油量', type: CheckType.BINARY },
];

// Helper for Maintenance Screen Points
const maintScreenChecks = (prefix: string) => [
  { id: `${prefix}_mesh`, label: '筛网', type: CheckType.BINARY },
  { id: `${prefix}_enclosure`, label: '围挡', type: CheckType.BINARY },
  { id: `${prefix}_vbelt`, label: '三角带', type: CheckType.BINARY },
  { id: `${prefix}_bearing`, label: '轴承', type: CheckType.BINARY },
];

export const MAINTENANCE_ZONES: Zone[] = [
    {
        id: 'maint_area1',
        name: '1号区域',
        machines: [
            {
                id: 'gyratory',
                name: '旋回',
                points: [
                    { id: 'bolt', label: '机架螺栓', type: CheckType.BINARY },
                    { id: 'arm_lube', label: '臂架润滑', type: CheckType.BINARY },
                    { id: 'hyd_pipe', label: '液压油管及接头', type: CheckType.BINARY },
                    { id: 'hyd_station', label: '液压油油站', type: CheckType.BINARY },
                    { id: 'lube_pipe', label: '润滑油管及接头', type: CheckType.BINARY },
                    { id: 'lube_station', label: '润滑油油站', type: CheckType.BINARY },
                    { id: 'cone_wear', label: '动椎及磨损', type: CheckType.BINARY },
                    { id: 'liner_wear', label: '定椎及衬板磨损', type: CheckType.BINARY },
                ]
            },
            {
                id: 'buffer_feeder',
                name: '缓冲仓给料机',
                points: [
                    { id: 'body', label: '机体', type: CheckType.BINARY },
                    { id: 'spring', label: '弹簧', type: CheckType.BINARY },
                ]
            },
            { id: 'belt_1', name: '1号带', points: maintBeltChecks('b1') },
            { id: 'belt_3', name: '3号带', points: maintBeltChecks('b3') },
            { id: 'belt_7', name: '7号带', points: maintBeltChecks('b7') }, // Reverted to full check
            { id: 'belt_9', name: '9号带', points: maintBeltChecks('b9') },
            { id: 'belt_15', name: '15号带', points: maintBeltChecks('b15') },
            { id: 'belt_38', name: '38号带', points: maintBeltChecks('b38') },
            {
                id: 'cone',
                name: '圆锥',
                points: [
                    { id: 'bolt', label: '机架螺栓', type: CheckType.BINARY },
                    { id: 'arm_lube', label: '臂架润滑', type: CheckType.BINARY },
                    { id: 'lube_pipe', label: '润滑油管及接头', type: CheckType.BINARY },
                    { id: 'lube_station', label: '润滑油油站', type: CheckType.BINARY },
                    { id: 'hyd_station', label: '液压油油站', type: CheckType.BINARY },
                    { id: 'hyd_pipe', label: '液压油油管及接头', type: CheckType.BINARY },
                    { id: 'cone_wear', label: '动椎及磨损', type: CheckType.BINARY },
                    { id: 'liner_wear', label: '定椎衬板磨损', type: CheckType.BINARY },
                    { id: 'cavity', label: '破碎腔异物', type: CheckType.BINARY },
                ]
            },
            {
                id: 'cone_feeder',
                name: '圆锥给料机',
                points: [
                    { id: 'body', label: '机体', type: CheckType.BINARY },
                    { id: 'spring', label: '弹簧', type: CheckType.BINARY },
                ]
            },
            {
                id: 'sand_maker',
                name: '对辊制砂机',
                points: [
                    { id: 'roller_wear', label: '辊皮磨损', type: CheckType.BINARY },
                    { id: 'gap', label: '辊筒间隙', type: CheckType.BINARY },
                    { id: 'hyd_station', label: '液压油油站', type: CheckType.BINARY },
                    { id: 'hyd_pipe', label: '液压油管及接头', type: CheckType.BINARY },
                    { id: 'bolt', label: '机架螺栓', type: CheckType.BINARY },
                    { id: 'vbelt', label: '三角带', type: CheckType.BINARY },
                ]
            },
             {
                id: 'sand_feeder',
                name: '对辊给料机',
                points: [
                    { id: 'body', label: '机体', type: CheckType.BINARY },
                    { id: 'spring', label: '弹簧', type: CheckType.BINARY },
                ]
            },
            {
                id: 'vsi',
                name: '立轴破',
                points: [
                    { id: 'head', label: '抛料头', type: CheckType.BINARY },
                    { id: 'wear_block', label: '耐磨块', type: CheckType.BINARY },
                    { id: 'impeller', label: '叶轮', type: CheckType.BINARY },
                    { id: 'vbelt', label: '三角带', type: CheckType.BINARY },
                    { id: 'lube_station', label: '润滑油油站', type: CheckType.BINARY },
                    { id: 'hyd_station', label: '液压油油站', type: CheckType.BINARY },
                ]
            },
            {
                id: 'impact',
                name: '反击破',
                points: [
                    { id: 'bolt', label: '机架螺栓', type: CheckType.BINARY },
                    { id: 'hyd_station', label: '液压油油站', type: CheckType.BINARY },
                    { id: 'hyd_pipe', label: '液压油油管及接头', type: CheckType.BINARY },
                    { id: 'main_bearing', label: '主轴轴承润滑', type: CheckType.BINARY },
                ]
            },
            {
                id: 'impact_feeder',
                name: '反击破给料机',
                points: [
                    { id: 'body', label: '机体', type: CheckType.BINARY },
                    { id: 'spring', label: '弹簧', type: CheckType.BINARY },
                ]
            }
        ]
    },
    {
    id: 'maint_area2',
    name: '2号区域',
    machines: [
      {
        id: 'transfer_feeder',
        name: '中转料仓给料机',
        points: [
          { id: 'body', label: '机体', type: CheckType.BINARY },
          { id: 'spring', label: '弹簧', type: CheckType.BINARY },
        ]
      },
      { id: 'screen_1', name: '1号筛', points: maintScreenChecks('s1') },
      { id: 'screen_2', name: '2号筛', points: maintScreenChecks('s2') },
      { id: 'screen_3', name: '3号筛', points: maintScreenChecks('s3') },
      { id: 'screen_4', name: '4号筛', points: maintScreenChecks('s4') },
      { id: 'belt_2', name: '2号带', points: maintBeltChecks('b2') },
      { id: 'belt_4', name: '4号带', points: maintBeltChecks('b4') },
      { id: 'belt_5', name: '5号带', points: maintBeltChecks('b5') },
      { id: 'belt_6', name: '6号带', points: maintBeltChecks('b6') }, 
      { id: 'belt_8', name: '8号带', points: maintBeltChecks('b8') },
      { id: 'belt_10', name: '10号带', points: maintBeltChecks('b10') },
      { id: 'belt_11', name: '11号带', points: maintBeltChecks('b11') },
      { id: 'belt_13', name: '13号带', points: maintBeltChecks('b13') },
      { id: 'belt_14', name: '14号带', points: maintBeltChecks('b14') },
      {
        id: 'spiral',
        name: '螺旋',
        points: [
          { id: 'oil', label: '润滑油油量', type: CheckType.BINARY },
          { id: 'coupling', label: '联轴器', type: CheckType.BINARY },
          { id: 'groove', label: '螺旋槽', type: CheckType.BINARY },
          { id: 'vbelt', label: '三角带', type: CheckType.BINARY },
        ]
      },
      {
        id: 'cyclone',
        name: '旋流器',
        points: [
            { id: 'underflow', label: '底流', type: CheckType.BINARY },
            { id: 'shell', label: '壳体', type: CheckType.BINARY },
        ]
      },
      {
        id: 'cyclone_pump',
        name: '旋流器入料泵3号',
        points: [
            { id: 'seal', label: '机械密封', type: CheckType.BINARY },
            { id: 'shell', label: '壳体', type: CheckType.BINARY },
        ]
      },
    ]
  },
  {
      id: 'maint_area3',
      name: '3号区域',
      machines: [
          { id: 'prod_screen_5', name: '成品筛5号', points: maintScreenChecks('ps5') },
          { id: 'prod_screen_6', name: '成品筛6号', points: maintScreenChecks('ps6') },
          { id: 'belt_12', name: '12号带', points: maintBeltChecks('b12') },
          { id: 'belt_16', name: '16号带', points: maintBeltChecks('b16') },
          { id: 'belt_17', name: '17号带', points: maintBeltChecks('b17') },
          { id: 'belt_18', name: '18号带', points: maintBeltChecks('b18') },
          { id: 'belt_22', name: '22号带', points: maintBeltChecks('b22') },
          { id: 'belt_23', name: '23号带', points: maintBeltChecks('b23') },
          { id: 'wheel_1', name: '轮斗1号', points: [{id: 'oil', label: '润滑油油量', type: CheckType.BINARY}, {id: 'vbelt', label: '三角带', type: CheckType.BINARY}] },
          { id: 'wheel_2', name: '轮斗2号', points: [{id: 'oil', label: '润滑油油量', type: CheckType.BINARY}, {id: 'vbelt', label: '三角带', type: CheckType.BINARY}] },
          { id: 'dewater_1', name: '脱水筛1号', points: [{id: 'plate', label: '筛板', type: CheckType.BINARY}, {id: 'vbelt', label: '三角带', type: CheckType.BINARY}, {id: 'bearing', label: '轴承', type: CheckType.BINARY}] },
          { id: 'dewater_2', name: '脱水筛2号', points: [{id: 'plate', label: '筛板', type: CheckType.BINARY}, {id: 'vbelt', label: '三角带', type: CheckType.BINARY}, {id: 'bearing', label: '轴承', type: CheckType.BINARY}] },
          { id: 'cyclone_1', name: '旋流器组1号', points: [{id: 'underflow', label: '底流', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'cyclone_2', name: '旋流器组2号', points: [{id: 'underflow', label: '底流', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'cyclone_pump_1', name: '旋流器入料泵1号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'cyclone_pump_2', name: '旋流器入料泵2号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'sewage_pump_4', name: '污水提升泵4号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'vert_pump_1', name: '立式提升泵1号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
      ]
  },
  {
      id: 'maint_area4',
      name: '4号区域',
      machines: [
          { id: 'belt_19', name: '19号带', points: maintBeltChecks('b19') },
          { id: 'belt_20', name: '20号带', points: maintBeltChecks('b20') },
          { id: 'belt_21', name: '21号带', points: maintBeltChecks('b21') },
          { id: 'belt_24', name: '24号带', points: maintBeltChecks('b24') },
          { id: 'belt_25', name: '25号带', points: maintBeltChecks('b25') },
          { id: 'belt_26', name: '26号带', points: maintBeltChecks('b26') },
          { id: 'belt_27', name: '27号带', points: maintBeltChecks('b27') },
          { id: 'belt_28', name: '28号带', points: maintBeltChecks('b28') },
          { id: 'belt_29', name: '29号带', points: maintBeltChecks('b29') },
          { id: 'wash_screen_12', name: '12洗石筛', points: maintScreenChecks('ws12') },
          { 
              id: 'wash_screen_23', 
              name: '23洗石筛', 
              points: [
                  {id: 'mesh', label: '筛网', type: CheckType.BINARY}, 
                  {id: 'enclosure', label: '围挡', type: CheckType.BINARY}, 
                  {id: 'vbelt', label: '三角带', type: CheckType.BINARY}, 
                  {id: 'bearing', label: '主轴轴承', type: CheckType.BINARY}
              ] 
          },
          { id: 'vert_pump_2', name: '立式提升泵2号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'belt_30', name: '30号带', points: maintBeltChecks('b30') },
          { id: 'belt_31', name: '31号带', points: maintBeltChecks('b31') },
          { id: 'belt_32', name: '32号带', points: maintBeltChecks('b32') },
          { id: 'belt_33', name: '33号带', points: maintBeltChecks('b33') },
          { id: 'belt_34', name: '34号带', points: maintBeltChecks('b34') },
          { id: 'belt_35', name: '35号带', points: maintBeltChecks('b35') },
          { id: 'belt_36', name: '36号带', points: [...maintBeltChecks('b36').slice(0, 3)] },
          { id: 'belt_37', name: '37号带', points: maintBeltChecks('b37') },
          { id: 'gallery_1', name: '1号地廊', points: [{id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'gallery_2', name: '2号地廊', points: [{id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'gallery_3', name: '3号地廊', points: [{id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'gallery_4', name: '4号地廊', points: [{id: 'door', label: '料门', type: CheckType.BINARY}] },
      ]
  },
  {
      id: 'maint_loading',
      name: '装车站',
      machines: [
          { id: 'load_1', name: '装车线1号', points: [...maintBeltChecks('l1'), {id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'load_2', name: '装车线2号', points: [...maintBeltChecks('l2'), {id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'load_3', name: '装车线3号', points: [...maintBeltChecks('l3'), {id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'load_4', name: '装车线4号', points: maintBeltChecks('l4') }, // PDF cuts off
          { id: 'load_5', name: '装车线5号', points: [...maintBeltChecks('l5'), {id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'load_6', name: '装车线6号', points: [...maintBeltChecks('l6'), {id: 'door', label: '料门', type: CheckType.BINARY}] },
          { id: 'load_7', name: '装车线7号', points: [...maintBeltChecks('l7'), {id: 'door', label: '料门', type: CheckType.BINARY}] },
      ]
  },
  {
      id: 'maint_filter',
      name: '压滤车间',
      machines: [
          { id: 'press_1', name: '1号压滤机', points: [
              { id: 'pipe', label: '液压油管及接头', type: CheckType.BINARY },
              { id: 'station', label: '液压油油站', type: CheckType.BINARY },
              { id: 'cart', label: '小车', type: CheckType.BINARY },
              { id: 'cloth', label: '滤布', type: CheckType.BINARY },
              { id: 'plate', label: '滤板', type: CheckType.BINARY },
          ]},
          { id: 'press_2', name: '2号压滤机', points: [
              { id: 'pipe', label: '液压油管及接头', type: CheckType.BINARY },
              { id: 'station', label: '液压油油站', type: CheckType.BINARY },
              { id: 'cart', label: '小车', type: CheckType.BINARY },
              { id: 'cloth', label: '滤布', type: CheckType.BINARY },
              { id: 'plate', label: '滤板', type: CheckType.BINARY },
          ]},
          { id: 'press_3', name: '3号压滤机', points: [
              { id: 'pipe', label: '液压油管及接头', type: CheckType.BINARY },
              { id: 'station', label: '液压油油站', type: CheckType.BINARY },
              { id: 'cart', label: '小车', type: CheckType.BINARY },
              { id: 'cloth', label: '滤布', type: CheckType.BINARY },
              { id: 'plate', label: '滤板', type: CheckType.BINARY },
          ]},
          { id: 'pump_1', name: '上料泵1号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'pump_2', name: '上料泵2号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'pump_3', name: '上料泵3号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'sewage_1', name: '污水提升泵1号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'sewage_2', name: '污水提升泵2号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'sewage_3', name: '污水提升泵3号', points: [{id: 'seal', label: '机械密封', type: CheckType.BINARY}, {id: 'shell', label: '壳体', type: CheckType.BINARY}] },
          { id: 'drug_1', name: '上药泵1号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'drug_2', name: '上药泵2号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'drug_3', name: '上药泵3号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'tank_1', name: '搅拌罐1号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'tank_2', name: '搅拌罐2号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'tank_3', name: '搅拌罐3号', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'sludge', name: '污泥罐', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
          { id: 'valve', name: '电磁阀', points: [{id: 'feedback', label: '根据巡检反馈', type: CheckType.BINARY}] },
      ]
  }
];
