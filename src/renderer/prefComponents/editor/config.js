import { ENCODING_NAME_MAP } from 'common/encoding'

export const tabSizeOptions = [{
  label: '1',
  value: 1
}, {
  label: '2',
  value: 2
}, {
  label: '3',
  value: 3
}, {
  label: '4',
  value: 4
}]

export const endOfLineOptions = [{
  label: '默认',
  value: 'default'
}, {
  label: '回车换行（CRLF）',
  value: 'crlf'
}, {
  label: '换行（LF）',
  value: 'lf'
}]

export const trimTrailingNewlineOptions = [{
  label: '移除所有结尾空行',
  value: 0
}, {
  label: '确保仅有一个结尾换行',
  value: 1
}, {
  label: '保持原文档风格',
  value: 2
}, {
  label: '不处理',
  value: 3
}]

export const textDirectionOptions = [{
  label: '从左到右',
  value: 'ltr'
}, {
  label: '从右到左',
  value: 'rtl'
}]

let defaultEncodingOptions = null
export const getDefaultEncodingOptions = () => {
  if (defaultEncodingOptions) {
    return defaultEncodingOptions
  }

  defaultEncodingOptions = []
  for (const [value, label] of Object.entries(ENCODING_NAME_MAP)) {
    defaultEncodingOptions.push({ label, value })
  }
  return defaultEncodingOptions
}
