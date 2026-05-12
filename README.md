# institution-ui

机构型角色前端原型，基于 `React 19 + Vite + TypeScript + TanStack Query + Zustand + Tailwind`。

## 目的

- 用高保真 UI 支撑业务会议讨论
- 通过页面与交互反推后端 API 需求
- 当前全部数据与登录均为本地 mock，不接入真实后端

## 启动

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 演示账号

- 用户名：`institution`
- 密码：`demo123`

## 当前页面

- `Dashboard`：机构总览、趋势、待核对事项
- `Agent 管理`：筛选、表格、编辑、状态切换
- `核对分析`：区域分布、异常列表、分析结论
- `API 反推`：基于当前 UI 直接整理出的接口草案
