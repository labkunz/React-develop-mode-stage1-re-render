# Vue vs React 開發模式對照手冊

## 主題：re-render 機制

### Step 1：知道React什麼時候會re-render

- 測試元件：Parent / Child
  - 元件裡面只放入簡單可辨識敘述，以及外框顏色區分
  - 放入 `console.log(XXX rendered)` 以便觀察
- 使用方式：App使用Parent，Parent使用Child
- 測試情境：
  1. 在App使用 counter 並實際去點擊觸發，觀察 rendered 狀況

      counter點擊觸發前：
      ![counter點擊觸發前](./image/step1/stage1-subject2-step1-part1-prepare.png)

      counter點擊觸發後：
      ![counter點擊觸發後](./image/step1/stage1-subject2-step1-part1-watch.png)
  2. 把 counter 移動到Parent，觀察 rendered 狀況

      counter點擊觸發前：
      ![counter點擊觸發前](./image/step1/stage1-subject2-step1-part2-prepare.png)

      counter點擊觸發後：
      ![counter點擊觸發後](./image/step1/stage1-subject2-step1-part2-watch.png)
  3. 不使用 counter ，改成別的 state 並改變它，觀察 rendered 狀況

      counter點擊觸發前：
      ![counter點擊觸發前](./image/step1/stage1-subject2-step1-part3-prepare.png)

      counter點擊觸發後：
      ![counter點擊觸發後](./image/step1/stage1-subject2-step1-part3-watch.png)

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
- 如果單純傳入 Object ，則會讓包裝後的 Child 元件也觸發渲染效果

#### 為什麼？

1. 經由 `React.memo` 包裝後的元件會避免在傳入的 Props 沒有任何改變時，還會觸發 re-render
2. Object 在 JavaScript 的機制下，只要讀取到關於 Object 設值的地方，都會重新賦予記憶體位置
3. 就算是兩個相同內容的 Function 或 Object，因變數被賦予的是「記憶體位置」，所以在做兩者是否相同的判斷上，JavaScript 會回傳 false
4. 所以 `React.memo` 包裝後的元件，Props 直接使用 Object 傳入時，關於 Props 就會被認定是有變化的，因此觸發 re-render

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
  - LayerB / LayerC 都有使用 `React.memo` 去包裝
  - LayerB 接收後使用 Object 去顯示，繼續傳遞 Function
  - LayerC 接收後使用 Function
- 使用方式：LayerA 嵌入 LayerB、LayerB 嵌入 LayerC
- 觀測工具：**React DevTools Profiler**

**測試結果**

- 在 Profiler 可以看到，透過點擊 counter 來觸發渲染後，LayerB 和 LayerC 都不會 re-render。
- 表示在傳入 Props 時，其實只要針對源頭使用 `useMemo` / `useCallback` 的處理就可以很好預防子元件的 re-render 了

#### Q1-1：延伸Q1情境，去除掉 React.memo ，那一樣可以避免 re-render 嗎？

- 起因：
  - 發現Q1的測試程式碼，沒有把 `React.memo` 去掉
  - 為了確認是不是一定要使用 `React.memo` + `useMemo` / `useCallback` ，所以來測試這個情境
- 測試元件：LayerA / LayerB / LayerC (case2.1)
  - LayerA 保持原樣
  - LayerB 與 LayerC 中的 `React.memo` 去掉
- 使用方式：LayerA 嵌入 LayerB、LayerB 嵌入 LayerC
- 觀測工具：**React DevTools Profiler**

**測試結果**

- 查看 Profiler 的結果，發現觸發 re-render了
- 那這個結果說明：
  - 如果一個元件，觸發重新渲染，則裡面使用的其他元件，也一定也會觸發重新渲染
  - 就算使用 `useMemo` / `useCallback` ，相同元件結構的狀況下沒有經過 `React.memo` 的包裝都無法防止 re-render
  - 也就是說：在結構無法改變的情況下，要防止 re-render 一定需要先使用 `React.memo` 進行包裝，再來確認 Props 性質來配合使用 `useMemo` / `useCallback`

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
- 表示透過元件結構的切換，是有可能既防止 re-render 的情況，也可以避免付出使用 `React.memo` / `useMemo` / `useCallback` 的代價

#### Q3：關於 Primitive vs References Props

- 起因：
  - 實作 Step2 時，我把 Object 使用解構賦值(Destructuring Assignment)的寫法來傳入元件
  - 在已經使用 `React.memo` 的情況下，不會觸發 re-render
  - 表示透過不同寫法，或許可以避免意外的 re-render 情況
- 目的：確認目前已知的 JavaScript 語法是否能避免掉因 Object 和 Function 造成的 re-render
- 測試元件：LayerA / LayerB / LayerC / LayerD (case4)
  - LayerB / LayerC / LayerD 都有使用 `React.memo`
  - LayerA 會傳入未經 `useMemo` 和 `useCallback` 包裝的 Object 和 Function
  - LayerC 只單純作為中間層，繼續傳遞 Object 和 Function
  - LayerB 只接收 Object
  - LayerD 只接收 Function
- 使用方式：LayerA 嵌入 LayerC、LayerC 嵌入 LayerB 和 LayerD
- 觀測工具：**React DevTools Profiler**

**測試過程**

- 前提：Object 透過解構賦值的方式，傳入已使用 `React.memo` 包裝後的元件，不會觸發 re-render
- 測試資料：

  ```javascript
  const data = {
    fistname: 'Kent',
    lastname: 'Chen',
    index: 583,
  }
  ```
**解釋**
> 可以看到我使用的 Object 裡面個別的資料都是 Primitive 性質。  
> 透過解構賦值，可以把 Object 拆解成各自獨立的 Props。  
> 在各自獨立的 Props 都是 Primitive 的狀況下，`React.memo` 可以判斷出 Props 沒有變化，自然也不會觸發 re-render

**猜想：是不是把 Function 放進去新的 Object，然後一樣透過解構賦值的方式去傳入 Props，也可以不觸發 re-render ？**

- 結果：Function 無法避免，依舊會觸發 re-render
- 搜集資料：
  1. 查看 `useCallback` 的實作方式  
    > 如果 `useCallback` 可以防止因 Function 觸發的 re-render，表示實作時一定有做到些什麼。  
    > 可以從這個角度去查看有沒有可以透過 JavaScript 語法直接避免 re-render 的機會。
  2. 確認 JavaScript Function 的性質
    > Function 本身就是物件。  
    > 物件的執行方式：只要執行到關於 Object 或是 Function，都會做一件事-重新分配記憶體，指派到這個 Object 或 Function

  總合以上結果來看：大概可以得到兩個概念
  1. 表示 Function 本身無法避免 re-render
  2. 就算 Object 可以透過解構賦值去避免，也僅限於 Primitive 性質的變數(ex: `string`, `number`, `boolean`)
  3. 呈上，如果 Object 裡面還有另一個 Object 或是 Function，這些屬於 References 的變數就算解構，也依舊會觸發 re-render
- 重新猜想：
  - 如果 Function 無法避免，可能要回到 Composition Pattern 的概念去嘗試
  - 實際做法是把該 Function 移到更上層(該例是需要移動到App)，讓 Function 只需要經過初次建立的渲染後可以直接使用
- 重新測試結果：確實可以避免掉子元件(LayerD)的 re-render 

**小結：**
> 1. 雖然可以成功避免，但也表示無法使用到子元件裡面的 state 和 prop  
> 2. 如果該 Function 是需要使用 state 和 prop，那還是只能依靠 `React.memo` + `useCallback` 去避免 re-render  

### 補充

#### 1. StrictMode
React提供的元件，在開發模式下會額外渲染一次，來先檢查元件是否可能會出現bug

#### 2. React DevTools Profiler
官方提供的檢查工具，可以查看畫面上有哪些元件，也可以查看每個元件發生渲染的狀況。

#### 3. React.memo
React提供的 Function，幫助你把元件額外包裝，來避面可能的 re-render

### 相關文章

**About Composition Pattern (Children as Props)**
- [The mystery of React Element, children, parents and re-renders](https://www.developerway.com/posts/react-elements-children-parents)
- [React re-renders guide: everything, all at once](https://www.developerway.com/posts/react-re-renders-guide)

**About Function**
- [MDN — Function (Global Objects)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function)
- [MDN — Memory Management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
- [MDN — Glossary: Function](https://developer.mozilla.org/en-US/docs/Glossary/Function)