<template>
  <div class="pref-cb-legal-notices">
    <el-checkbox v-model="uploaderService.agreedToLegalNotices"></el-checkbox>
    <span>
      使用 {{ uploaderService.name }} 即表示你同意该服务的
      <span class="link" @click="openUrl(uploaderService.privacyUrl)">隐私声明</span>
      与
      <span class="link" @click="openUrl(uploaderService.tosUrl)">服务条款</span>。
      <span v-if="!uploaderService.isGdprCompliant">该服务因 GDPR 限制，可能无法在欧洲地区使用。</span>
    </span>
  </div>
</template>

<script>
import { shell } from 'electron'

export default {
  data () {
    return {}
  },
  props: {
    uploaderService: Object
  },
  methods: {
    openUrl (link) {
      if (link) {
        shell.openExternal(link)
      }
    }
  }
}
</script>

<style>
.pref-cb-legal-notices {
  border: 1px solid transparent;
  padding: 3px 5px;
  & .el-checkbox {
    margin-right: 0;
  }
}
</style>
