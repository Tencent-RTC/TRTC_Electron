<template>
  <div class="tui-beauty-panel">
    <div class="tui-form" v-show="currentBeautyProperty.minValue !== undefined">
      <input 
        class="tui-form-range"
        type="range"
        :min="currentBeautyProperty.minValue"
        :max="currentBeautyProperty.maxValue"
        :value="currentBeautyProperty.effValue" 
        @input="onChangeBeautyValue" />
    </div>
    <div class="tui-beauty-tabs">
      <div class="tui-beauty-tabs-header" @click="onChangeTab">
        <button
          v-for="(item, key) in beautyEffectConstants" 
          :key="key" 
          :data-name="item.label"
          class="tui-tab-nav-button" 
          :class="{'is-active': item.label === activeName}
        ">
          {{ item.label }}
        </button>
      </div>
      <div class="tui-beauty-tabs-panels">
        <!-- 美颜 -->
        <div v-show="activeName === beautyEffectConstants.beauty.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.beauty.details" 
              :key="item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleBasicBeautyPropertyClick(item)"
            >
              <img :src="item.icon" alt=""  class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 画质 -->
        <div v-show="activeName === beautyEffectConstants.imageQuality.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li 
              v-for="(item) in beautyEffectConstants.imageQuality.details" 
              :key="item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleImageQualityClick(item)"
            >
              <img :src="item.icon" alt="" class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 高级美型 -->
        <div v-show="activeName === beautyEffectConstants.advancedBeauty.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.advancedBeauty.details" 
              :key="item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleAdvancedBeautyPropertyClick(item)"
            >
              <img :src="item.icon" alt=""  class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 美体 -->
        <div v-show="activeName === beautyEffectConstants.bodyBeauty.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.bodyBeauty.details" 
              :key="item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleBodyBeautyPropertyClick(item)"
            >
              <img :src="item.icon" alt=""  class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 美妆 -->
        <div v-show="activeName === beautyEffectConstants.makeup.label" class="tui-tab-panel">
          <div
            v-for="(item) in beautyEffectConstants.makeup.details" 
            :key="item.label"
            class="tui-beauty-property-grpup"
            >
            <div>{{ item.label }}</div>
            <ul class="tui-beauty-property-list">
              <li
                v-for="(option) in item.options" 
                :key="option.label"
                class="tui-beauty-property-item"
                :class="{'is-active': option.isSelected}"
                :title="option.label"
                @click="handleMakeupClick(option, item)"
              >
                <img :src="option.icon" alt=""  class="tui-beauty-property-image"/>
                <div class="tui-beauty-label">{{ option.label }}</div>
              </li>
            </ul>
          </div>
        </div>
        <!-- 高级美妆 -->
        <div v-show="activeName === beautyEffectConstants.advancedMakeup.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.advancedMakeup.details" 
              :key="item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleAdvancedMakeupClick(item)"
            >
              <img :src="item.icon" alt=""  class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 滤镜 -->
        <div v-show="activeName === beautyEffectConstants.lut.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.lut.details" 
              :key="item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleLutClick(item)"
            >
              <img :src="item.icon" alt=""  class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 动效 -->
        <div v-show="activeName === beautyEffectConstants.motion.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <template v-for="(item) in beautyEffectConstants.motion.details">
              <li
                v-for="(option) in item.details" 
                :key="option.label"
                class="tui-beauty-property-item"
                :class="{'is-active': option.isSelected}"
                :title="option.label"
                @click="handleMotionClick(option)"
              >
                <img :src="option.icon" alt=""  class="tui-beauty-property-image"/>
                <div class="tui-beauty-label">{{ option.label }}</div>
              </li>
            </template>
          </ul>
        </div>
        <!-- 虚拟背景 -->
        <div v-show="activeName === beautyEffectConstants.segment.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.segment.details" 
              :key="item.label"
              class="tui-beauty-property-item tui-beauty-property-item-backgound"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleSegmentClick(item)"
            >
              <img :src="item.icon" alt=""  class="tui-beauty-property-image tui-virtual-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 美颜模板 -->
        <div v-show="activeName === beautyEffectConstants.beautyTemplate.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.beautyTemplate.details"
              :key="item.labelKey || item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleTemplateClick(item)"
            >
              <img :src="item.icon" alt="" class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
        <!-- 轻美妆 -->
        <div v-show="activeName === beautyEffectConstants.lightMakeup.label" class="tui-tab-panel">
          <ul class="tui-beauty-property-list">
            <li
              v-for="(item) in beautyEffectConstants.lightMakeup.details"
              :key="item.labelKey || item.label"
              class="tui-beauty-property-item"
              :class="{'is-active': item.isSelected}"
              :title="item.label"
              @click="handleLightMakeupClick(item)"
            >
              <img :src="item.icon" alt="" class="tui-beauty-property-image"/>
              <div class="tui-beauty-label">{{ item.label }}</div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { customEffectConstant, TRTCXmagicEffectCategory, TRTCXmagicFactory } from '../constant/beauty';

// 轻美妆选中时的默认生效强度（内置条目 effValue 初始为 0，直接下发无效果）
const DEFAULT_LIGHT_MAKEUP_STRENGTH = 50;

export default {
  data() {
    return {
      activeName: "",
      beautyEffectConstants: {},
      currentBeautyProperty: {},
      // 当前已应用的美颜模板 effects（点击"原图"时用于反向清除）
      appliedTemplateEffects: [],
    };
  },
  props: {
    initValue: {
      require: false,
      type: Array,
    }
  },
  components: {},
  computed: {
    beautyTypes: (state) => Object.keys(state.beautyEffectConstants).map(key => state.beautyEffectConstants[key].label),
  },
  methods: {
    onChangeBeautyValue(event) {
      const { value } = event.target;
      console.log('onChangeBeautyValue', value);

      this.currentBeautyProperty.effValue = Number(value);
      let effectProperties = [];
      if (this.currentBeautyProperty.category !== TRTCXmagicEffectCategory.Makeup) {
        effectProperties = TRTCXmagicFactory.buildEffectProperty(this.currentBeautyProperty);
      } else {
        effectProperties = TRTCXmagicFactory.buildMakeupEffectProperty(this.currentBeautyProperty);
      }
      if (effectProperties?.length) {
        console.log('onChangeBeautyValue effect property:', effectProperties);
        this.$emit('on-change', effectProperties);
      }
    },
    onChangeTab(event) {
      console.log('onChangeTab', event, this.beautyTypes);
      const target = event.target;
      if (target && target.dataset.name) {
        const name = target.dataset.name;
        if (this.beautyTypes.indexOf(name) !== -1) {
          this.activeName = name;
          this.currentBeautyProperty = {};
        } else {
          console.warn('onChangeTab invalid tab name:', name);
        }
      }
    },
    handleBasicBeautyPropertyClick(item) {
      console.log('handleBasicBeautyPropertyClick', item);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);

      this.beautyEffectConstants.beauty.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });
    },
    handleImageQualityClick(item) {
      console.log('handleImageQualityClick', item);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);

      this.beautyEffectConstants.imageQuality.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });
    },
    handleAdvancedBeautyPropertyClick(item) {
      console.log('handleAdvancedBeautyPropertyClick', item);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);

      this.beautyEffectConstants.advancedBeauty.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });
    },
    handleBodyBeautyPropertyClick(item) {
      console.log('handleBodyBeautyPropertyClick', item);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);

      this.beautyEffectConstants.bodyBeauty.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });
    },
    handleMakeupClick(item, parentItem) {
      console.log('handleMakeupClick', item, parentItem);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);

      parentItem.options.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else { 
          option.isSelected = true;
        }
      });
    },
    handleAdvancedMakeupClick(item) {
      console.log('handleAdvancedMakeupClick', item);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);
      
      this.beautyEffectConstants.advancedMakeup.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });

      const effectProperties = TRTCXmagicFactory.buildEffectProperty(item);
      if (effectProperties?.length) {
        console.log('handleAdvancedMakeupClick effect property:', effectProperties);
        this.$emit('on-change', effectProperties);
      }
    },
    handleLutClick(item) {
      console.log('handleLutClick', item);
      this.currentBeautyProperty = Object.assign({}, this.currentBeautyProperty, item);
      
      this.beautyEffectConstants.lut.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });
      if (item.minValue === undefined) {
        const effectProperties = TRTCXmagicFactory.buildEffectProperty(item);
        if (effectProperties?.length) {
          console.log('handleLutClick effect property:', effectProperties);
          this.$emit('on-change', effectProperties);
        }
      }
    },
    handleMotionClick(item) {
      console.log('handleMotionClick', item);
      const effectProperties = TRTCXmagicFactory.buildEffectProperty(item);
      if (effectProperties?.length) {
        console.log('handleMotionClick effect property:', effectProperties);
        this.$emit('on-change', effectProperties);
      }

      this.beautyEffectConstants.motion.details.forEach(groupItem => {
        groupItem.details.forEach(option => {
          if (option.label !== item.label) {
            Object.assign(option, {isSelected: false});
          } else {
            Object.assign(option, {isSelected: true});
          }
        })
      });
      this.$forceUpdate(); // if not, isSelected won't work.
    },
    handleSegmentClick(item) {
      console.log('handleSegmentClick', item);
      const effectProperties = TRTCXmagicFactory.buildEffectProperty(item);
      if (effectProperties?.length) {
        console.log('handleSegmentClick effect property:', effectProperties);
        this.$emit('on-change', effectProperties);
      }

      this.beautyEffectConstants.segment.details.forEach(option => {
        if (option.label !== item.label) {
          option.isSelected = false;
        } else {
          option.isSelected = true;
        }
      });
    },
    handleTemplateClick(item) {
      console.log('handleTemplateClick', item);

      // 模板 details 初始不含 isSelected，需用 $set 保证 Vue 2 响应式
      this.beautyEffectConstants.beautyTemplate.details.forEach(option => {
        this.$set(option, 'isSelected', option === item);
      });

      const effects = Array.isArray(item.effects) ? item.effects : [];
      if (effects.length === 0) {
        // "原图"：无 effects，反向清除上一次应用的模板效果
        this.currentBeautyProperty = {};
        if (this.appliedTemplateEffects.length) {
          const clearProperties = this.appliedTemplateEffects.map(e => {
            const prop = {
              category: TRTCXmagicEffectCategory.Beauty,
              effKey: e.effKey,
              effValue: 0,
            };
            if (e.resPath) {
              prop.resPath = e.resPath;
            }
            return prop;
          });
          this.appliedTemplateEffects = [];
          this.$emit('on-change', clearProperties);
        }
        return;
      }

      // 插件的 buildEffectProperty 已支持把模板 effects 展开为多条美颜属性
      this.currentBeautyProperty = {};
      this.appliedTemplateEffects = effects;
      const effectProperties = TRTCXmagicFactory.buildEffectProperty(item);
      if (effectProperties?.length) {
        console.log('handleTemplateClick effect property:', effectProperties);
        this.$emit('on-change', effectProperties);
      }
    },
    handleLightMakeupClick(item) {
      console.log('handleLightMakeupClick', item);
      const isNone = String(item.effKey) === 'None';

      this.beautyEffectConstants.lightMakeup.details.forEach(option => {
        this.$set(option, 'isSelected', isNone ? String(option.effKey) === 'None' : option === item);
      });

      if (isNone) {
        // 轻美妆由 native 层展开为组合妆（lut + 单点美妆分量），内置"无"条目
        // 走不到该通道：显式下发空 resPath 清除，并清除残留的 lut 分量。
        this.currentBeautyProperty = {};
        this.$emit('on-change', [
          { category: TRTCXmagicEffectCategory.Makeup, effKey: 'light.makeup', effValue: 0, resPath: '' },
          { category: TRTCXmagicEffectCategory.Lut, effKey: 'lut', effValue: 0, resPath: '' },
        ]);
        return;
      }

      // 选中即以默认强度生效，后续可通过顶部滑杆调节
      this.currentBeautyProperty = Object.assign({}, item, { effValue: item.effValue || DEFAULT_LIGHT_MAKEUP_STRENGTH });
      const effectProperties = TRTCXmagicFactory.buildMakeupEffectProperty(this.currentBeautyProperty);
      if (effectProperties?.length) {
        // 支持滤镜分量的预设额外携带独立的 lut 强度（makeupLutStrength）
        if (item.extraInfo && item.extraInfo.markupLutSupport === true) {
          effectProperties.forEach(p => {
            p.makeupLutStrength = DEFAULT_LIGHT_MAKEUP_STRENGTH;
          });
        }
        console.log('handleLightMakeupClick effect property:', effectProperties);
        this.$emit('on-change', effectProperties);
      }
    }
  },
  beforeCreate() {},
  created() {
    let beautyEffectConstants;
    if (this.initValue?.length) {
      beautyEffectConstants = TRTCXmagicFactory.getEffectConstant(customEffectConstant, this.initValue);
    } else {
      beautyEffectConstants = TRTCXmagicFactory.getEffectConstant(customEffectConstant);
    }
    this.beautyEffectConstants = Object.assign({}, this.beautyEffectConstants, beautyEffectConstants);
    this.activeName = this.beautyEffectConstants.beauty.label;
  },
  beforeMount() { },
  mounted() { },
  unmounted() { },
  beforeUnmount() { },
}
</script>
<style scoped>
.tui-beauty-panel {
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  position: relative;
}

.tui-form {
  position: absolute;
  top: -2rem;
  left: 0;
  width: 100%;
  height: 2rem;
  line-height: 2rem;
}

.tui-form-range {
  width: 80%;
  margin-left: 10%;
}

.tui-beauty-tabs {
  width: 100%;
  height: 100%;
}

.tui-beauty-tabs-header {
  height: 2rem;
  line-height: 2rem;
  overflow-x: auto;
  overflow-y: hidden;
  background-color: #2D323C;
}

.tui-tab-nav-button {
  margin: 0 0.25rem;
  padding: 0.0625rem 0.125rem;
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;

  &.is-active {
    padding-bottom: 0.375rem;
    color: #ffa500;
    box-shadow: 0 0.125rem 0 0 #ffa500;
  }
}

.tui-tab-nav-button:hover {
  color: ffa500;
}

.tui-beauty-tabs-panels {
  height: calc(100% - 2rem);
}

.tui-tab-panel {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.is-active {
  color: #ffa500;
}

.tui-beauty-property-list {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin: 0;
  padding-left: 0;
  list-style: none;
}

.tui-beauty-property-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 3rem;
  margin: 0.5rem 0.375rem 0 0.375rem;
  text-align: center;
  color: #ffffff;
  cursor: pointer;
}

.tui-beauty-property-item-backgound {
  width: 6rem;
}

.tui-beauty-property-item:hover img {
  outline: 0.1875rem solid #ffa500;
  
}

.tui-beauty-property-item.is-active {
  color: #ffa500;
}

.tui-beauty-property-item.is-active img{
  outline: 0.1875rem solid #ffa500;
  border-radius: 0.75rem;
}

.tui-beauty-property-image {
  width: 3rem;
  height: 3rem;
  border-radius: 0.5rem;
}

.tui-virtual-image {
  width: 6rem;
  height: 3rem;
  border-radius: 0.25rem;
}

.tui-beauty-label {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
}
</style>