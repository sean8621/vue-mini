# Vue Mini

一个精简版的 Vue.js 实现，专注于核心响应式系统的学习和实现。

## 项目介绍

Vue Mini 是一个教学项目，旨在通过实现 Vue.js 的核心功能来深入理解其工作原理。该项目主要实现了 Vue 的响应式系统，包括：

- 响应式数据 (reactive)
- 副作用函数 (effect)
- 计算属性 (computed)
- 响应式引用 (ref)

## 项目结构

```
packages/
└── reactivity/     # 响应式系统核心实现
```

### reactivity 包

该包实现了 Vue 的响应式系统核心功能：

- [reactive.ts](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/reactive.ts): 提供 [reactive](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/index.ts#L2-L2) 和 [shallowReactive](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/reactive.ts#L15-L17) 函数
- [effect.ts](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/effect.ts): 实现副作用函数和依赖追踪
- [computed.ts](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/computed.ts): 计算属性的实现
- [ref.ts](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/ref.ts): 响应式引用的实现
- [baseHandlers.ts](file:///f%3A/%E5%89%8D%E7%AB%AF%E5%AD%A6%E4%B9%A0/vue-mini/packages/reactivity/src/baseHandlers.ts): 基本的 Proxy 处理器

## 安装和使用

```bash
# 安装依赖
pnpm install

# 运行测试
pnpm test
```

## 学习目的

该项目主要用于学习和理解：

1. Vue.js 响应式系统的实现原理
2. Proxy 和 Reflect 的实际应用
3. 依赖收集和触发更新的机制
4. 响应式数据与副作用函数的关系

## 许可证

ISC