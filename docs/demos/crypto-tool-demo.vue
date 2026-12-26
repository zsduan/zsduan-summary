<script setup lang="ts">
import { ref } from 'vue'
import { ACEdecrypt, ACEencrypt, MD5 } from '../../src/tools/crypto'

const text = ref('zs.duan 的个人总结')
const objectText = ref('{"name":"zsduan","age":18}')
const key = ref('abcdefgabcdefg12')
const encryptedText = ref('')
const encryptedObject = ref('')
const decryptStringInput = ref('')
const decryptObjectInput = ref('')
const plainString = ref('')
const plainObject = ref('')
const digest = ref('')
const objectDigest = ref('')
function encryptString() { encryptedText.value = ACEencrypt({ word: text.value, key: key.value }); decryptStringInput.value = encryptedText.value }
function encryptObject() {
  const parsed = JSON.parse(objectText.value) as Record<string, unknown>
  encryptedObject.value = ACEencrypt({ word: parsed, key: key.value })
  decryptObjectInput.value = encryptedObject.value
}
function decryptString() { plainString.value = String(ACEdecrypt({ word: decryptStringInput.value, key: key.value, type: 'string' })) }
function decryptObject() { plainObject.value = JSON.stringify(ACEdecrypt({ word: decryptObjectInput.value, key: key.value, type: 'object' }), null, 2) }
function hash() { digest.value = MD5(text.value); objectDigest.value = MD5({ word: JSON.parse(objectText.value) as Record<string, unknown> }) }

encryptString()
encryptObject()
decryptString()
decryptObject()
hash()
</script>

<template>
  <div class="crypto-tool-demo">
    <label>密钥（16 字符）<el-input v-model="key" maxlength="16" /></label>
    <section><h3>字符串加密</h3><el-input v-model="text" /><el-button @click="encryptString">ACEencrypt</el-button><pre>密文：{{ encryptedText }}
解密结果：{{ plainString }}</pre></section>
    <section><h3>对象加密</h3><el-input v-model="objectText" /><el-button @click="encryptObject">ACEencrypt 对象</el-button><pre>密文：{{ encryptedObject }}</pre></section>
    <section><h3>对称解密（字符串）</h3><el-input v-model="decryptStringInput" /><el-button @click="decryptString">ACEdecrypt string</el-button><pre>解密后：{{ plainString }}</pre></section>
    <section><h3>对称解密（对象）</h3><el-input v-model="decryptObjectInput" /><el-button @click="decryptObject">ACEdecrypt object</el-button><pre>解密后：{{ plainObject }}</pre></section>
    <section><h3>MD5 摘要</h3><el-input v-model="text" /><el-button @click="hash">计算字符串和对象 MD5</el-button><pre>字符串摘要：{{ digest }}
对象摘要：{{ objectDigest }}</pre></section>
  </div>
</template>

<style scoped>
.crypto-tool-demo { display: grid; gap: 18px; }
.crypto-tool-demo label,.crypto-tool-demo section { display: grid; gap: 8px; }
.crypto-tool-demo h3 { margin: 0; font-size: 15px; }
.crypto-tool-demo section { padding-top: 14px; border-top: 1px solid var(--el-border-color-lighter); }
.crypto-tool-demo section > .el-button { justify-self: start; }
.crypto-tool-demo pre { max-height: 150px; overflow: auto; margin: 0; padding: 10px; border-radius: 5px; background: var(--el-fill-color-light); white-space: pre-wrap; overflow-wrap: anywhere; font: 12px/1.55 ui-monospace, Consolas, monospace; }
</style>
