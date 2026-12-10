<template>
  <el-dialog
      v-model="visible"
      :title="$t('donate')"
      class="donate-dialog"
      align-center
      append-to-body
  >
    <div class="donate-body">
      <div class="donate-desc">{{ $t('donateDesc') }}</div>
      <div v-if="qrcodeUrl" class="donate-qrcode">
        <el-image
            class="donate-qrcode-img"
            :src="qrcodeUrl"
            :preview-src-list="[qrcodeUrl]"
            fit="contain"
        />
        <div class="donate-tip">{{ $t('donateScanTip') }}</div>
      </div>
      <div v-if="address" class="donate-address">
        <div class="donate-address-title">
          <span>{{ $t('donateAddressTip') }}</span>
          <el-tag v-if="network" size="small" type="warning">{{ network }}</el-tag>
        </div>
        <div class="donate-address-text" @click="copyAddress">{{ address }}</div>
        <el-button size="small" type="primary" plain @click="copyAddress">
          <Icon icon="solar:copy-linear" width="16" height="16" style="margin-right: 5px"/>
          {{ $t('donateCopyAddress') }}
        </el-button>
        <div v-if="network" class="donate-network-warning">
          {{ $t('donateNetworkWarning', {network}) }}
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import {computed, ref} from "vue";
import {useSettingStore} from "@/store/setting.js";
import {cvtR2Url} from "@/utils/convert.js";
import {Icon} from "@iconify/vue";
import {useI18n} from "vue-i18n";

const {t} = useI18n();
const settingStore = useSettingStore();
const visible = ref(false)

const qrcodeUrl = computed(() => cvtR2Url(settingStore.settings.donateQrcode))
const address = computed(() => settingStore.settings.donateAddress || '')
const network = computed(() => settingStore.settings.donateNetwork || '')

function open() {
  visible.value = true
}

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(address.value);
    ElMessage({
      message: t('copySuccessMsg'),
      type: 'success',
      plain: true,
    })
  } catch (err) {
    console.error(`${t('copyFailMsg')}:`, err);
    ElMessage({
      message: t('copyFailMsg'),
      type: 'error',
      plain: true,
    })
  }
}

defineExpose({open})
</script>

<style lang="scss" scoped>
.donate-body {
  display: flex;
  flex-direction: column;
  align-items: center;

  .donate-desc {
    font-size: 13px;
    color: var(--el-text-color-secondary);
    text-align: center;
    margin-bottom: 15px;
  }

  .donate-qrcode {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 15px;

    .donate-qrcode-img {
      width: 200px;
      height: 200px;
      border-radius: 6px;
      border: 1px solid var(--light-border);
      background: #fff;
    }
  }

  .donate-tip {
    font-size: 12px;
    color: var(--el-text-color-secondary);
    margin-top: 8px;
  }

  .donate-address {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    .donate-address-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      margin-bottom: 8px;
    }

    .donate-address-text {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 6px;
      border: 1px solid var(--light-border);
      background: var(--el-fill-color-light);
      font-family: monospace;
      font-size: 13px;
      word-break: break-all;
      text-align: center;
      cursor: pointer;
      margin-bottom: 10px;
    }

    .donate-network-warning {
      font-size: 12px;
      color: var(--el-color-warning);
      text-align: center;
      margin-top: 10px;
    }
  }
}
</style>

<style lang="scss">
.donate-dialog.el-dialog {
  width: 360px !important;
  @media (max-width: 400px) {
    width: calc(100% - 40px) !important;
    margin-right: 20px !important;
    margin-left: 20px !important;
  }
}
</style>
