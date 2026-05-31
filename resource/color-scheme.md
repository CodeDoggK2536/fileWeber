# StudyWeb Unified Color Scheme

> 来源：`public/theme.css` — 所有 HTML 文件通过 `@import url("/theme.css")` 统一引用。
> 切换方式：在 `<html>` 上设置 `data-theme="dark"` 或 `data-theme="light"`，JS 通过 `localStorage` 持久化。

---

## 1. 基础色调

| CSS 变量         | Light        | Dark         | 用途          |
| ---------------- | ------------ | ------------ | ------------- |
| `--bg`           | `#f5f5f5`    | `#15161a`    | 页面背景      |
| `--text`         | `#333`       | `#e0e0e0`    | 正文主色      |
| `--text-secondary` | `#777`     | `#888`       | 次要文字      |
| `--text-muted` / `--muted` | `#777` | `#888`     | 弱化文字      |
| `--border`       | `#e0e0e0`    | `#2a2c32`    | 边框线        |
| `--table-border` | `#e0e0e0`    | `#2a2c32`    | 表格边框      |
| `--accent`       | `#4a7ed4`    | `#5b8af7`    | 强调色（链接、标题、图标） |
| `--shadow`       | `rgba(0,0,0,0.05)` | `rgba(0,0,0,0.4)` | 卡片阴影 |

---

## 2. 卡片

| CSS 变量         | Light     | Dark        | 用途         |
| ---------------- | --------- | ----------- | ------------ |
| `--card`         | `#fff`    | `#1b1d21`   | 卡片背景     |
| `--card-bg`      | `#fff`    | `#1b1d21`   | 卡片背景     |
| `--bg-card`      | `#fff`    | `#1b1d21`   | 卡片背景     |

---

## 3. 代码块

| CSS 变量         | Light       | Dark         | 用途         |
| ---------------- | ----------- | ------------ | ------------ |
| `--code-bg`      | `#f0f0f5`   | `#1e2026`    | 代码背景     |
| `--bg-code`      | `#f0f0f5`   | `#1e2026`    | 代码背景     |
| `--pre-bg`       | `#f0f0f5`   | `#0e0f12`    | `<pre>` 背景 |
| `--code-text`    | `#2a6bb0`   | `#c0c0c0`    | 代码文字色   |
| `--text-code`    | `#2a6bb0`   | `#e07070`    | 行内代码色   |

---

## 4. 表格

| CSS 变量         | Light       | Dark         | 用途           |
| ---------------- | ----------- | ------------ | -------------- |
| `--th-bg`        | `#eeeef3`   | `#1b1d21`    | 表头背景       |
| `--bg-table-h`   | `#eeeef3`   | `#1b1d21`    | 表头背景       |
| `--tr-even`      | `#f7f7f7`   | `#141618`    | 偶数行背景     |
| `--table-stripe` | `#f7f7f7`   | `#141618`    | 斑马纹背景     |

---

## 5. 标签 / 徽章

| CSS 变量         | Light       | Dark         | 用途             |
| ---------------- | ----------- | ------------ | ---------------- |
| `--tag-bg`       | `#e0e6ef`   | `#222429`    | 通用标签背景     |
| `--tag-text`     | `#3a6aaa`   | `#7aaaef`    | 通用标签文字     |
| `--tag-color`    | `#3a6aaa`   | `#7aaaef`    | 通用标签文字     |
| `--badge-bg`     | `#e0e6ef`   | `#222429`    | 徽章背景         |
| `--badge-text`   | `#3a6aaa`   | `#7aaaef`    | 徽章文字         |

| 难度徽章         | Light       | Dark         |
| ---------------- | ----------- | ------------ |
| `--badge-easy-bg` | `#dff0df`  | `#1a2e1a`    |
| `--badge-mid-bg`  | `#f5edd6`  | `#2e2416`    |
| `--badge-hard-bg` | `#f5e0e0`  | `#2e1a1a`    |

| SQL 专题标签     | Light       | Dark         |
| ---------------- | ----------- | ------------ |
| `--tag-sql-bg`   | `#e0e6ef`   | `#1a202f`    |
| `--tag-func-bg`  | `#e8e0f0`   | `#221a2f`    |
| `--tag-key-bg`   | `#dff0df`   | `#1a2e1a`    |

---

## 6. 语义色

| CSS 变量      | Light      | Dark        | 用途                    |
| ------------- | ---------- | ----------- | ----------------------- |
| `--correct`   | `#2a8a4a`  | `#5aad7a`   | 正确/对勾/绿色          |
| `--wrong`     | `#c0392b`  | `#d06050`   | 错误/警告/红色          |
| `--green`     | `#2a8a4a`  | `#5aad7a`   | 通用绿色                |
| `--orange`    | `#b85a0e`  | `#d09040`   | 通用橙色                |
| `--red`       | `#c0392b`  | `#d06050`   | 通用红色                |
| `--purple`    | `#7a5295`  | `#9a7ab5`   | 通用紫色                |

---

## 7. 导航 / 工具栏

| CSS 变量           | Light       | Dark          | 用途             |
| ------------------ | ----------- | ------------- | ---------------- |
| `--nav-bg`         | `#eeeef3`   | `#1b1d21`     | 导航栏背景       |
| `--nav-text`       | `#333`      | `#e0e0e0`     | 导航栏文字       |
| `--nav-tag-bg`     | `#e0e6ef`   | `#222429`     | 导航标签背景     |
| `--nav-tag-hover`  | `#d0d6e2`   | `#303336`     | 导航标签悬停     |
| `--header-bg`      | `#eeeef3`   | `#1b1d21`     | 折叠卡片头部背景 |
| `--header-hover`   | `#e2e2ea`   | `#292a30`     | 卡片头部悬停     |
| `--toggle-bg`      | `#eeeef3`   | `#1b1d21`     | 主题切换按钮背景 |

---

## 8. 标题色

| CSS 变量       | Light      | Dark         | 用途             |
| -------------- | ---------- | ------------ | ---------------- |
| `--h1-color`   | `#333`     | `#e0e0e0`    | `<h1>` 文字色   |
| `--h2-text`    | `#333`     | `#e0e0e0`    | `<h2>` 文字色   |
| `--h2-bg`      | `#eeeef3`  | `#1b1d21`    | `<h2>` 背景色   |
| `--h3-color`   | `#4a7ed4`  | `#7aaaef`    | `<h3>` 文字色   |
| `--h4-color`    | `#555`    | `#aaa`       | `<h4>` 文字色   |
| `--heading-color` | `#333`  | `#e0e0e0`    | 通用标题色       |
| `--subheading-color` | `#555` | `#aaa`     | 副标题色         |

---

## 9. 功能区块色（key-point / warning / important / example）

| 区块        | CSS 变量          | Light         | Dark           | 左边框色                  |
| ----------- | ----------------- | ------------- | -------------- | ------------------------- |
| Key Point   | `--key-bg`        | `#f0f4fa`     | `#1a202f`      | `--key-border`: `#4a7ed4` / `#5b8af7` |
| Warning     | `--warn-bg`       | `#faf3e0`     | `#2e2416`      | `--warn-border`: `#c08820` / `#c08820` |
| Important   | `--imp-bg`        | `#f8e8e8`     | `#2e1a1a`      | `--imp-border`: `#c0392b` / `#d06050` |
| Example     | `--ex-bg`         | `#f0f7f7`     | `#1a242a`      | `--ex-border`: `#2a8a8a` / `#3a8a8a` |
| Highlight   | `--highlight`     | `rgba(74,126,212,0.07)` | `rgba(91,138,247,0.1)` | — |
| Note        | `--note-bg` / `--hl-bg` | `#faf3e0` | `#2e2416`    | — |

---

## 10. 问答 / 解析区（exam review）

| CSS 变量         | Light         | Dark           | 用途             |
| ---------------- | ------------- | -------------- | ---------------- |
| `--ans-bg`       | `#f0f4fa`     | `#1a202f`      | 答案区背景       |
| `--ans-border`   | `#c0d4ee`     | `#3a6aaa`      | 答案区边框       |
| `--ans-label`    | `#3a6aaa`     | `#7aaaef`      | "Answer" 标签色  |
| `--exp-bg`       | `#f0f7f7`     | `#1a242a`      | 解析区背景       |
| `--exp-border`   | `#4a7ed4`     | `#5b8af7`      | 解析区左边框     |
| `--q-bg`         | `#f7f7f7`     | `#141618`      | 问题区背景       |
| `--struct-bg`    | `#faf3e0`     | `#2e2416`      | 结构化问题背景   |
| `--struct-border`| `#c08820`     | `#c08820`      | 结构化问题边框   |
| `--multi-color`  | `#b85a0e`     | `#d09040`      | 多选题提示色     |

---

## 11. 其他

| CSS 变量               | Light       | Dark         | 用途               |
| ---------------------- | ----------- | ------------ | ------------------ |
| `--cn-color`           | `#b85a0e`   | `#d0a0a0`    | 中文注释色         |
| `--topic-accent`       | `#3a6aaa`   | `#7aaaef`    | 主题强调色         |
| `--legislation-color`  | `#b85a0e`   | `#d09040`    | 法律条文色         |
| `--schema-bg`          | `#f7f7f7`   | `#141618`    | 数据库结构图背景   |
| `--option-bg`          | `#f7f7f7`   | `#141618`    | 选项背景           |
| `--comp-bg`            | `#f7f7f7`   | `#141618`    | 对比区背景         |
| `--comp-border`        | `#e0e0e0`   | `#2a2c32`    | 对比区边框         |
| `--flow-bg`            | `#f7f7f7`   | `#141618`    | 流程图背景         |
| `--footer-border`      | `#e0e0e0`   | `#2a2c32`    | 页脚上边框         |
| `--accent-soft`        | `#f0f4fa`   | `#1a1b29`    | 柔和强调色背景     |

---

## 12. 快速参考：HTML 模板片段

```html
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Title</title>
  <style>
    @import url("/theme.css");

    /* 页面自己的样式写在后面 */
  </style>
</head>
<body>

  <!-- 内容 -->

  <!-- 主题切换按钮 -->
  <button class="theme-toggle" id="themeBtn">&#9788;</button>

  <!-- 主题切换 JS -->
  <script>
    (function() {
      var btn = document.getElementById('themeBtn');
      var root = document.documentElement;
      var saved = localStorage.getItem('theme');
      if (saved) { root.setAttribute('data-theme', saved); }
      btn.textContent = (root.getAttribute('data-theme') === 'dark') ? '\u2600' : '\u263D';

      btn.addEventListener('click', function() {
        var current = root.getAttribute('data-theme');
        var next = (current === 'dark') ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        btn.textContent = (next === 'dark') ? '\u2600' : '\u263D';
      });
    })();
  </script>
</body>
</html>
```

### 常用功能区块 CSS（可直接复用）

```css
.card { background: var(--card-bg); border-radius: 10px; box-shadow: 0 2px 10px var(--shadow); padding: 25px; margin-bottom: 20px; }
.key-point { background: var(--key-bg); border-left: 4px solid var(--key-border); padding: 12px 18px; margin: 10px 0; border-radius: 0 8px 8px 0; }
.warning { background: var(--warn-bg); border-left: 4px solid var(--warn-border); padding: 12px 18px; margin: 10px 0; border-radius: 0 8px 8px 0; }
.important { background: var(--imp-bg); border-left: 4px solid var(--imp-border); padding: 12px 18px; margin: 10px 0; border-radius: 0 8px 8px 0; }
.example { background: var(--ex-bg); border-left: 4px solid var(--ex-border); padding: 12px 18px; margin: 10px 0; border-radius: 0 8px 8px 0; }
.highlight { background: var(--hl-bg); padding: 2px 6px; border-radius: 3px; }
.cn { color: var(--cn-color); font-size: 0.9em; }
.code-block { background: var(--code-bg); color: var(--code-text); padding: 15px; border-radius: 6px; font-family: 'Consolas', monospace; margin: 10px 0; overflow-x: auto; }
.comparison { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
.tag { display: inline-block; background: var(--tag-bg); color: var(--tag-color); padding: 2px 8px; border-radius: 4px; font-size: 0.85em; }
```
