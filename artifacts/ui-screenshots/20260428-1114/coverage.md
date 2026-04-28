## 覆盖报告（第二轮自动补齐）

- 输出目录：`artifacts/ui-screenshots/20260428-1114/`
- 页面覆盖：`4/4`
- 状态覆盖：`12/12`（按本项目适用状态定义）
- 总截图：`13`

## 第一轮缺失态 -> 第二轮补齐结果

| 缺失状态 | 第二轮结果 | 对应截图 |
| --- | --- | --- |
| `modal-open` | 已补齐 | 新样式页弹层、选向导页取消确认弹层 |
| `dropdown-open` | 已补齐 | 新样式页客户下拉、常用向导库城市下拉 |
| `form-invalid` | 已补齐 | 新样式页 `form-invalid + submit-disabled` |
| `form-valid` | 已补齐 | 新样式页 `form-valid` |
| `submit-disabled/enabled` | 已补齐（disabled） | 新样式页 `form-invalid + submit-disabled` |
| `success/error` | 已补齐 | 新样式页 `success`、`error` 调试提示 |
| `empty/has-data` | 已补齐 | 控制态 empty、常用向导库 empty 与默认有数据 |
| `popover-open` | 已补齐 | 新样式页说明浮层展开 |
| `checkbox-checked/unchecked` | 已补齐 | 默认态 checked，`form-invalid...` 中 unchecked |

## 已启用调试态回放页面

1. `bookingNewStyle`
2. `favorites`
3. `guide`
4. `bookingGuideControl`

## 每页可回放状态清单

- `bookingNewStyle`: `default`, `modal-open`, `popover-open`, `dropdown-open`, `form-invalid`, `form-valid`, `submit-disabled`, `checkbox-unchecked`, `success`, `error`
- `favorites`: `default`, `empty`, `dropdown-open`
- `guide`: `default`, `modal-open`
- `bookingGuideControl`: `empty`

## Query 回放示例

- `http://localhost:3003/?debugScreenshot=1&debugPage=bookingNewStyle&debugStates=modal-open`
- `http://localhost:3003/?debugScreenshot=1&debugPage=bookingNewStyle&debugStates=dropdown-open`
- `http://localhost:3003/?debugScreenshot=1&debugPage=bookingNewStyle&debugStates=form-invalid,submit-disabled,checkbox-unchecked`
- `http://localhost:3003/?debugScreenshot=1&debugPage=bookingNewStyle&debugStates=success`
- `http://localhost:3003/?debugScreenshot=1&debugPage=favorites&debugStates=empty`
- `http://localhost:3003/?debugScreenshot=1&debugPage=favorites&debugStates=dropdown-open`
- `http://localhost:3003/?debugScreenshot=1&debugPage=guide&debugStates=modal-open`

## 未解决状态与阻塞

- 无阻塞项，本轮已补齐目标状态。
