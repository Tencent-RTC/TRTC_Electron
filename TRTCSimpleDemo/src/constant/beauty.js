import TRTCXmagicFactory, {
  TRTCXmagicEffectConstant,
  TRTCXmagicEffectValueType,
} from "trtc-electron-plugin-xmagic";
import { getAppPath } from "../util";

export {
  TRTCXmagicEffectConstant,
  TRTCXmagicEffectValueType,
  TRTCXmagicEffectCategory,
  default as TRTCXmagicFactory
} from "trtc-electron-plugin-xmagic";

/**
 * 美颜能力等级（对齐手机端分级 A1-00 ~ S1-07）。
 * 作为 Factory 状态在 init 时设置，getEffectConstant() 据此返回当前等级
 * 支持的美颜类目与条目；不设置时插件默认 S1-07。
 */
export const BEAUTY_LEVEL = "S1-07";

async function init() {
  const appPath = await getAppPath();
  // 插件 2.0 的 init 接收对象参数（字符串形式仅为向后兼容），
  // beautyLevel 决定 getEffectConstant() 返回的面板集合。
  TRTCXmagicFactory.init({ appPath, beautyLevel: BEAUTY_LEVEL });
}
init();

export const XmagicLicense = {
  licenseURL: "",
  licenseKey: "",
};

/**
 * 是否已配置腾讯特效（XMagic）License。
 * licenseURL 与 licenseKey 均非空时美颜功能才可用。
 */
export function isBeautyLicenseConfigured() {
  return Boolean(
    XmagicLicense
      && typeof XmagicLicense.licenseURL === 'string'
      && XmagicLicense.licenseURL.trim() !== ''
      && typeof XmagicLicense.licenseKey === 'string'
      && XmagicLicense.licenseKey.trim() !== '',
  );
}

const lutResourceList = [
  {
    key: "LUT_REFRESHING",
    label: "清晰",
    label_en: "Refreshing",
    resPath: "lut.bundle/moren_lf.png",
    icon: "./assets/beauty_panel/panel_icon/lut_icon/moren_lf.png",
  },
  {
    key: "LUT_NATURAL",
    label: "自然",
    label_en: "Natural",
    resPath: "lut.bundle/n_ziran.png",
    icon: "./assets/beauty_panel/panel_icon/lut_icon/ziran_lf.png",
  },
  {
    key: "LUT_ALLURE",
    label: "心动",
    label_en: "Allure",
    resPath: "lut.bundle/xindong_lf.png",
    icon: "./assets/beauty_panel/panel_icon/lut_icon/xindong_lf.png",
  },
]
// Lut(Filter)
TRTCXmagicEffectConstant["EFFECT_LUT"].options = TRTCXmagicEffectConstant["EFFECT_LUT"].options.concat(
  lutResourceList.map(item => {
    return {
      ...TRTCXmagicEffectConstant["EFFECT_LUT"].valueMeta.value,
      ...item,
    }
  })
);

// Makeup（风格整妆）
// 2.0 中美妆 effKey 不再区分平台，统一使用 video_xxx
TRTCXmagicEffectConstant["EFFECT_MAKEUP"].options = TRTCXmagicEffectConstant["EFFECT_MAKEUP"].options.concat([
  {
    key: "MAKEUP_PEACH",
    label: "桃花",
    label_en: "Peach",
    effKey: "video_fenfenxia",
    valueType: TRTCXmagicEffectValueType.ZERO_ONE,
    resPath: "makeupMotionRes.bundle/video_fenfenxia/template.json",
    icon: "./assets/beauty_panel/panel_icon/makeup_icon/video_fenfenxia.png"
  },
  {
    key: "MAKEUP_SUNBURN",
    label: "晒伤",
    label_en: "Sunburn",
    effKey: "video_shaishangzhuang",
    valueType: TRTCXmagicEffectValueType.ZERO_ONE,
    resPath: "makeupMotionRes.bundle/video_shaishangzhuang/template.json",
    icon: "./assets/beauty_panel/panel_icon/makeup_icon/video_shaishangzhuang.png"
  },
  {
    key: "MAKEUP_XUEMEI",
    label: "学妹",
    label_en: "Younge",
    effKey: "video_makeup_xuemei",
    valueType: TRTCXmagicEffectValueType.ZERO_ONE,
    resPath: "makeupMotionRes.bundle/video_makeup_xuemei/template.json",
    icon: "./assets/beauty_panel/panel_icon/makeup_icon/video_makeup_xuemei.png"
  },
]);

// Light Makeup（轻美妆）
// effKey 固定为 light.makeup（native 层据此展开资源目录内 makeup.json 的组合妆），
// resPath 指向资源目录（含 makeup.json + 素材），而非 template.json。
// extraInfo.markupLutSupport 标记该预设是否含滤镜（lut）分量。
const lightMakeupResourceList = [
  {
    key: "LIGHT_MAKEUP_BAIXI",
    label: "白皙",
    label_en: "Fair",
    effKey: "light.makeup",
    valueType: TRTCXmagicEffectValueType.ZERO_ONE,
    resPath: "lightMakeupRes.bundle/light_baixi",
    icon: "./assets/beauty_panel/panel_icon/light_makeup_icon/light_baixi.png",
    extraInfo: {
      markupLutSupport: true,
    }
  },
  {
    key: "LIGHT_MAKEUP_DANYAN",
    label: "淡颜",
    label_en: "Light",
    effKey: "light.makeup",
    valueType: TRTCXmagicEffectValueType.ZERO_ONE,
    resPath: "lightMakeupRes.bundle/light_danyan",
    icon: "./assets/beauty_panel/panel_icon/light_makeup_icon/light_danyan.png",
    extraInfo: {
      markupLutSupport: false,
    }
  },
];
// 兼容旧版本插件（无 EFFECT_LIGHT_MAKEUP 常量）时兜底创建
if (!TRTCXmagicEffectConstant["EFFECT_LIGHT_MAKEUP"]) {
  TRTCXmagicEffectConstant["EFFECT_LIGHT_MAKEUP"] = { options: [] };
}
TRTCXmagicEffectConstant["EFFECT_LIGHT_MAKEUP"].options =
  TRTCXmagicEffectConstant["EFFECT_LIGHT_MAKEUP"].options.concat(lightMakeupResourceList);

// Motion
TRTCXmagicEffectConstant["EFFECT_MOTION"]["2dOptions"] = TRTCXmagicEffectConstant["EFFECT_MOTION"]["2dOptions"].concat([
  {
    key: "MOTION_BUNNY",
    label: "兔兔酱",
    label_en: "Bunny",
    effKey: "video_tutujiang",
    resPath: "2dMotionRes.bundle/video_tutujiang/template.json",
    icon: "./assets/beauty_panel/panel_icon/motions_icon/video_tutujiang.png",
    valueType: TRTCXmagicEffectValueType.NONE,
  },
]);
TRTCXmagicEffectConstant["EFFECT_MOTION"]["3dOptions"] = TRTCXmagicEffectConstant["EFFECT_MOTION"]["3dOptions"].concat([
  {
    key: "MOTION_ROSE",
    label: "知性玫瑰",
    label_en: "Glasses",
    effKey: "video_zhixingmeigui",
    resPath: "3dMotionRes.bundle/video_zhixingmeigui/template.json",
    icon:"./assets/beauty_panel/panel_icon/motions_icon/video_zhixingmeigui.png",
    valueType: TRTCXmagicEffectValueType.NONE,
  },
]);
TRTCXmagicEffectConstant["EFFECT_MOTION"]["handOptions"] = TRTCXmagicEffectConstant["EFFECT_MOTION"]["handOptions"].concat([
  {
    key: "MOTION_SAKURA",
    label: "樱花女孩",
    label_en: "Sakura",
    effKey: "video_sakuragirl",
    resPath: "handMotionRes.bundle/video_sakuragirl/template.json",
    icon:"./assets/beauty_panel/panel_icon/motions_icon/video_sakuragirl.png",
    valueType: TRTCXmagicEffectValueType.NONE,
  },
]);

const greenScreenBackgroundImageList = [
  {
    key: "SEG_GREEN_WATER_DROPS",
    label: "绿幕/水滴",
    label_en: "Green Screen/Water Drops",
    icon: "./assets/virtual_bg/water-drops.jpg",
  }
];

const virtualBackgroundImageList = [
  {
    key: "SEG_BLACKBOARD",
    label: "黑板",
    label_en: "Blackboard",
    icon: "./assets/virtual_bg/黑板.jpg",
  },
]
// Virtual background
TRTCXmagicEffectConstant["EFFECT_SEGMENTATION"].options = TRTCXmagicEffectConstant["EFFECT_SEGMENTATION"].options.concat(
  greenScreenBackgroundImageList.map(item => {
    return {
      ...TRTCXmagicEffectConstant["EFFECT_SEGMENTATION"].valueMeta.greenScreen,
      ...item,
    }
  }),
  virtualBackgroundImageList.map(item => {
    return {
      ...TRTCXmagicEffectConstant["EFFECT_SEGMENTATION"].valueMeta.background,
      ...item,
    }
  })
);

export const customEffectConstant = TRTCXmagicEffectConstant;
