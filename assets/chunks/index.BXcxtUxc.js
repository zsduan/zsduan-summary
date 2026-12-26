import{z as o,o as a,aC as s,aD as i}from"./base.BQGjisLo.js";import{a0 as u,af as c,bk as d}from"./framework.DdfG218C.js";const r={prefix:Math.floor(Math.random()*1e4),current:0},I=Symbol("elIdInjection"),p=()=>u()?c(I,r):r,l=n=>{const e=p();!o&&e===r&&a("IdInjection",`Looks like you are using server rendering, you must provide a id provider to ensure the hydration process to be succeed
usage: app.provide(ID_INJECTION_KEY, {
  prefix: number,
  current: number,
})`);const t=s();return i(()=>d(n)||`${t.value}-id-${e.prefix}-${e.current++}`)};export{p as a,l as u};
