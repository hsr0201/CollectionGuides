## 覆盖报告

- 交付目录：`artifacts/ui-screenshots/20260428-1054/`
- 页面总数：4
- 已覆盖页面：4
- 状态总数（按本项目可识别的关键态）：12
- 已捕获状态：7
- 未覆盖状态：5

## 页面与状态覆盖矩阵

| 页面 | default | empty | has-data | popover-open / modal-open | dropdown-open | toggle-on/off | checkbox-checked/unchecked | form-invalid/form-valid | submit-disabled/enabled | success/error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 包车预订确认页新样式 | 已覆盖 | N/A | 已覆盖 | N/A | 部分（仅激活态） | N/A | N/A（只读展示） | N/A | N/A | N/A |
| 包车预订确认页向导控制态 | 已覆盖 | 已覆盖（常用向导空态） | N/A | N/A | N/A | N/A | N/A | N/A | N/A | N/A |
| 常用向导库 | 已覆盖 | N/A | 已覆盖 | N/A | 部分（仅激活态） | N/A | N/A | N/A | N/A | N/A |
| 向导响应中选向导页 | 已覆盖 | N/A | 已覆盖 | N/A（未出现确认弹层） | N/A | N/A | N/A | N/A | N/A | N/A |

## 调试态回放支持

- 本次未修改源码，未引入 `debugScreenshot=1` 调试态开关。
- 页面均使用现有真实交互可达状态截图。

## 可复现触发方式（Query示例）

- 当前无 query 驱动的调试态。
- 页面切换通过顶部导航按钮触发（非 query 参数）。

## 未覆盖项与原因

1. `modal-open`：点击“取消订单”未出现确认弹层，页面仅按钮激活态，推断需业务条件才会弹窗。
2. `dropdown-open`：原生选择框在当前浏览器自动化下未稳定展开选项层，仅记录焦点激活态。
3. `submit-disabled/enabled`：提交按钮在当前演示数据下未形成可切换禁用/启用状态。
4. `form-invalid/form-valid`：页面以展示态为主，缺少可触发校验错误的输入提交流程。
5. `success/error`：当前演示页面未提供可触发成功/错误反馈流。

## 建议补齐路径

1. 为四个页面增加 `debugScreenshot=1` + `debugState=` 开关，强制驱动弹层、校验态、提交态。
2. 为原生下拉框替换可控组件（或在调试模式下注入静态选项层）以稳定获取 `dropdown-open`。
3. 在演示环境增加模拟提交接口与错误注入，补齐 `success/error` 截图。
