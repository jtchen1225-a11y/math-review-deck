/* 澳門四校聯考數學模擬卷 Mock V · 正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock V 正卷",
    year: "Mock V",
    paper: "正卷",
    title: "澳門四校聯考 數學模擬卷 Mock V 正卷",
    color: "#4f46e5",
    sections: ["選擇題 1~15 題", "解答題 16~20 題"],
    slides: [
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合運算 · 差集與元素個數",
        "score": "4分",
        "q": "集合 $A = \\{1, 2, 3, 4, 6, 12\\}$，$B = \\{2, 3\\}$，則 $A \\setminus B$ 有多少個元素？",
        "options": [
          "A. $2$",
          "B. $4$",
          "C. $3$",
          "D. $5$",
          "E. $6$"
        ],
        "knowledge": {
          "formulas": [
            "A \\setminus B = \\{x \\mid x \\in A \\text{ 且 } x \\notin B\\}",
            "B \\subseteq A \\implies |A \\setminus B| = |A| - |B|"
          ],
          "points": [
            "<b>差集定義</b>：$A \\setminus B$ 表示從集合 $A$ 中刪去所有同時屬於 $B$ 的元素。",
            "<b>子集差集公式</b>：由於 $B \\subseteq A$，直接以 $|A| - |B| = 6 - 2 = 4$ 得出元素個數。"
          ],
          "pitfall": "切勿把差集 $A \\setminus B$ 誤解為交集 $A \\cap B$（元素個數 $2$）或直接數錯集合 $A$ 的元素個數！"
        },
        "solution": {
          "thinking": "從集合 $A$ 中刪去集合 $B$ 的元素 $2, 3$，直接列出差集並計數。",
          "steps": [
            "集合 $A = \\{1, 2, 3, 4, 6, 12\\}$ 中屬於 $B = \\{2, 3\\}$ 的元素為 $2$ 與 $3$。",
            "刪去這兩個元素後，得差集 $A \\setminus B = \\{1, 4, 6, 12\\}$。",
            "因此 $A \\setminus B$ 共有 $4$ 個元素。"
          ],
          "ans": "B",
          "quickTip": "$B$ 完全包含於 $A$，直接 $6 - 2 = 4$，秒選 B！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "一元二次方程 · 韋達定理（兩根之和）",
        "score": "4分",
        "q": "一首一二次方程的兩根之和為 $5$，其中一根為 $1$，則另一根為 $(\\quad)$。",
        "options": [
          "A. $5$",
          "B. $-4$",
          "C. $6$",
          "D. $4$",
          "E. $\\frac{1}{5}$"
        ],
        "knowledge": {
          "formulas": [
            "x_1 + x_2 = -\\frac{b}{a}"
          ],
          "points": [
            "<b>首一二次方程</b>：即二次項係數為 $1$ 的方程 $x^2 + bx + c = 0$，兩根之和滿足 $x_1 + x_2 = -b$。",
            "<b>已知和求另一根</b>：已知 $x_1 + x_2 = 5$ 與 $x_1 = 1$，直接相減即得另一根。"
          ],
          "pitfall": "注意題目給的是「兩根之和為 $5$」而非「兩根之積為 $5$」，不要誤選 $5$ 或 $\\frac{1}{5}$！"
        },
        "solution": {
          "thinking": "設兩根為 $x_1, x_2$，代入 $x_1 + x_2 = 5$ 與 $x_1 = 1$ 即可求出 $x_2$。",
          "steps": [
            "設方程兩根為 $x_1, x_2$，由題意知 $x_1 + x_2 = 5$ 且 $x_1 = 1$。",
            "代入得另一根為 $x_2 = 5 - 1 = 4$。"
          ],
          "ans": "D",
          "quickTip": "「兩根之和減去已知根」：$5 - 1 = 4$，秒選 D！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "立體幾何 · 球的表面積",
        "score": "4分",
        "q": "直徑為 $4$ 的球，其表面積為 $(\\quad)$。",
        "options": [
          "A. $16\\pi$",
          "B. $4\\pi$",
          "C. $8\\pi$",
          "D. $32\\pi$",
          "E. $64\\pi$"
        ],
        "knowledge": {
          "formulas": [
            "S_{\\text{球}} = 4\\pi r^2 = \\pi d^2",
            "V_{\\text{球}} = \\frac{4}{3}\\pi r^3"
          ],
          "points": [
            "<b>直徑與半徑換算</b>：題目給的是直徑 $d = 4$，必須先除以 $2$ 得到半徑 $r = 2$。",
            "<b>直徑版公式</b>：球表面積可直接記作 $S = \\pi d^2 = \\pi \\cdot 4^2 = 16\\pi$，更快更不易出錯。"
          ],
          "pitfall": "高頻陷阱！切勿把直徑 $4$ 直接當成半徑 $r$ 代入 $4\\pi r^2$ 而誤算出 $64\\pi$（選項 E）！"
        },
        "solution": {
          "thinking": "先由直徑求得球半徑 $r$，再代入球表面積公式 $S = 4\\pi r^2$。",
          "steps": [
            "球的直徑為 $4$，故半徑為 $r = \\frac{4}{2} = 2$。",
            "代入球表面積公式：$S = 4\\pi r^2 = 4\\pi \\cdot 2^2 = 16\\pi$。"
          ],
          "ans": "A",
          "quickTip": "球表面積等於 $\\pi d^2 = 16\\pi$，直接避開直徑/半徑陷阱，秒選 A！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "代數恆等變形 · 立方差公式與分數指數",
        "score": "4分",
        "q": "$a > 0, a \\ne 1$，則 $\\dfrac{a^{3/2} - 1}{\\sqrt{a} - 1} - \\sqrt{a} = (\\quad)$。",
        "options": [
          "A. $a - 1$",
          "B. $a + \\sqrt{a} + 1$",
          "C. $a + 1$",
          "D. $a$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "t^3 - 1 = (t - 1)(t^2 + t + 1)",
            "a^{3/2} = (\\sqrt{a})^3"
          ],
          "points": [
            "<b>換元簡化結構</b>：令 $t = \\sqrt{a}$（$t > 0, t \\ne 1$），立即看清分子為 $t^3 - 1$、分母為 $t - 1$。",
            "<b>約分前確認分母非零</b>：題設 $a \\ne 1$ 保證 $t - 1 \\ne 0$，可安全約去公因式。"
          ],
          "pitfall": "展開立方差公式後別忘記最後還要減去題末的 $\\sqrt{a}$，否則會誤選 B！"
        },
        "solution": {
          "thinking": "令 $t = \\sqrt{a}$，利用立方差公式因式分解並約分，再減去 $t$。",
          "steps": [
            "令 $t = \\sqrt{a}$，因 $a > 0$ 且 $a \\ne 1$，故 $t > 0$ 且 $t \\ne 1$，且 $a^{3/2} = t^3$、$a = t^2$。",
            "原式化為：$$\\frac{t^3 - 1}{t - 1} - t = \\frac{(t - 1)(t^2 + t + 1)}{t - 1} - t = (t^2 + t + 1) - t = t^2 + 1$$",
            "還原 $t^2 = a$，得結果為 $a + 1$。"
          ],
          "ans": "C",
          "quickTip": "特值秒驗：取 $a = 4$（$\\sqrt{a} = 2$），原式 $= \\frac{8 - 1}{2 - 1} - 2 = 5 = 4 + 1$，只有 C 符合！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "對數運算 · 換底公式與商的對數",
        "score": "4分",
        "q": "若 $\\log_3 x = 2\\log_3 y$，其中 $x, y > 0$，則 $\\log_9\\left(\\dfrac{x}{y}\\right)$ 恆等於 $(\\quad)$。",
        "options": [
          "A. $\\log_3 y$",
          "B. $2\\log_3 y$",
          "C. $\\frac{1}{2}$",
          "D. $\\log_3 x$",
          "E. $\\frac{1}{2}\\log_3 y$"
        ],
        "knowledge": {
          "formulas": [
            "\\log_{a^k} M = \\frac{1}{k}\\log_a M",
            "\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y"
          ],
          "points": [
            "<b>底數冪次外提公式</b>：$\\log_9 M = \\log_{3^2} M = \\frac{1}{2}\\log_3 M$，底數的指數提到外面變倒數！",
            "<b>直接代換最簡潔</b>：由 $\\log_3 x = 2\\log_3 y$ 得 $x = y^2$，故 $\\frac{x}{y} = y$，瞬間化簡！"
          ],
          "pitfall": "底數從 $3$ 變成 $9 = 3^2$ 時，係數是乘以 $\\frac{1}{2}$ 而非乘以 $2$，切勿誤選 A 或 B！"
        },
        "solution": {
          "thinking": "由已知對數等式求出 $\\frac{x}{y} = y$（或 $\\log_3\\frac{x}{y} = \\log_3 y$），再用換底公式把底數 $9$ 改為 $3$。",
          "steps": [
            "由 $\\log_3 x = 2\\log_3 y = \\log_3(y^2)$ 及 $x, y > 0$，得 $x = y^2$，故 $\\frac{x}{y} = y$。",
            "代入所求式並利用換底公式 $\\log_9 M = \\frac{\\log_3 M}{\\log_3 9} = \\frac{1}{2}\\log_3 M$：",
            "$$\\log_9\\left(\\frac{x}{y}\\right) = \\log_9 y = \\frac{1}{2}\\log_3 y$$"
          ],
          "ans": "E",
          "quickTip": "特值驗證：取 $y = 3, x = 9$，則 $\\log_9(9/3) = \\log_9 3 = \\frac{1}{2}$，對照選項 E：$\\frac{1}{2}\\log_3 3 = \\frac{1}{2}$，精準命中！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "不等式 · 絕對值不等式與區間挖點",
        "score": "4分",
        "q": "不等式 $|x - 3| \\le 2$ 中，另須 $x \\ne 2$，解集為 $(\\quad)$。",
        "options": [
          "A. $[1, 5]$",
          "B. $[1, 2) \\cup (2, 5]$",
          "C. $[1, 2] \\cup [2, 5]$",
          "D. $(1, 2) \\cup (2, 5)$",
          "E. $[2, 5]$"
        ],
        "knowledge": {
          "formulas": [
            "|x - c| \\le r \\iff c - r \\le x \\le c + r"
          ],
          "points": [
            "<b>絕對值幾何意義</b>：$|x - 3| \\le 2$ 表示數線上到點 $3$ 距離不超過 $2$ 的所有點，即閉區間 $[1, 5]$。",
            "<b>區間挖點寫法</b>：從 $[1, 5]$ 扣去單點 $2$，在 $2$ 的兩側皆改用開括號，寫成 $[1, 2) \\cup (2, 5]$。"
          ],
          "pitfall": "選項 C 的 $[1, 2] \\cup [2, 5]$ 實際上仍包含 $x = 2$（等同於 $[1, 5]$）；選項 D 則誤把端點 $1$ 和 $5$ 也挖掉了！"
        },
        "solution": {
          "thinking": "先解絕對值不等式得出閉區間，再將 $x = 2$ 從區間中移除。",
          "steps": [
            "解 $|x - 3| \\le 2$：$-2 \\le x - 3 \\le 2$。",
            "各項同加 $3$，得 $1 \\le x \\le 5$，即區間 $[1, 5]$。",
            "結合附加條件 $x \\ne 2$，從 $[1, 5]$ 中刪去點 $2$，得解集 $[1, 2) \\cup (2, 5]$。"
          ],
          "ans": "B",
          "quickTip": "端點 $1, 5$ 可取用方括號，中間挖掉 $2$ 兩邊用圓括號，一眼鎖定 B！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "排列組合 · 不同物分組與正難則反",
        "score": "4分",
        "q": "五本不同書分給甲、乙，每人至少一本；每本書恰給一人。共有多少種分法？",
        "options": [
          "A. $32$",
          "B. $25$",
          "C. $20$",
          "D. $30$",
          "E. $10$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{總分法} = 2^5 - 2 = 30"
          ],
          "points": [
            "<b>乘法原理（以書選對象）</b>：每本不同的書皆有「給甲」或「給乙」$2$ 種獨立選擇，無限制時共有 $2^5 = 32$ 種。",
            "<b>正難則反（排除不合情況）</b>：「每人至少一本」只需扣去「全給甲」與「全給乙」這 $2$ 種極端分法。"
          ],
          "pitfall": "切勿漏扣「全給同一人」的 $2$ 種而選 A（$32$）；也不要誤用 $5^2 = 25$ 把底數與指數寫反！"
        },
        "solution": {
          "thinking": "先算每本書任選甲或乙的總數，再扣除其中一人一本都沒有的情況。",
          "steps": [
            "將 $5$ 本不同書逐一分給甲或乙，每本書有 $2$ 種分法，無限制總數為 $2^5 = 32$ 種。",
            "不合「每人至少一本」的情況恰有 $2$ 種：全部給甲（乙 $0$ 本）或全部給乙（甲 $0$ 本）。",
            "故合乎條件的分法共有 $32 - 2 = 30$ 種。"
          ],
          "ans": "D",
          "quickTip": "也可以直接按甲得 $1, 2, 3, 4$ 本相加：$\\binom{5}{1}+\\binom{5}{2}+\\binom{5}{3}+\\binom{5}{4} = 5+10+10+5 = 30$，雙重驗證選 D！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "統計學 · 平均數與中位數",
        "score": "4分",
        "q": "四個數 $2, 4, 6, t$ 的平均數等於其中位數，且 $t \\ge 6$。則 $t = (\\quad)$。",
        "options": [
          "A. $8$",
          "B. $6$",
          "C. $7$",
          "D. $10$",
          "E. $12$"
        ],
        "knowledge": {
          "formulas": [
            "\\bar{x} = \\frac{2 + 4 + 6 + t}{4}, \\quad \\text{中位數} = \\frac{x_{(2)} + x_{(3)}}{2}"
          ],
          "points": [
            "<b>偶數筆資料的中位數</b>：四個數由小到大排序後，中位數為中間兩數（第 $2$ 與第 $3$ 個數）的算術平均。",
            "<b>條件 $t \\ge 6$ 的作用</b>：直接固定了四數的排序必為 $2, 4, 6, t$，免去分類討論！"
          ],
          "pitfall": "算出 $t$ 後務必檢驗是否滿足題設 $t \\ge 6$；本題 $t = 8 \\ge 6$ 成立。"
        },
        "solution": {
          "thinking": "利用 $t \\ge 6$ 確定排序，求出中位數後令其等於平均數解出 $t$。",
          "steps": [
            "因 $t \\ge 6$，四個數由小到大排序為 $2, 4, 6, t$。",
            "中位數為中間兩數的平均：$\\frac{4 + 6}{2} = 5$。",
            "由平均數等於中位數得：$\\frac{2 + 4 + 6 + t}{4} = 5 \\implies 12 + t = 20 \\implies t = 8$。",
            "檢驗 $8 \\ge 6$ 符合題設條件。"
          ],
          "ans": "A",
          "quickTip": "四數等差對稱直覺：$2, 4, 6, 8$ 為等差數列，平均數與中位數必然同為 $5$，秒選 A！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "二項式定理 · 特定項係數之比",
        "score": "4分",
        "q": "$(x + 2)^5$ 的展開式中，$x^4$ 項係數與 $x^3$ 項係數之比為 $(\\quad)$。",
        "options": [
          "A. $4:1$",
          "B. $1:2$",
          "C. $1:4$",
          "D. $2:1$",
          "E. $1:8$"
        ],
        "knowledge": {
          "formulas": [
            "T_{r+1} = \\binom{n}{r} x^{n-r} a^r"
          ],
          "points": [
            "<b>二項展開通項</b>：在 $(x + 2)^5$ 中，$x^{5-r}$ 的係數為 $\\binom{5}{r} 2^r$，切記包含常數項的次方 $2^r$！",
            "<b>注意順序</b>：題目要求「$x^4$ 項係數 : $x^3$ 項係數」，對應 $r = 1$ 比 $r = 2$。"
          ],
          "pitfall": "兩大易錯點：① 忘記乘上 $2^1$ 與 $2^2$ 而誤算為 $\\binom{5}{1}:\\binom{5}{2} = 1:2$（選項 B）；② 把比的順序寫反成 $4:1$（選項 A）！"
        },
        "solution": {
          "thinking": "由二項式展開通項分別寫出 $x^4$ 與 $x^3$ 項的係數，再求比值。",
          "steps": [
            "在 $(x + 2)^5$ 展開式中，通項為 $T_{r+1} = \\binom{5}{r} x^{5-r} 2^r$。",
            "令 $5 - r = 4$（$r = 1$），得 $x^4$ 項係數為 $\\binom{5}{1} \\cdot 2^1 = 5 \\times 2 = 10$。",
            "令 $5 - r = 3$（$r = 2$），得 $x^3$ 項係數為 $\\binom{5}{2} \\cdot 2^2 = 10 \\times 4 = 40$。",
            "所求係數之比為 $10 : 40 = 1 : 4$。"
          ],
          "ans": "C",
          "quickTip": "相鄰項係數比速算：$\\frac{\\binom{5}{1}2^1}{\\binom{5}{2}2^2} = \\frac{10}{40} = 1:4$，確認順序秒選 C！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "解析幾何 · 圓在圓上一點的切線方程",
        "score": "4分",
        "q": "圓 $x^2 + y^2 - 2x - 4y = 0$ 在原點的切線方程為 $(\\quad)$。",
        "options": [
          "A. $2x + y = 0$",
          "B. $x + 2y = 5$",
          "C. $x - 2y = 0$",
          "D. $y = 0$",
          "E. $x + 2y = 0$"
        ],
        "knowledge": {
          "formulas": [
            "x_0 x + y_0 y + D\\frac{x + x_0}{2} + E\\frac{y + y_0}{2} + F = 0",
            "\\overrightarrow{OM} \\perp \\text{切線}"
          ],
          "points": [
            "<b>幾何法（半徑垂直切線）</b>：配方找出圓心 $M(1, 2)$，半徑向量 $\\overrightarrow{OM} = (1, 2)$ 即為切線的法向量！",
            "<b>過原點切線秒殺法則</b>：圓 $x^2 + y^2 + Dx + Ey = 0$ 過原點，其在原點的切線就是一次項等於零：$Dx + Ey = 0$！"
          ],
          "pitfall": "法向量為 $(1, 2)$ 對應的過原點直線是 $1\\cdot x + 2\\cdot y = 0$，切勿把方向向量與法向量弄反選成 A 或 C！"
        },
        "solution": {
          "thinking": "將圓配方求圓心，利用「圓心與切點連線垂直於切線」直接寫出法向量點斜式（或用替換公式）。",
          "steps": [
            "將圓方程配方：$(x - 1)^2 + (y - 2)^2 = 5$，故圓心為 $M(1, 2)$，且原點 $O(0, 0)$ 在圓上。",
            "半徑向量 $\\overrightarrow{OM} = (1, 2)$ 垂直於原點處的切線，故切線的法向量為 $(1, 2)$。",
            "因切線過原點 $(0, 0)$，其方程為 $1(x - 0) + 2(y - 0) = 0$，即 $x + 2y = 0$。"
          ],
          "ans": "E",
          "quickTip": "過原點的圓在原點切線＝「只留一次項等於 $0$」：$-2x - 4y = 0 \\implies x + 2y = 0$，3 秒選 E！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "圓錐曲線 · 拋物線焦點與標準方程",
        "score": "4分",
        "q": "拋物線頂點在原點、軸為 $x$ 軸，其焦點為 $(-2, 0)$。方程為 $(\\quad)$。",
        "options": [
          "A. $y^2 = 8x$",
          "B. $y^2 = -8x$",
          "C. $x^2 = -8y$",
          "D. $y^2 = -4x$",
          "E. $x^2 = 8y$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{焦點 }(p, 0) \\iff y^2 = 4px"
          ],
          "points": [
            "<b>對稱軸與開口方向</b>：對稱軸為 $x$ 軸代表 $y$ 是平方項（$y^2 = 4px$）；焦點 $(-2, 0)$ 在 $x$ 軸負半軸，故開口向左，係數為負！",
            "<b>係數為焦點橫坐標的 $4$ 倍</b>：焦點為 $(-2, 0)$，係數為 $4 \\times (-2) = -8$。"
          ],
          "pitfall": "注意兩種教材記法差異：若用 $y^2 = -2px$ 則焦點為 $(-p/2, 0)$，令 $-p/2 = -2$ 得 $p = 4$，故 $-2p = -8$；切勿直接把 $2p$ 算成 $-4$ 而誤選 D！"
        },
        "solution": {
          "thinking": "由對稱軸為 $x$ 軸設標準式 $y^2 = 4px$，代入焦點坐標定出 $p$。",
          "steps": [
            "拋物線頂點在原點且對稱軸為 $x$ 軸，設其標準方程為 $y^2 = 4px$，焦點為 $(p, 0)$。",
            "已知焦點為 $(-2, 0)$，故 $p = -2$。",
            "代入得拋物線方程為 $y^2 = 4(-2)x = -8x$。"
          ],
          "ans": "B",
          "quickTip": "焦點在負 $x$ 軸 $\\implies y^2$ 為負數倍 $x$，且係數 $= 4 \\times (-2) = -8$，秒選 B！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "機率 · 條件機率（不放回抽樣）",
        "score": "4分",
        "q": "袋內有 $2$ 白球、$3$ 黑球，先取一球不放回再取一球。已知首球為白，次球為黑的機率為 $(\\quad)$。",
        "options": [
          "A. $\\frac{3}{5}$",
          "B. $\\frac{2}{5}$",
          "C. $\\frac{1}{2}$",
          "D. $\\frac{3}{4}$",
          "E. $\\frac{1}{4}$"
        ],
        "knowledge": {
          "formulas": [
            "P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}"
          ],
          "points": [
            "<b>縮減樣本空間法（最直觀）</b>：已知「首球為白且不放回」，袋中現況直接變成 $1$ 白 $3$ 黑共 $4$ 球！",
            "<b>公式法驗證</b>：$P(\\text{首白且次黑}) = \\frac{2}{5} \\cdot \\frac{3}{4}$，$P(\\text{首白}) = \\frac{2}{5}$，兩者相除同樣得 $\\frac{3}{4}$。"
          ],
          "pitfall": "題目問的是條件機率「已知首球為白，次球為黑的機率」，不是聯合機率 $\\frac{2}{5} \\times \\frac{3}{4} = \\frac{3}{10}$，也不是放回時的 $\\frac{3}{5}$！"
        },
        "solution": {
          "thinking": "直接根據「已取走 $1$ 個白球且不放回」更新袋中剩餘球數，計算次球抽到黑球的機率。",
          "steps": [
            "原有 $2$ 白球、$3$ 黑球，共 $5$ 球。",
            "已知第一次取出的是白球且不放回，則袋內剩下 $1$ 白球、$3$ 黑球，共 $4$ 球。",
            "因此第二次取出黑球的條件機率為 $\\frac{3}{4}$。"
          ],
          "ans": "D",
          "quickTip": "取走 $1$ 白剩 $1$ 白 $3$ 黑，次球抽黑就是 $\\frac{3}{4}$，秒選 D！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "數列 · 交錯等比數列前 $n$ 項和",
        "score": "4分",
        "q": "等比數列滿足 $a_1 = 2, q = -1$，則 $S_{2025} = (\\quad)$。",
        "options": [
          "A. $2$",
          "B. $0$",
          "C. $-2$",
          "D. $2025$",
          "E. $4050$"
        ],
        "knowledge": {
          "formulas": [
            "S_n = \\frac{a_1(1 - q^n)}{1 - q} \\quad (q \\ne 1)",
            "q = -1 \\implies S_n = \\begin{cases} a_1, & n\\text{ 為奇數} \\\\ 0, & n\\text{ 為偶數} \\end{cases}"
          ],
          "points": [
            "<b>公比 $q = -1$ 的抵消規律</b>：數列為 $2, -2, 2, -2, \\dots$，每相鄰兩項相加皆為 $0$！",
            "<b>看項數奇偶性</b>：$2025$ 為奇數，前 $2024$ 項兩兩抵消為 $0$，僅餘最後一項 $a_{2025} = 2$。"
          ],
          "pitfall": "代入求和公式時注意 $(-1)^{2025} = -1$，分子為 $2(1 - (-1)) = 4$，分母為 $1 - (-1) = 2$，別算錯正負號選成 B 或 C！"
        },
        "solution": {
          "thinking": "利用交錯抵消規律（或等比前 $n$ 項和公式）直接求 $S_{2025}$。",
          "steps": [
            "數列各項為 $2, -2, 2, -2, \\dots$，每相鄰兩項之和為 $2 + (-2) = 0$。",
            "因 $2025 = 2 \\times 1012 + 1$ 為奇數，前 $2024$ 項成對抵消為 $0$，最後剩下第 $2025$ 項 $a_{2025} = 2(-1)^{2024} = 2$。",
            "故 $S_{2025} = 2$。（亦可用公式 $S_{2025} = \\frac{2(1 - (-1)^{2025})}{1 - (-1)} = \\frac{4}{2} = 2$。）"
          ],
          "ans": "A",
          "quickTip": "公比 $-1$ 時，「偶數項和為 $0$，奇數項和為首項 $a_1$」，$2025$ 是奇數，秒選 A！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "線性規劃 · 目標函數最小值",
        "score": "4分",
        "q": "非負數 $x, y$ 滿足 $2x + y \\ge 6$，$x + 2y \\ge 6$。$x + y$ 的最小值為 $(\\quad)$。",
        "options": [
          "A. $3$",
          "B. $6$",
          "C. $4$",
          "D. $2$",
          "E. $8$"
        ],
        "knowledge": {
          "formulas": [
            "(2x + y) + (x + 2y) = 3(x + y) \\ge 12 \\implies x + y \\ge 4"
          ],
          "points": [
            "<b>兩式相加妙招</b>：觀察兩條約束的係數對稱，直接相加得 $3(x + y) \\ge 12 \\implies x + y \\ge 4$，再檢驗等號點 $(2, 2)$ 滿足非負條件！",
            "<b>可行域頂點檢驗</b>：可行域的三個角點分別為 $(0, 6)$、$(2, 2)$、$(6, 0)$，對應 $x + y$ 為 $6, 4, 6$，最小值在 $(2, 2)$ 取得。"
          ],
          "pitfall": "利用不等式相加求最值時，務必確認「等號可同時成立且滿足 $x, y \\ge 0$」；本題交點 $(2, 2)$ 符合所有條件。"
        },
        "solution": {
          "thinking": "直接把兩個不等式相加配出 $3(x+y)$，再驗證等號可在可行域內取到。",
          "steps": [
            "將兩條約束 $2x + y \\ge 6$ 與 $x + 2y \\ge 6$ 相加，得 $3x + 3y \\ge 12$。",
            "兩邊同除以 $3$，得 $x + y \\ge 4$。",
            "當 $2x + y = 6$ 且 $x + 2y = 6$ 時，聯立解得 $x = 2, y = 2$，滿足 $x \\ge 0, y \\ge 0$，等號成立。",
            "故 $x + y$ 的最小值為 $4$。"
          ],
          "ans": "C",
          "quickTip": "係數對稱直接相加：$3(x+y) \\ge 12 \\implies x+y \\ge 4$，在 $(2,2)$ 取等，秒選 C！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：拖動目標值 $z = x + y$，觀察直線滑過可行域角點 $(2,2)$
            </div>
            <div id="vis-mv-q14" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>目標值 $z$：</label>
              <input type="range" id="mvQ14Slider" min="20" max="80" value="40" step="2">
              <span class="ival" id="mvQ14Val">z = 4.0</span>
            </div>
            <div class="step-txt" id="mvQ14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mv-q14');
          const slider = host.querySelector('#mvQ14Slider');
          const valLbl = host.querySelector('#mvQ14Val');
          const info = host.querySelector('#mvQ14Info');

          function update(v) {
            const z = v / 10;
            const W = 340, H = 205, ox = 36, oy = 178, sc = 24;
            const sx = x => ox + x * sc;
            const sy = y => oy - y * sc;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <polygon points="${sx(0)},${sy(6)} ${sx(2)},${sy(2)} ${sx(6)},${sy(0)} ${sx(11)},${sy(0)} ${sx(11)},${sy(7.2)} ${sx(0)},${sy(7.2)}" fill="rgba(79,70,229,0.14)" stroke="none"/>
                <line x1="15" y1="${oy}" x2="${W-12}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${sx(0)}" y1="${sy(6)}" x2="${sx(3)}" y2="${sy(0)}" stroke="#2563eb" stroke-width="1.8"/>
                <line x1="${sx(0)}" y1="${sy(3)}" x2="${sx(6)}" y2="${sy(0)}" stroke="#059669" stroke-width="1.8"/>
                <line x1="${sx(0)}" y1="${sy(z).toFixed(1)}" x2="${sx(z).toFixed(1)}" y2="${sy(0)}" stroke="#e11d48" stroke-width="2.3" stroke-dasharray="5,3"/>
                <circle cx="${sx(2)}" cy="${sy(2)}" r="4.5" fill="#4f46e5"/>
                <text x="${sx(2)+6}" y="${sy(2)-4}" font-size="10.5" font-weight="800" fill="#4f46e5">(2,2)</text>
                <circle cx="${sx(0)}" cy="${sy(6)}" r="3.5" fill="#2563eb"/>
                <text x="${sx(0)+5}" y="${sy(6)+4}" font-size="9.5" font-weight="700" fill="#2563eb">(0,6)</text>
                <circle cx="${sx(6)}" cy="${sy(0)}" r="3.5" fill="#059669"/>
                <text x="${sx(6)-10}" y="${sy(0)+13}" font-size="9.5" font-weight="700" fill="#059669">(6,0)</text>
              </svg>
            `;
            const isMin = Math.abs(z - 4) < 0.05;
            valLbl.textContent = `z = ${z.toFixed(1)}` + (isMin ? ' ★' : '');
            info.innerHTML = z < 4 - 0.05
              ? `直線 $x + y = ${z.toFixed(1)}$ 與可行域<b>無交點</b>（不可達）`
              : isMin
              ? '<span style="color:#059669; font-weight:800;">★ 直線恰好觸及頂點 $(2, 2)$，取得最小值 $z_{\\min} = 4$！</span>'
              : `直線 $x + y = ${z.toFixed(1)}$ 穿過可行域，可繼續左下平移減小 $z$`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(40);
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "函數性質 · 奇函數與遞推關係",
        "score": "4分",
        "q": "$f$ 為奇函數，且對所有實數 $x$ 均有 $f(x + 2) = f(x) + 4$。若 $f(1) = 2$，則 $f(-3) + f(5) = (\\quad)$。",
        "options": [
          "A. $-4$",
          "B. $8$",
          "C. $0$",
          "D. $12$",
          "E. $4$"
        ],
        "knowledge": {
          "formulas": [
            "f(-x) = -f(x)",
            "f(x + 2) = f(x) + 4 \\implies f(x + 2k) = f(x) + 4k"
          ],
          "points": [
            "<b>等差遞推步長</b>：自變數每增加 $2$，函數值就增加 $4$！從 $f(1) = 2$ 可一路推出 $f(3) = 6, f(5) = 10$。",
            "<b>奇函數轉正</b>：求負數處的函數值 $f(-3)$，直接用奇性化成 $-f(3)$ 即可！"
          ],
          "pitfall": "別把奇函數誤當成偶函數（誤算 $f(-3) = +6$ 得 $16$），也別把 $f(x+2) = f(x)+4$ 誤當成週期函數 $f(x+2)=f(x)$！"
        },
        "solution": {
          "thinking": "利用遞推式從 $f(1)$ 依次求出 $f(3)$ 與 $f(5)$，再由奇函數性質得出 $f(-3) = -f(3)$。",
          "steps": [
            "由 $f(x + 2) = f(x) + 4$ 及 $f(1) = 2$：",
            "$f(3) = f(1 + 2) = f(1) + 4 = 2 + 4 = 6$；",
            "$f(5) = f(3 + 2) = f(3) + 4 = 6 + 4 = 10$。",
            "因 $f$ 為奇函數，故 $f(-3) = -f(3) = -6$。",
            "因此 $f(-3) + f(5) = -6 + 10 = 4$。"
          ],
          "ans": "E",
          "quickTip": "特例秒殺：$f(x) = 2x$ 同時滿足奇函數、$f(x+2)=f(x)+4$ 與 $f(1)=2$，直接算 $f(-3)+f(5) = -6 + 10 = 4$，秒選 E！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "解答題 第16題",
        "topic": "等比數列 · 基本量求解與偶數項求和",
        "score": "8分",
        "q": "等比數列的公比 $q > 1$，且 $a_1 + a_2 = 6$，$a_3 = 8$。<br>(a) 求首項及公比。(4分)<br>(b) 求 $a_2 + a_4 + \\cdots + a_{2n}$。(4分)",
        "knowledge": {
          "formulas": [
            "a_n = a_1 q^{n-1}",
            "S_n = \\frac{a_1(q^n - 1)}{q - 1} \\quad (q \\ne 1)"
          ],
          "points": [
            "<b>消元法解等比基本量</b>：將條件全寫成 $a_1, q$，利用兩式相除消去 $a_1$，化為關於 $q$ 的一元二次方程！",
            "<b>偶數項子數列</b>：$a_2, a_4, \\dots, a_{2n}$ 仍是等比數列，首項為 $a_2 = a_1 q$，公比為 $q^2$，項數為 $n$。"
          ],
          "pitfall": "在 (a) 中解出 $q = 2$ 或 $q = -\\frac{2}{3}$ 後，必須寫明「因 $q > 1$ 故捨去 $-\\frac{2}{3}$」；在 (b) 中新公比是 $q^2 = 4$（不是 $2$），項數是 $n$（不是 $2n$）！"
        },
        "solution": {
          "thinking": "(a) 設首項為 $a_1$，聯立兩式相除消去 $a_1$ 解 $q$，再代回求 $a_1$；(b) 識別偶數項為首項 $4$、公比 $4$、共 $n$ 項的等比數列，套用求和公式。",
          "steps": [
            "(a) 設首項為 $a_1$，依題意得：$$\\begin{cases} a_1(1 + q) = 6 \\\\ a_1 q^2 = 8 \\end{cases}$$",
            "兩式相除消去 $a_1$：$\\frac{q^2}{1 + q} = \\frac{8}{6} = \\frac{4}{3} \\implies 3q^2 - 4q - 4 = 0$。",
            "因式分解得 $(3q + 2)(q - 2) = 0$，解得 $q = 2$ 或 $q = -\\frac{2}{3}$。",
            "因題設 $q > 1$，故取公比 $q = 2$，代回得首項 $a_1 = \\frac{8}{2^2} = 2$。",
            "(b) 偶數項 $a_2, a_4, \\dots, a_{2n}$ 構成首項 $a_2 = a_1 q = 4$、公比 $r = q^2 = 4$、共 $n$ 項的等比數列。",
            "由等比數列前 $n$ 項和公式得：$$a_2 + a_4 + \\cdots + a_{2n} = \\frac{4(4^n - 1)}{4 - 1} = \\frac{4(4^n - 1)}{3}$$"
          ],
          "ans": "(a) $a_1 = 2$，$q = 2$；(b) $\\frac{4(4^n - 1)}{3}$",
          "quickTip": "取 $n = 1$ 驗算 (b)：$\\frac{4(4^1 - 1)}{3} = 4 = a_2$；取 $n = 2$：$\\frac{4(16 - 1)}{3} = 20 = 4 + 16 = a_2 + a_4$，100% 無誤！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "解答題 第17題",
        "topic": "多項式 · 因式定理、因式分解與重根",
        "score": "8分",
        "q": "$f(x) = x^3 + ax^2 + bx + 4$ 滿足 $f(2) = f(-1) = 0$。<br>(a) 求 $a$ 及 $b$。(4分)<br>(b) 因式分解 $f$，並列出所有實根與重數。(4分)",
        "knowledge": {
          "formulas": [
            "f(r) = 0 \\iff (x - r) \\mid f(x)",
            "x_1 x_2 x_3 = -\\frac{d}{a_3}"
          ],
          "points": [
            "<b>代入建方程組</b>：由 $f(2) = 0$ 與 $f(-1) = 0$ 列出關於 $a, b$ 的二元一次方程組即可解出係數。",
            "<b>長除法 / 綜合除法 / 韋達定理</b>：已知兩根為 $2$ 與 $-1$，由三根之積 $2 \\cdot (-1) \\cdot x_3 = -4$ 立即知第三根也是 $2$！"
          ],
          "pitfall": "在 (b) 中題目明確要求「列出所有實根與重數」，必須完整交代「$x = 2$（二重根）、$x = -1$（單根），無其餘實根」才不扣分！"
        },
        "solution": {
          "thinking": "(a) 代入 $x = 2$ 與 $x = -1$ 解聯立方程得 $a, b$；(b) 提取已知因式 $(x-2)(x+1)$ 完成因式分解並寫出實根與重數。",
          "steps": [
            "(a) 由 $f(2) = 0$ 得 $8 + 4a + 2b + 4 = 0 \\implies 4a + 2b = -12 \\implies 2a + b = -6$。",
            "由 $f(-1) = 0$ 得 $-1 + a - b + 4 = 0 \\implies a - b = -3$。",
            "將兩式相加得 $3a = -9 \\implies a = -3$，代回得 $b = a + 3 = 0$。",
            "(b) 代回得 $f(x) = x^3 - 3x^2 + 4$。因 $f(2) = f(-1) = 0$，$(x - 2)(x + 1) = x^2 - x - 2$ 為其因式。",
            "進行多項式除法（或比較常數項與三次項）得：",
            "$$f(x) = (x^2 - x - 2)(x - 2) = (x - 2)^2(x + 1)$$",
            "因此 $f(x)$ 的所有實根為：$x = 2$（二重根）與 $x = -1$（單根），沒有其餘實根。"
          ],
          "ans": "(a) $a = -3$，$b = 0$；(b) $f(x) = (x - 2)^2(x + 1)$，實根為 $x = 2$（二重根）、$x = -1$（單根）",
          "quickTip": "展開驗算：$(x^2 - 4x + 4)(x + 1) = x^3 - 3x^2 + 4$，與 $a = -3, b = 0$ 完全一致！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "解答題 第18題",
        "topic": "解三角形 · 特殊直角三角形邊角與面積",
        "score": "8分",
        "q": "三角形滿足 $C = 90^\\circ$，$A = 2B$，$c = 4$。<br>(a) 求 $A$ 及 $B$。(3分)<br>(b) 求 $a$、$b$ 及面積。(5分)",
        "knowledge": {
          "formulas": [
            "A + B + C = 180^\\circ",
            "a = c\\sin A, \\quad b = c\\sin B, \\quad S = \\frac{1}{2}ab"
          ],
          "points": [
            "<b>$30^\\circ$-$60^\\circ$-$90^\\circ$ 黃金比例</b>：對邊比 $b : a : c = 1 : \\sqrt{3} : 2$，已知斜邊 $c = 4$ 立即得 $b = 2, a = 2\\sqrt{3}$！",
            "<b>直角三角形面積</b>：兩直角邊乘積的一半 $S = \\frac{1}{2}ab$。"
          ],
          "pitfall": "對邊代號別弄反！$A = 60^\\circ$ 的對邊是 $a = 2\\sqrt{3}$，$B = 30^\\circ$ 的對邊是 $b = 2$。"
        },
        "solution": {
          "thinking": "(a) 由直角三角形兩銳角互餘聯立 $A = 2B$ 求出角度；(b) 利用三角函數（或 $1:\\sqrt{3}:2$ 比例）求出兩直角邊及面積。",
          "steps": [
            "(a) 因 $C = 90^\\circ$，故 $A + B = 90^\\circ$。",
            "代入 $A = 2B$ 得 $3B = 90^\\circ \\implies B = 30^\\circ$，從而 $A = 60^\\circ$。",
            "(b) 在直角 $\\triangle ABC$ 中，斜邊 $c = 4$：",
            "$a = c\\sin A = 4\\sin 60^\\circ = 4 \\cdot \\frac{\\sqrt{3}}{2} = 2\\sqrt{3}$；",
            "$b = c\\sin B = 4\\sin 30^\\circ = 4 \\cdot \\frac{1}{2} = 2$。",
            "三角形面積為 $S = \\frac{1}{2}ab = \\frac{1}{2} \\times 2\\sqrt{3} \\times 2 = 2\\sqrt{3}$。"
          ],
          "ans": "(a) $A = 60^\\circ$，$B = 30^\\circ$；(b) $a = 2\\sqrt{3}$，$b = 2$，面積為 $2\\sqrt{3}$",
          "quickTip": "勾股定理驗算：$a^2 + b^2 = (2\\sqrt{3})^2 + 2^2 = 12 + 4 = 16 = c^2$，精準無誤！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "解答題 第19題",
        "topic": "數學歸納法 · 線性遞推通項證明與奇偶性分析",
        "score": "8分",
        "q": "數列滿足 $b_1 = 2$，$b_{n+1} = 2b_n + 3$。<br>(a) 用數學歸納法證明 $b_n = 5 \\cdot 2^{n-1} - 3$。(6分)<br>(b) 求所有使 $b_n$ 為偶數的正整數 $n$。(2分)",
        "knowledge": {
          "formulas": [
            "b_1 = 5 \\cdot 2^0 - 3 = 2",
            "b_{m+1} = 2(5 \\cdot 2^{m-1} - 3) + 3 = 5 \\cdot 2^m - 3"
          ],
          "points": [
            "<b>數學歸納法三部曲</b>：① 驗證奠基 $n = 1$；② 設 $n = m$ 成立；③ 利用遞推式 $b_{m+1} = 2b_m + 3$ 推出 $n = m+1$ 成立並寫結語。",
            "<b>奇偶性分析兩法皆通</b>：看遞推式 $b_{n+1} = 2b_n + 3$（偶數加奇數必為奇數），或看通項 $5 \\cdot 2^{n-1} - 3$（當 $n \\ge 2$ 時 $5 \\cdot 2^{n-1}$ 為偶數，減 $3$ 必為奇數）。"
          ],
          "pitfall": "在 (a) 中切勿漏寫奠基步驟與歸納結論；在 (b) 中別忘了檢驗 $n = 1$ 時 $b_1 = 2$ 是唯一的偶數！"
        },
        "solution": {
          "thinking": "(a) 按標準數學歸納法三步驟代入遞推式化簡；(b) 結合 $b_1 = 2$ 與 $n \\ge 2$ 時 $b_n = 2b_{n-1} + 3$ 必為奇數得出唯一解。",
          "steps": [
            "(a) ① <b>奠基</b>：當 $n = 1$ 時，右式 $= 5 \\cdot 2^{1-1} - 3 = 5 - 3 = 2 = b_1$，命題成立。",
            "② <b>歸納假設</b>：假設當 $n = m$（$m \\in \\mathbb{Z}^+$）時命題成立，即 $b_m = 5 \\cdot 2^{m-1} - 3$。",
            "③ <b>歸納遞推</b>：當 $n = m + 1$ 時，由遞推式得：",
            "$$b_{m+1} = 2b_m + 3 = 2(5 \\cdot 2^{m-1} - 3) + 3 = 5 \\cdot 2^m - 6 + 3 = 5 \\cdot 2^{(m+1)-1} - 3$$",
            "故當 $n = m + 1$ 時命題亦成立。由數學歸納法原理，對一切正整數 $n$ 均有 $b_n = 5 \\cdot 2^{n-1} - 3$。",
            "(b) 當 $n = 1$ 時，$b_1 = 2$ 為偶數。",
            "當 $n \\ge 2$ 時，$b_n = 2b_{n-1} + 3$（或 $5 \\cdot 2^{n-1} - 3$ 中 $2^{n-1}$ 為偶數），即「偶數加 $3$」，必為奇數。",
            "因此使 $b_n$ 為偶數的正整數只有 $n = 1$。"
          ],
          "ans": "(a) 證畢；(b) $n = 1$",
          "quickTip": "列出前幾項一眼確認：$b_1 = 2, b_2 = 7, b_3 = 17, b_4 = 37$，除首項外全是奇數！"
        }
      },
      {
        "year": "Mock V",
        "paper": "正卷",
        "qNum": "解答題 第20題",
        "topic": "解析幾何 · 橢圓標準方程與過原點弦長",
        "score": "8分",
        "q": "橢圓中心在原點，長軸在 $x$ 軸上，焦點為 $(\\pm\\sqrt{3}, 0)$，短軸長為 $2$。<br>(a) 求橢圓方程。(3分)<br>(b) 求直線 $y = x$ 被橢圓截得的弦長。(5分)",
        "knowledge": {
          "formulas": [
            "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad a^2 = b^2 + c^2",
            "|AB| = \\sqrt{1 + k^2}\\,|x_1 - x_2|"
          ],
          "points": [
            "<b>短軸長 vs 半短軸</b>：短軸長為 $2b = 2 \\implies b = 1$，加上 $c = \\sqrt{3}$，得 $a^2 = b^2 + c^2 = 4$。",
            "<b>過原點對稱弦</b>：聯立 $y = x$ 直接得到 $x^2 = \\frac{4}{5}$，兩交點關於原點對稱，弦長就是 $2\\sqrt{x_1^2 + y_1^2} = 2\\sqrt{2}|x_1|$！"
          ],
          "pitfall": "切勿把「短軸長為 $2$」誤讀為「$b = 2$」；算弦長時別漏乘 $\\sqrt{1 + k^2} = \\sqrt{2}$（只算 $|x_1 - x_2|$ 會少一個 $\\sqrt{2}$）！"
        },
        "solution": {
          "thinking": "(a) 由 $2b = 2$ 與 $c = \\sqrt{3}$ 求 $a^2$ 寫出標準方程；(b) 將 $y = x$ 代入橢圓方程求出兩交點坐標，再算兩點距離。",
          "steps": [
            "(a) 由題意，焦點在 $x$ 軸上且 $c = \\sqrt{3}$，短軸長 $2b = 2 \\implies b = 1$。",
            "故 $a^2 = b^2 + c^2 = 1 + 3 = 4$，橢圓標準方程為：$$\\frac{x^2}{4} + y^2 = 1$$",
            "(b) 將直線 $y = x$ 代入橢圓方程：$$\\frac{x^2}{4} + x^2 = 1 \\implies \\frac{5}{4}x^2 = 1 \\implies x = \\pm\\frac{2}{\\sqrt{5}}$$",
            "因 $y = x$，兩交點為 $A\\left(\\frac{2}{\\sqrt{5}}, \\frac{2}{\\sqrt{5}}\\right)$ 與 $B\\left(-\\frac{2}{\\sqrt{5}}, -\\frac{2}{\\sqrt{5}}\\right)$。",
            "由兩點距離公式，弦長為：$$|AB| = \\sqrt{\\left(\\frac{4}{\\sqrt{5}}\\right)^2 + \\left(\\frac{4}{\\sqrt{5}}\\right)^2} = \\sqrt{\\frac{32}{5}} = 4\\sqrt{\\frac{2}{5}} = \\frac{4\\sqrt{10}}{5}$$"
          ],
          "ans": "(a) $\\frac{x^2}{4} + y^2 = 1$；(b) $4\\sqrt{\\frac{2}{5}}$（即 $\\frac{4\\sqrt{10}}{5}$）",
          "quickTip": "合理性檢驗：橢圓短軸長 $2$、長軸長 $4$，過中心的弦長必介於 $2$ 與 $4$ 之間；$\\frac{4\\sqrt{10}}{5} \\approx 2.53 \\in (2, 4)$，合理無誤！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：拖動過原點直線斜率 $k$，觀察橢圓 $\\frac{x^2}{4}+y^2=1$ 的弦長變化
            </div>
            <div id="vis-mv-q20" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>斜率 $k$：</label>
              <input type="range" id="mvQ20Slider" min="-20" max="20" value="10" step="1">
              <span class="ival" id="mvQ20Val">k = 1.0</span>
            </div>
            <div class="step-txt" id="mvQ20Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mv-q20');
          const slider = host.querySelector('#mvQ20Slider');
          const valLbl = host.querySelector('#mvQ20Val');
          const info = host.querySelector('#mvQ20Info');

          function update(v) {
            const k = v / 10;
            const x1 = 2 / Math.sqrt(1 + 4 * k * k);
            const y1 = k * x1;
            const chord = 2 * Math.sqrt(x1 * x1 + y1 * y1);

            const W = 340, H = 200, cx = 170, cy = 100, sc = 62;
            const sx = x => cx + x * sc;
            const sy = y => cy - y * sc;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="190" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="12" x2="${cx}" y2="${H-12}" stroke="#94a3b8" stroke-width="1.2"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${2*sc}" ry="${1*sc}" fill="rgba(79,70,229,0.08)" stroke="#4f46e5" stroke-width="2"/>
                <line x1="${sx(-x1).toFixed(1)}" y1="${sy(-y1).toFixed(1)}" x2="${sx(x1).toFixed(1)}" y2="${sy(y1).toFixed(1)}" stroke="#e11d48" stroke-width="2.4"/>
                <circle cx="${sx(-Math.sqrt(3)).toFixed(1)}" cy="${cy}" r="3.5" fill="#059669"/>
                <circle cx="${sx(Math.sqrt(3)).toFixed(1)}" cy="${cy}" r="3.5" fill="#059669"/>
                <text x="${sx(-Math.sqrt(3)).toFixed(1)-14}" y="${cy+15}" font-size="9.5" font-weight="700" fill="#059669">-√3</text>
                <text x="${sx(Math.sqrt(3)).toFixed(1)-6}" y="${cy+15}" font-size="9.5" font-weight="700" fill="#059669">√3</text>
                <circle cx="${sx(x1).toFixed(1)}" cy="${sy(y1).toFixed(1)}" r="4.2" fill="#e11d48"/>
                <circle cx="${sx(-x1).toFixed(1)}" cy="${sy(-y1).toFixed(1)}" r="4.2" fill="#e11d48"/>
              </svg>
            `;
            const isTarget = Math.abs(k - 1) < 0.05;
            valLbl.textContent = `k = ${k.toFixed(1)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `交點 $\\pm(${x1.toFixed(2)}, ${y1.toFixed(2)})$，弦長 $|AB| = <b>${chord.toFixed(3)}</b>$` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ $k = 1$（直線 $y = x$）時，弦長為 $\\frac{4\\sqrt{10}}{5} \\approx 2.530$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(10);
        }
      }
    ]
  });
})();
