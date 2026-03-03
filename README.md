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
  - 加入 `React.memo` 去包裝 Child 元件
- 使用方式：App使用Parent，Parent使用Child
- 測試情境：
  1. 在App使用 counter 並實際去點擊觸發，觀察 rendered 狀況
  2. 把 counter 移動到Parent，觀察 rendered 狀況
  3. 更改 Child 元件，加入 Props 讓 Parent 傳入，觀察 rendered 狀況

#### 我觀察到了什麼？

- 查看前兩種測試情境，看到使用 `React.memo` 包裝後的 Child 元件已經不會再觸發渲染效果
- 如果單純傳入 `Object` ，則會讓包裝後的 Child 元件也觸發渲染效果

### Step 3：實做計畫裡的 Mini Demo

- 測試元件：LayerA / LayerB / LayerC / LayerD
  - LayerA 會建立好 `count`(Primitive) / `config`(Object) / `onReset`(Function)，然後透過 Props 傳遞
  - LayerB 接收 Props 後，顯示 `count` ，其餘繼續傳遞
  - LayerC 接收 Props 後，顯示 `config` ，傳遞 `onReset`
  - LayerD 接收 Props 後，把 `onReset` 綁定在 button 上，透過點擊事件觸發
- 使用方式：LayerA 嵌入 LayerB、LayerB 嵌入 LayerC、LayerC 嵌入 LayerD
- 實作目的：讓子元件不會觸發 re-render
- 觀測工具：**React DevTools Profiler**

#### 實作方式

1. 先加入 `React.memo`
  - 確保元件本身透過 `React.memo` 包裝成一個渲染優化的元件
  - 但看到這個例子可以得知，因為有傳入 Object 和 Function 的關係，現在的元件還是會觸發 re-render
2. 使用 `useMemo` / `useCallback`
  - 目的：確保 Object 和 Function 不會觸發 re-render
  - 除了 LayerA 裡面建立的 Object 和 Function 來包裝以外，其他層傳入的 Props 也會包裝起來
  - 測試後，可以確保單純拿到 Object 和 Function 的元件都不會觸發 re-render

### 額外測試

#### Q1：已經透過 `useMemo` / `useCallback` 包裝傳入的 Props 還有需要包裝嗎？

- 測試元件：LayerA / LayerB / LayerC (case2)
  - LayerA 為了觸發render，一樣在裡面建立 counter ，同時建立透過 `useMemo` / `useCallback` 包裝的 Object 和 Function，然後透過 Props 傳遞
  - LayerB 接收後使用 Object 去顯示，繼續傳遞 Function
  - LayerC 接收後使用 Function
- 使用方式：LayerA 嵌入 LayerB、LayerB 嵌入 LayerC
- 觀測工具：**React DevTools Profiler**

**測試結果**

- 在 Profiler 可以看到，透過點擊 counter 來觸發渲染後，LayerB 和 LayerC 都不會 re-render。
- 表示在傳入 Props 時，其實只要針對源頭使用 `useMemo` / `useCallback` 的處理就可以很好預防子元件的 re-render 了

#### Q2：關於 Composition Pattern (Children as Props)

- 起因：
  - 我在建立 Step1 情境時，使用的是把子元件當作 Props 傳入的寫法(slot)。
  - 觀察 Console 時發現沒有觸發 re-render
  - 代表在某些情境下有可能不使用 `useMemo` / `useCallback` 也可以避免觸發 re-render
- 目的：確認怎麼應用 slot 的情境來避免 re-render
- 測試元件：LayerA / LayerB / LayerC (case3)
  - LayerA 和 LayerB 增加為可以傳入 `{ children }` 的方式
  - LayerA 一樣建立 counter，但原本的 Object 和 Function 移動到 App，由 App 提供
  - LayerB 把原本可接收 Function 的 Props 去掉
- 使用方式：統一由 App 去組裝 LayerA / LayerB / LayerC
- 觀測工具：**React DevTools Profiler**

**測試結果**

- 從 Profiler 來看，這樣的結構也不會觸發子元件的 re-render
- LayerA / LayerB / LayerC 都沒有使用 `React.memo` 的包裝
- 在 App 裡面的 Object 和 Function 也沒有用到 `useMemo` / `useCallback`

### 額外觀察

#### 2. Primitive vs References Props


### 補充

#### 1. StrictMode

#### 2. React DevTools Profiler

#### 3. React.memo