<script setup lang="ts">
import CryptoToolDemo from '../demos/crypto-tool-demo.vue'
</script>

# 加密、解密与 MD5

包含字符串加密、对象加密、字符串解密、对象解密和 MD5 摘要五种常用方法。页面中的输入和结果会立即显示，可修改内容和密钥后重新运行。

## 效果展示

<DemoBlock>
<CryptoToolDemo />
<template #source>

```ts
import { ACEencrypt, ACEdecrypt, MD5 } from 'dzs-ui/tools/crypto'

// 字符串加密与解密
const encryptedText = ACEencrypt({ word: 'zs.duan 的个人总结', key: 'abcdefgabcdefg12' })
const plainText = ACEdecrypt({ word: encryptedText, type: 'string', key: 'abcdefgabcdefg12' })

// 对象加密与解密
const encryptedObject = ACEencrypt({ word: { name: 'zsduan', age: 18 }, key: 'abcdefgabcdefg12' })
const plainObject = ACEdecrypt({ word: encryptedObject, type: 'object', key: 'abcdefgabcdefg12' })

// MD5
const digest = MD5('zs.duan 的个人总结')
const objectDigest = MD5({ name: 'zsduan', age: 18 })
```

</template>
</DemoBlock>

## 字符串加密 ACEencrypt

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| word | 待加密字符串；也可直接把字符串作为函数参数 | 必填 |
| key | AES 密钥 | 内置兼容密钥；建议显式传 16 字符 |
| success | 加密成功回调，参数为密文 | — |
| fail | 错误回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| encrypted | `string` | Base64 编码的 AES-ECB/PKCS7 密文 |

## 对象加密 ACEencrypt

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| word | 待加密对象；加密前会 JSON.stringify | 必填 |
| key | AES 密钥 | 内置兼容密钥；建议显式传 16 字符 |
| success | 加密成功回调，参数为密文 | — |
| fail | 错误回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| encrypted | `string` | 对象 JSON 序列化后生成的 AES 密文 |

## 字符串解密 ACEdecrypt

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| word | ACEencrypt 生成的密文；也可直接把密文作为函数参数 | 必填 |
| key | 加密时使用的同一个 AES 密钥 | 内置兼容密钥 |
| type | 解密结果形式 | `string`、`object`；默认 `string` |
| success / fail | 成功或失败回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| plainText | `string` | 解密后的字符串 |

## 对象解密 ACEdecrypt

| 参数 | 说明 | 默认值 / 可选值 |
| --- | --- | --- |
| word | 对象加密生成的密文 | 必填 |
| key | 加密时使用的同一个 AES 密钥 | 内置兼容密钥 |
| type | 必须设为对象解析模式 | `string`、`object`；使用 `object` |
| success / fail | 成功或失败回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| plainObject | `unknown` | JSON.parse 得到的对象；调用方可按实际结构断言类型 |

## MD5

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| word | 待计算摘要的字符串或对象；对象会先 JSON.stringify | 必填 |
| success | 完成回调，参数为摘要字符串 | — |
| fail | 错误回调 | — |

### 返回值

| 名称 | 数据类型 | 说明 |
| --- | --- | --- |
| digest | `string` | 32 位小写十六进制摘要 |

AES-ECB/PKCS7 为旧数据格式兼容保留；新功能应使用带认证的现代加密方案。MD5 适合校验或兼容用途，不应用于密码存储。
