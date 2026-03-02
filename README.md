# Vue vs React 開發模式對照手冊

## 主題：re-render 機制

### Step 1：知道React什麼時候會re-render

- 測試元件：Parent / Child
  - 元件裡面只放入簡單可辨識敘述，以及外框顏色區分
  - 放入 `console.log(XXX rendered)` 以便觀察
- 使用方式：App使用Parent，Parent使用Child
- 測試情境：
  1. 在App使用 counter 並實際去點擊觸發，觀察 rendered 狀況
  2. 把 counter 移動到Parent，觀察 rendered 狀況
  3. 不使用 counter ，改成別的 state 並改變它，觀察 rendered 狀況

#### 我觀察到了什麼？

- 建立好測試環境1後，我去點擊counter並查看檢查工具，看到這三個元件都會再渲染一次
- 改使用測試環境2後，變成是 Parent 和 Child 這兩個觸發渲染
- 透過這樣觀察後，可以得知父元件有相關變動時，在裡面有使用到的子元件全部都會觸發重新渲染

### Step 2：引入 React.memo，看看他擋住了什麼

- 測試元件：Child
- 

### 觀察：效能優化方式

#### 1. composition pattern
又稱「children as props」

### 補充

#### 1. StrictMode

#### 2. React DevTools Profiler