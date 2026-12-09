/* 澳門四校聯考數學模擬卷 Mock W · 正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock W 正卷",
    year: "Mock W",
    paper: "正卷",
    title: "澳門四校聯考 數學模擬卷 Mock W 正卷",
    color: "#0d9488",
    sections: ["選擇題 1~15 題", "解答題 16~20 題"],
    slides: [
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合與不等式 · 整數集與絕對值範圍",
        "score": "4分",
        "q": "集合 $\\{x \\in \\mathbb{Z} : |x| < 2\\}$ 的元素個數為 $(\\quad)$。",
        "options": [
          "A. $2$",
          "B. $4$",
          "C. $3$",
          "D. $5$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "|x| < a \\iff -a < x < a \\quad (a > 0)"
          ],
          "points": [
            "<b>整數集 $\\mathbb{Z}$</b>：包含正整數、零與負整數，不可漏掉 $0$ 與負整數。",
            "<b>嚴格不等號</b>：$|x| < 2$ 等價於 $-2 < x < 2$，不包含端點 $-2$ 與 $2$。"
          ],
          "pitfall": "切勿把嚴格小於 $<$ 誤當作 $\\le$ 而算進 $-2, 2$（誤選 $5$），也別漏掉 $0$（誤選 $2$）！"
        },
        "solution": {
          "thinking": "先解絕對值不等式 $-2 < x < 2$，再列出區間內所有整數並計數。",
          "steps": [
            "由 $|x| < 2$ 得 $-2 < x < 2$。",
            "因為 $x \\in \\mathbb{Z}$（整數），符合條件的元素為 $-1, 0, 1$。",
            "故該集合為 $\\{-1, 0, 1\\}$，元素個數為 $3$。"
          ],
          "ans": "C",
          "quickTip": "開區間 $(-2, 2)$ 內的整數就是 $-1, 0, 1$ 共 $3$ 個，秒選 C！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "一元二次方程 · 因式分解求根",
        "score": "4分",
        "q": "方程 $(x - 2)(x - 3) = 0$ 的較大根為 $(\\quad)$。",
        "options": [
          "A. $2$",
          "B. $5$",
          "C. $6$",
          "D. $1$",
          "E. $3$"
        ],
        "knowledge": {
          "formulas": [
            "(x - r_1)(x - r_2) = 0 \\iff x = r_1 \\text{ 或 } x = r_2"
          ],
          "points": [
            "<b>零因子性質</b>：兩因式乘積為 $0$，至少有一個因式為 $0$。"
          ],
          "pitfall": "看清題目要求「較大根」，兩根為 $2$ 與 $3$，切勿誤選兩根之和 $5$ 或兩根之積 $6$！"
        },
        "solution": {
          "thinking": "由已因式分解的方程直接讀出兩根，再取較大者。",
          "steps": [
            "由 $(x - 2)(x - 3) = 0$，得 $x - 2 = 0$ 或 $x - 3 = 0$。",
            "解得兩根為 $x = 2$ 或 $x = 3$。",
            "比較兩根大小，$3 > 2$，故較大根為 $3$。"
          ],
          "ans": "E",
          "quickTip": "一眼讀出兩根 $2$ 和 $3$，取較大者 $3$，秒選 E！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "立體幾何 · 圓柱體積公式",
        "score": "4分",
        "q": "底半徑 $2$、高 $3$ 的圓柱，其體積為 $(\\quad)$。",
        "options": [
          "A. $6\\pi$",
          "B. $12\\pi$",
          "C. $4\\pi$",
          "D. $18\\pi$",
          "E. $24\\pi$"
        ],
        "knowledge": {
          "formulas": [
            "V_{\\text{圓柱}} = \\pi r^2 h"
          ],
          "points": [
            "<b>圓柱體積</b>：底面積 $\\pi r^2$ 乘以高 $h$，注意半徑 $r$ 要平方。"
          ],
          "pitfall": "切勿忘記半徑要平方（誤算 $\\pi r h = 6\\pi$），也別把半徑與高代反（誤算 $\\pi \\cdot 3^2 \\cdot 2 = 18\\pi$）！"
        },
        "solution": {
          "thinking": "直接將底半徑 $r = 2$ 與高 $h = 3$ 代入圓柱體積公式。",
          "steps": [
            "已知底半徑 $r = 2$，高 $h = 3$。",
            "代入圓柱體積公式：$V = \\pi r^2 h = \\pi \\times 2^2 \\times 3 = 12\\pi$。"
          ],
          "ans": "B",
          "quickTip": "底面積 $4\\pi$ 乘高 $3$ 等於 $12\\pi$，秒選 B！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "根式化簡 · 分母有理化",
        "score": "4分",
        "q": "$x > 0$，則 $\\dfrac{1}{\\sqrt{x+1} + \\sqrt{x}}$ 等於 $(\\quad)$。",
        "options": [
          "A. $\\sqrt{x+1} + \\sqrt{x}$",
          "B. $1$",
          "C. $\\dfrac{1}{2x+1}$",
          "D. $\\sqrt{x+1} - \\sqrt{x}$",
          "E. $\\sqrt{x} - \\sqrt{x+1}$"
        ],
        "knowledge": {
          "formulas": [
            "\\frac{1}{\\sqrt{a} + \\sqrt{b}} = \\frac{\\sqrt{a} - \\sqrt{b}}{a - b} \\quad (a \\ne b)"
          ],
          "points": [
            "<b>共軛根式有理化</b>：分子分母同乘 $\\sqrt{x+1} - \\sqrt{x}$，利用平方差公式消去分母根號。",
            "<b>符號檢驗</b>：因 $x > 0$，原式必為正數，而 $\\sqrt{x+1} > \\sqrt{x}$，故結果必為 $\\sqrt{x+1} - \\sqrt{x} > 0$。"
          ],
          "pitfall": "注意兩項相減順序！$\\sqrt{x} - \\sqrt{x+1}$ 為負數，切勿錯選 E！"
        },
        "solution": {
          "thinking": "分子分母同乘分母的共軛根式 $\\sqrt{x+1} - \\sqrt{x}$ 化簡。",
          "steps": [
            "分子分母同乘 $\\sqrt{x+1} - \\sqrt{x}$：",
            "$$\\frac{1}{\\sqrt{x+1} + \\sqrt{x}} = \\frac{\\sqrt{x+1} - \\sqrt{x}}{(\\sqrt{x+1} + \\sqrt{x})(\\sqrt{x+1} - \\sqrt{x})}$$",
            "利用平方差公式，分母化為 $(x + 1) - x = 1$。",
            "因此原式 $= \\sqrt{x+1} - \\sqrt{x}$。"
          ],
          "ans": "D",
          "quickTip": "相鄰兩數開方之和的倒數就是它們之差：$\\frac{1}{\\sqrt{x+1}+\\sqrt{x}} = \\sqrt{x+1}-\\sqrt{x}$，秒選 D！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "對數方程 · 換底公式與底數轉換",
        "score": "4分",
        "q": "方程 $\\log_4 x = \\log_2 3$ 的解為 $(\\quad)$。",
        "options": [
          "A. $9$",
          "B. $3$",
          "C. $6$",
          "D. $12$",
          "E. $\\sqrt{3}$"
        ],
        "knowledge": {
          "formulas": [
            "\\log_{a^k} b = \\frac{1}{k}\\log_a b",
            "\\log_a M = \\log_a N \\iff M = N \\quad (M, N > 0)"
          ],
          "points": [
            "<b>統一底數</b>：因 $4 = 2^2$，將 $\\log_4 x$ 化為 $\\frac{1}{2}\\log_2 x$（或把右邊 $\\log_2 3$ 化為 $\\log_4 3^2 = \\log_4 9$）。",
            "<b>真數大於零</b>：最後需驗證 $x = 9 > 0$ 滿足定義域。"
          ],
          "pitfall": "底數平方時，真數也須平方（$\\log_2 3 = \\log_{2^2} 3^2 = \\log_4 9$），切勿誤算為 $3 \\times 2 = 6$ 或 $\\sqrt{3}$！"
        },
        "solution": {
          "thinking": "將對數化為同底數 $2$（或 $4$），再利用對數函數的單調性解出 $x$。",
          "steps": [
            "因 $4 = 2^2$，由換底性質得 $\\log_4 x = \\log_{2^2} x = \\frac{1}{2}\\log_2 x$。",
            "原方程化為 $\\frac{1}{2}\\log_2 x = \\log_2 3$，即 $\\log_2 x = 2\\log_2 3 = \\log_2 3^2 = \\log_2 9$。",
            "故 $x = 9$（檢驗 $9 > 0$ 成立）。"
          ],
          "ans": "A",
          "quickTip": "底數與真數同次方值不變：$\\log_2 3 = \\log_{2^2} 3^2 = \\log_4 9$，對照左邊 $\\log_4 x$ 秒得 $x = 9$！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "絕對值方程 · 分段討論與驗根",
        "score": "4分",
        "q": "方程 $|x| = 2x + 3$ 的實根為 $(\\quad)$。",
        "options": [
          "A. $-3$",
          "B. $1$",
          "C. $-1$",
          "D. $3$",
          "E. $-1$ 或 $-3$"
        ],
        "knowledge": {
          "formulas": [
            "|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases}",
            "|x| = A \\implies A \\ge 0"
          ],
          "points": [
            "<b>分類討論必驗條件</b>：按 $x \\ge 0$ 與 $x < 0$ 去絕對值求解後，必須檢查求得的根是否落在對應區間內。",
            "<b>非負性快速篩根</b>：因 $|x| \\ge 0$，必有 $2x + 3 \\ge 0 \\implies x \\ge -\\frac{3}{2}$，立即淘汰 $x = -3$！"
          ],
          "pitfall": "最易錯選 E！$x = -3$ 代回右邊得 $2(-3) + 3 = -3 < 0$，與左邊 $|x| = 3$ 矛盾，是增根必須捨去！"
        },
        "solution": {
          "thinking": "依 $x$ 的正負分兩段去絕對值求解，並檢驗是否滿足分段前提。",
          "steps": [
            "① 當 $x \\ge 0$ 時，原方程化為 $x = 2x + 3 \\implies x = -3$，與前提 $x \\ge 0$ 矛盾，捨去。",
            "② 當 $x < 0$ 時，原方程化為 $-x = 2x + 3 \\implies 3x = -3 \\implies x = -1$，符合 $x < 0$。",
            "代入原方程檢驗：$|-1| = 1$，$2(-1) + 3 = 1$，成立。故唯一實根為 $x = -1$。"
          ],
          "ans": "C",
          "quickTip": "把選項直接代入最快：$x = -1$ 得 $1 = 1$；$x = -3$ 得 $3 \\ne -3$，立刻淘汰 E，穩選 C！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "排列組合 · 含零的偶數四位數計數",
        "score": "4分",
        "q": "用 $0, 1, 2, 3$ 四個數字各一次組成四位數，偶數共有多少個？$(\\quad)$",
        "options": [
          "A. $12$",
          "B. $8$",
          "C. $6$",
          "D. $18$",
          "E. $10$"
        ],
        "knowledge": {
          "formulas": [
            "N = N_{\\text{個位為 }0} + N_{\\text{個位為 }2}"
          ],
          "points": [
            "<b>特殊元素優先＋分類加法</b>：組成四位偶數有雙重限制——首位不能為 $0$、末位必須為偶數（$0$ 或 $2$）。因 $0$ 同時受兩個位置影響，應按「末位是 $0$」與「末位是 $2$」分兩類討論！"
          ],
          "pitfall": "切勿直接寫「末位 2 選 1，首位 3 選 1」，忘記末位選 $0$ 與末位選 $2$ 時，首位可選的個數不同（前者 3 種、後者只有 2 種）！"
        },
        "solution": {
          "thinking": "按個位數字為 $0$ 或 $2$ 分成兩類互斥情況，再分別排列其餘三位。",
          "steps": [
            "① <b>個位為 $0$</b>：其餘數字 $1, 2, 3$ 均非零，可任意排在前三位，共有 $3! = 6$ 個。",
            "② <b>個位為 $2$</b>：首位（千位）不能為 $0$，只能選 $1$ 或 $3$（共 $2$ 種）；剩餘 $2$ 個數字排在百位與十位，有 $2! = 2$ 種。故此類有 $2 \\times 2 = 4$ 個。",
            "由分類加法計數原理，偶數共有 $6 + 4 = 10$ 個。"
          ],
          "ans": "E",
          "quickTip": "凡是「含 $0$ 排偶數」，必拆成「末位 $0$」與「末位非 $0$ 偶數」兩類相加：$6 + 4 = 10$！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "統計學 · 線性變換對平均數與方差的影響",
        "score": "4分",
        "q": "一組數據平均數為 $3$、方差為 $2$。每個數先減 $3$ 再乘 $2$，所得數據的平均數與方差為 $(\\quad)$。",
        "options": [
          "A. $0, 4$",
          "B. $0, 8$",
          "C. $3, 8$",
          "D. $-3, 2$",
          "E. $6, 8$"
        ],
        "knowledge": {
          "formulas": [
            "\\overline{ax + b} = a\\bar{x} + b",
            "\\operatorname{Var}(ax + b) = a^2 \\operatorname{Var}(x)"
          ],
          "points": [
            "<b>平均數隨平移與伸縮同步變化</b>：每個數做變換 $y_i = 2(x_i - 3)$，新平均數即為 $2(\\bar{x} - 3)$。",
            "<b>方差只看倍率平方</b>：全體加減常數（平移）不改變離散程度，乘以 $a$ 則方差乘以 $a^2$！"
          ],
          "pitfall": "切勿忘記方差要乘以倍率「平方」$2^2 = 4$（誤算 $2 \\times 2 = 4$ 而選 A）！"
        },
        "solution": {
          "thinking": "寫出新數據與原數據的線性關係 $y_i = 2(x_i - 3)$，分別套用平均數與方差的線性變換性質。",
          "steps": [
            "設原數據為 $x_i$，已知 $\\bar{x} = 3$，$\\operatorname{Var}(x) = 2$。",
            "變換後的新數據為 $y_i = 2(x_i - 3) = 2x_i - 6$。",
            "新平均數：$\\bar{y} = 2(\\bar{x} - 3) = 2(3 - 3) = 0$。",
            "新方差：$\\operatorname{Var}(y) = 2^2 \\operatorname{Var}(x) = 4 \\times 2 = 8$。"
          ],
          "ans": "B",
          "quickTip": "減去原平均數 $3$ 立刻中心化為 $0$；方差乘 $2^2 = 4$ 變為 $8$，秒選 B！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "二項式定理 · 組合數對稱性",
        "score": "4分",
        "q": "$(1 + x)^7$ 的 $x^2$ 與 $x^5$ 項係數之差為 $(\\quad)$。",
        "options": [
          "A. $7$",
          "B. $14$",
          "C. $21$",
          "D. $0$",
          "E. $42$"
        ],
        "knowledge": {
          "formulas": [
            "T_{r+1} = \\binom{n}{r} x^r",
            "\\binom{n}{r} = \\binom{n}{n - r}"
          ],
          "points": [
            "<b>二項式係數對稱性</b>：在 $(1 + x)^n$ 展開式中，與首末等距的兩項係數相等，即 $\\binom{n}{r} = \\binom{n}{n - r}$。"
          ],
          "pitfall": "根本不必硬算 $\\binom{7}{2}$ 與 $\\binom{7}{5}$ 的數值，直接由 $2 + 5 = 7$ 看出兩者相等，差為 $0$！"
        },
        "solution": {
          "thinking": "寫出 $x^2$ 與 $x^5$ 項的二項式係數，利用組合數的對稱性求差。",
          "steps": [
            "在 $(1 + x)^7$ 的展開式中，$x^2$ 項的係數為 $\\binom{7}{2}$，$x^5$ 項的係數為 $\\binom{7}{5}$。",
            "由組合數對稱性質，$\\binom{7}{2} = \\binom{7}{7 - 2} = \\binom{7}{5} = 21$。",
            "故兩項係數之差為 $\\binom{7}{2} - \\binom{7}{5} = 21 - 21 = 0$。"
          ],
          "ans": "D",
          "quickTip": "看到次數相加 $2 + 5 = 7$，由楊輝三角對稱性立刻知係數相等、差為 $0$，秒選 D！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "直線與圓 · 垂徑定理求弦中點",
        "score": "4分",
        "q": "直線 $x + y = 2$ 與圓 $x^2 + y^2 = 4$ 交於兩點。兩點的中點坐標為 $(\\quad)$。",
        "options": [
          "A. $(1, 1)$",
          "B. $(2, 0)$",
          "C. $(0, 2)$",
          "D. $(0, 0)$",
          "E. $(2, 2)$"
        ],
        "knowledge": {
          "formulas": [
            "M\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)"
          ],
          "points": [
            "<b>垂徑定理秒殺法</b>：弦的中點必是圓心在該直線上的垂足！圓心 $(0, 0)$ 到 $x + y = 2$ 的垂線為 $y = x$，聯立即得中點 $(1, 1)$。",
            "<b>直接看截距法</b>：直線 $x + y = 2$ 的截距點 $(2, 0)$ 與 $(0, 2)$ 剛好都滿足 $x^2 + y^2 = 4$，直接取中點即得 $(1, 1)$！"
          ],
          "pitfall": "$(2, 0)$ 與 $(0, 2)$ 是兩交點本身，不是中點；切勿沒除以 $2$ 就誤選 $(2, 2)$！"
        },
        "solution": {
          "thinking": "利用垂徑定理（弦中點即圓心到直線的垂足）或直接找兩交點求中點。",
          "steps": [
            "圓 $x^2 + y^2 = 4$ 的圓心為原點 $O(0, 0)$。",
            "由垂徑定理，弦的中點 $M$ 即為圓心 $O$ 在直線 $x + y = 2$ 上的垂足。",
            "過原點且垂直於 $x + y = 2$（斜率 $-1$）的直線斜率為 $1$，方程為 $y = x$。",
            "聯立 $y = x$ 與 $x + y = 2$，解得 $x = 1, y = 1$，故中點坐標為 $(1, 1)$。"
          ],
          "ans": "A",
          "quickTip": "一眼看出兩交點就是坐標軸截距 $(2, 0)$ 和 $(0, 2)$，中點顯然是 $(1, 1)$，秒選 A！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "圓錐曲線 · 拋物線焦點與準線",
        "score": "4分",
        "q": "拋物線 $x^2 = 4py$ 的準線為 $y = -3$。其焦點坐標為 $(\\quad)$。",
        "options": [
          "A. $(3, 0)$",
          "B. $(0, -3)$",
          "C. $(0, 3)$",
          "D. $(-3, 0)$",
          "E. $(0, 6)$"
        ],
        "knowledge": {
          "formulas": [
            "x^2 = 4py \\implies \\text{焦點 } (0, p), \\quad \\text{準線 } y = -p"
          ],
          "points": [
            "<b>焦點與準線關於頂點對稱</b>：頂點在原點 $(0, 0)$，準線為水平線 $y = -3$，則焦點必在 $y$ 軸正半軸上與之對稱，即 $(0, 3)$！"
          ],
          "pitfall": "看清方程是 $x^2 = 4py$（開口向上/下，焦點在 $y$ 軸），切勿與 $y^2 = 4px$ 混淆而錯選 $(3, 0)$！"
        },
        "solution": {
          "thinking": "對照標準拋物線 $x^2 = 4py$ 的準線方程與焦點坐標公式求解。",
          "steps": [
            "對於標準拋物線 $x^2 = 4py$，其頂點在原點 $(0, 0)$，準線為 $y = -p$，焦點為 $(0, p)$。",
            "已知準線為 $y = -3$，故 $-p = -3 \\implies p = 3$。",
            "因此焦點坐標為 $(0, p) = (0, 3)$。"
          ],
          "ans": "C",
          "quickTip": "頂點在原點，準線 $y = -3$ 與焦點關於原點對稱，直接得 $(0, 3)$，秒選 C！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "機率論 · 互斥事件與對立事件",
        "score": "4分",
        "q": "事件 $A, B$ 互斥，$P(A) = \\dfrac{1}{4}$，$P(B) = \\dfrac{1}{3}$。兩事件都不發生的機率為 $(\\quad)$。",
        "options": [
          "A. $\\dfrac{7}{12}$",
          "B. $\\dfrac{1}{12}$",
          "C. $\\dfrac{3}{4}$",
          "D. $\\dfrac{2}{3}$",
          "E. $\\dfrac{5}{12}$"
        ],
        "knowledge": {
          "formulas": [
            "A, B \\text{ 互斥} \\implies P(A \\cup B) = P(A) + P(B)",
            "P(\\overline{A} \\cap \\overline{B}) = 1 - P(A \\cup B)"
          ],
          "points": [
            "<b>互斥 vs 獨立</b>：互斥指 $A \\cap B = \\emptyset$，故 $P(A \\cup B) = P(A) + P(B)$；切勿套用獨立事件公式 $(1 - P(A))(1 - P(B))$！",
            "<b>德摩根定律</b>：「都不發生」即「至少發生一個」的補事件，機率為 $1 - P(A \\cup B)$。"
          ],
          "pitfall": "最常見陷阱是把互斥當成獨立去算 $\\frac{3}{4} \\times \\frac{2}{3} = \\frac{1}{2}$，或算完 $P(A \\cup B) = \\frac{7}{12}$ 就忘記用 $1$ 減！"
        },
        "solution": {
          "thinking": "先由互斥事件加法公式求出 $P(A \\cup B)$，再取補事件機率。",
          "steps": [
            "因事件 $A, B$ 互斥，兩事件至少發生一個的機率為：",
            "$$P(A \\cup B) = P(A) + P(B) = \\frac{1}{4} + \\frac{1}{3} = \\frac{7}{12}$$",
            "「兩事件都不發生」為 $A \\cup B$ 的對立事件，其機率為：",
            "$$1 - P(A \\cup B) = 1 - \\frac{7}{12} = \\frac{5}{12}$$"
          ],
          "ans": "E",
          "quickTip": "互斥直接加 $\\frac{1}{4} + \\frac{1}{3} = \\frac{7}{12}$，都不發生就是 $1 - \\frac{7}{12} = \\frac{5}{12}$，秒選 E！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "等差數列 · 前 $n$ 項和 $S_n$ 與公差",
        "score": "4分",
        "q": "等差數列前 $n$ 項和 $S_n = 2n^2 + n$。則 $a_6 - a_3 = (\\quad)$。",
        "options": [
          "A. $6$",
          "B. $12$",
          "C. $9$",
          "D. $15$",
          "E. $18$"
        ],
        "knowledge": {
          "formulas": [
            "a_n = S_n - S_{n-1} \\quad (n \\ge 2)",
            "S_n = An^2 + Bn \\implies d = 2A",
            "a_m - a_k = (m - k)d"
          ],
          "points": [
            "<b>二次係數秒殺公差</b>：等差數列前 $n$ 項和 $S_n = \\frac{d}{2}n^2 + \\left(a_1 - \\frac{d}{2}\\right)n$，故 $n^2$ 項係數的 $2$ 倍即為公差 $d$！本題 $A = 2 \\implies d = 4$。"
          ],
          "pitfall": "切勿把 $n^2$ 係數 $2$ 直接當作公差 $d$（誤算 $3 \\times 2 = 6$ 選 A）！"
        },
        "solution": {
          "thinking": "由 $a_n = S_n - S_{n-1}$ 求出通項公式與公差 $d$，再計算 $a_6 - a_3 = 3d$。",
          "steps": [
            "當 $n \\ge 2$ 時，$a_n = S_n - S_{n-1} = (2n^2 + n) - \\big[2(n-1)^2 + (n-1)\\big] = 4n - 1$。",
            "當 $n = 1$ 時，$a_1 = S_1 = 2 + 1 = 3$，亦滿足 $4(1) - 1 = 3$，故 $a_n = 4n - 1$，公差 $d = 4$。",
            "因此 $a_6 - a_3 = (6 - 3)d = 3 \\times 4 = 12$。"
          ],
          "ans": "B",
          "quickTip": "記住「公差是 $n^2$ 係數的兩倍」：$d = 2 \\times 2 = 4$，$a_6 - a_3 = 3d = 12$，3 秒選 B！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "線性規劃 · 可行域頂點求目標最值",
        "score": "4分",
        "q": "$x, y \\ge 0$，$x + y \\le 6$，且 $x \\ge 2y$。目標 $x + 3y$ 的最大值為 $(\\quad)$。",
        "options": [
          "A. $6$",
          "B. $8$",
          "C. $12$",
          "D. $10$",
          "E. $18$"
        ],
        "knowledge": {
          "formulas": [
            "z = x + 3y \\text{ 的最值必在可行域頂點處取得}"
          ],
          "points": [
            "<b>頂點代入法</b>：畫出可行域，求出所有邊界交點（頂點）坐標，逐一代入目標函數比較大小即可。",
            "<b>代數放縮法</b>：令 $s = x + y \\le 6$，由 $x \\ge 2y$ 得 $3y \\le x + y = s \\implies y \\le \\frac{s}{3}$，故 $x + 3y = s + 2y \\le \\frac{5}{3}s \\le 10$！"
          ],
          "pitfall": "看清不等式方向是 $x \\ge 2y$（即 $y \\le \\frac{1}{2}x$），而非 $y \\ge 2x$，切勿代入 $(0, 6)$ 誤選 $18$！"
        },
        "solution": {
          "thinking": "找出可行域的三個頂點，分別代入目標函數 $z = x + 3y$ 比較最大值。",
          "steps": [
            "可行域由 $y \\ge 0$、$x + y \\le 6$、$y \\le \\frac{1}{2}x$ 圍成（自動滿足 $x \\ge 2y \\ge 0$），是一個三角形區域。",
            "求三個頂點坐標：① $(0, 0)$；② $x + y = 6$ 與 $y = 0$ 交於 $(6, 0)$；③ $x + y = 6$ 與 $x = 2y$ 聯立得 $3y = 6 \\implies (4, 2)$。",
            "分別代入目標函數 $z = x + 3y$：",
            "在 $(0, 0)$ 處 $z = 0$；在 $(6, 0)$ 處 $z = 6$；在 $(4, 2)$ 處 $z = 4 + 3(2) = 10$。",
            "故目標 $x + 3y$ 的最大值為 $10$（在 $(4, 2)$ 處取得）。"
          ],
          "ans": "D",
          "quickTip": "目標 $x + 3y$ 希望 $y$ 越大越好、$x+y$ 也越大越好，直接聯立 $x+y=6$ 與 $x=2y$ 得 $(4,2)$，代入得 $10$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：拖動目標值 $z = x + 3y$，觀察直線滑過三角形可行域
            </div>
            <div id="vis-mw-q14" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>目標值 $z$：</label>
              <input type="range" id="mwQ14Slider" min="0" max="14" value="10" step="0.5">
              <span class="ival" id="mwQ14Val">z = 10.0</span>
            </div>
            <div class="step-txt" id="mwQ14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mw-q14');
          const slider = host.querySelector('#mwQ14Slider');
          const valLbl = host.querySelector('#mwQ14Val');
          const info = host.querySelector('#mwQ14Info');

          function update(z) {
            const W = 340, H = 200, ox = 42, oy = 172, sc = 36;
            const sx = u => ox + u * sc;
            const sy = u => oy - u * sc;
            // Line x + 3y = z => y = (z - x)/3
            const xA = -0.5, yA = (z - xA) / 3;
            const xB = 7.5, yB = (z - xB) / 3;
            const isMax = Math.abs(z - 10) < 0.01;
            const isFeasible = z <= 10 + 1e-6;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="190" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="18" y1="${oy}" x2="${W-12}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="12" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.3"/>
                <polygon points="${sx(0)},${sy(0)} ${sx(6)},${sy(0)} ${sx(4)},${sy(2)}" fill="rgba(13,148,136,0.20)" stroke="#0d9488" stroke-width="2.2"/>
                <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(6.8)}" y2="${sy(3.4)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="${sx(2)}" y1="${sy(4)}" x2="${sx(6.5)}" y2="${sy(-0.5)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="${sx(xA).toFixed(1)}" y1="${sy(yA).toFixed(1)}" x2="${sx(xB).toFixed(1)}" y2="${sy(yB).toFixed(1)}" stroke="${isFeasible ? '#e11d48' : '#94a3b8'}" stroke-width="2.4"/>
                <circle cx="${sx(0)}" cy="${sy(0)}" r="3.5" fill="#0d9488"/>
                <text x="${sx(0)-18}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#475569">(0,0)</text>
                <circle cx="${sx(6)}" cy="${sy(0)}" r="3.5" fill="#0d9488"/>
                <text x="${sx(6)-12}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#475569">(6,0)</text>
                <circle cx="${sx(4)}" cy="${sy(2)}" r="4.8" fill="${isMax ? '#059669' : '#0d9488'}"/>
                <text x="${sx(4)+6}" y="${sy(2)-6}" font-size="11" font-weight="800" fill="#0f766e">(4,2) ★</text>
                <text x="${sx(5.3)}" y="${sy(3.1)}" font-size="9.5" fill="#64748b">x = 2y</text>
                <text x="${sx(2.1)}" y="${sy(3.8)}" font-size="9.5" fill="#64748b">x + y = 6</text>
              </svg>
            `;
            valLbl.textContent = `z = ${z.toFixed(1)}` + (isMax ? ' (最大)' : '');
            info.innerHTML = isMax
              ? '<span style="color:#059669; font-weight:800;">★ 直線 $x + 3y = 10$ 恰過頂點 $(4, 2)$，達最大值 $10$！</span>'
              : (isFeasible ? `直線 $x + 3y = ${z.toFixed(1)}$ 與可行域有交點（可行）` : `<span style="color:#e11d48;">直線 $x + 3y = ${z.toFixed(1)}$ 已脫離可行域（不可行）</span>`);
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(10);
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "絕對值函數 · 數軸距離的幾何意義",
        "score": "4分",
        "q": "函數 $f(x) = |x - 1| + |x + 1|$。方程 $f(x) = 2$ 的解集為 $(\\quad)$。",
        "options": [
          "A. $[-1, 1]$",
          "B. $\\{-1, 1\\}$",
          "C. $\\{0\\}$",
          "D. $(-1, 1)$",
          "E. $\\mathbb{R}$"
        ],
        "knowledge": {
          "formulas": [
            "|x - a| + |x - b| \\ge |a - b| \\quad (\\text{等號成立} \\iff x \\text{ 介於 } a, b \\text{ 之間，含端點})"
          ],
          "points": [
            "<b>幾何意義秒解</b>：$|x - 1| + |x + 1|$ 表示數軸上點 $x$ 到 $1$ 與到 $-1$ 的距離之和。兩定點間距離恰為 $1 - (-1) = 2$，故只有當 $x$ 落在線段 $[-1, 1]$ 上（含端點）時，距離和等於 $2$！"
          ],
          "pitfall": "端點 $x = -1$ 與 $x = 1$ 代入均滿足 $f(\\pm 1) = 2$，解集為閉區間 $[-1, 1]$，切勿漏掉端點錯選 D！"
        },
        "solution": {
          "thinking": "利用絕對值的幾何意義（數軸上到兩定點的距離和）或分三段討論求解。",
          "steps": [
            "<b>幾何法</b>：$|x - 1| + |x + 1|$ 為數軸上點 $x$ 到點 $1$ 與 $-1$ 的距離之和。",
            "由於點 $-1$ 與點 $1$ 之間的距離為 $2$，由三角不等式恆有 $f(x) \\ge 2$。",
            "當且僅當點 $x$ 位於 $-1$ 與 $1$ 之間（包含兩端點）時，距離之和恰好等於 $2$。",
            "故方程 $f(x) = 2$ 的解集為閉區間 $[-1, 1]$。"
          ],
          "ans": "A",
          "quickTip": "「到 $-1$ 和 $1$ 的距離和 $= 2$」，就是整條線段 $[-1, 1]$（平底鍋函數的鍋底），秒選 A！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "解答題 第16題",
        "topic": "遞推數列 · 累加法求通項與一元二次方程",
        "score": "8分",
        "q": "數列滿足 $a_1 = 1$，$a_{n+1} - a_n = 2n + 1$。<br>(a) 以累加方法求 $a_n$。(4分)<br>(b) 若 $a_n + a_{n+1} = 85$，求正整數 $n$。(4分)",
        "knowledge": {
          "formulas": [
            "a_n = a_1 + \\sum_{k=1}^{n-1} (a_{k+1} - a_k) \\quad (n \\ge 2)",
            "1 + 3 + 5 + \\cdots + (2n - 1) = n^2"
          ],
          "points": [
            "<b>累加法適用型態</b>：凡是相鄰兩項之差 $a_{n+1} - a_n = f(n)$ 為已知函數，均可用累加法消去中間項求 $a_n$。",
            "<b>首項驗證不可省</b>：累加法預設 $n \\ge 2$，求出結果後務必代入 $n = 1$ 驗證是否與 $a_1 = 1$ 一致！"
          ],
          "pitfall": "累加下標是從 $k = 1$ 到 $k = n - 1$（共 $n - 1$ 項），不是到 $n$！在 (b) 中解出 $n = 6$ 或 $n = -7$ 後，務必說明因 $n$ 為正整數故捨去 $-7$。"
        },
        "solution": {
          "thinking": "(a) 將 $a_{k+1} - a_k = 2k + 1$ 從 $k = 1$ 累加到 $n - 1$ 並用等差數列求和；(b) 代入 $a_n = n^2$ 解一元二次方程並篩選正整數解。",
          "steps": [
            "(a) 當 $n \\ge 2$ 時，由遞推式 $a_{k+1} - a_k = 2k + 1$，對 $k = 1, 2, \\dots, n - 1$ 累加得：",
            "$$a_n - a_1 = \\sum_{k=1}^{n-1} (2k + 1) = 3 + 5 + \\cdots + (2n - 1)$$",
            "此為首項 $3$、末項 $2n - 1$、共 $n - 1$ 項的等差數列之和：",
            "$$a_n = 1 + \\frac{(n - 1)\\big(3 + (2n - 1)\\big)}{2} = 1 + (n - 1)(n + 1) = n^2$$",
            "檢驗 $n = 1$：$1^2 = 1 = a_1$，亦符合。故對所有正整數 $n$，通項為 $a_n = n^2$。",
            "(b) 代入通項 $a_n = n^2$ 與 $a_{n+1} = (n + 1)^2$，得 $n^2 + (n + 1)^2 = 85$。",
            "展開整理：$2n^2 + 2n + 1 = 85 \\implies 2n^2 + 2n - 84 = 0 \\implies n^2 + n - 42 = 0$。",
            "因式分解得 $(n - 6)(n + 7) = 0$，解得 $n = 6$ 或 $n = -7$。",
            "因 $n$ 為正整數，故 $n = 6$。"
          ],
          "ans": "(a) $a_n = n^2$；(b) $n = 6$",
          "quickTip": "連續奇數之和就是平方數：$1 + 3 + 5 + \\cdots + (2n-1) = n^2$；驗算 (b)：$6^2 + 7^2 = 36 + 49 = 85$，完全正確！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "解答題 第17題",
        "topic": "多項式除法與因式定理 · 待定係數與求實根",
        "score": "8分",
        "q": "$f(x) = x^3 + ax^2 + bx - 2$ 可被 $x^2 + x - 2$ 整除。<br>(a) 求 $a$ 及 $b$。(4分)<br>(b) 求 $f$ 的所有實根。(4分)",
        "knowledge": {
          "formulas": [
            "x^2 + x - 2 = (x - 1)(x + 2)",
            "f(x) \\text{ 可被 } (x - r) \\text{ 整除} \\iff f(r) = 0"
          ],
          "points": [
            "<b>待定商式法（最快）</b>：因 $f(x)$ 是首一三次多項式、除式是首一二次多項式，商式必為 $x + u$。比較常數項 $-2u = -2$ 立刻得 $u = 1$，展開即同時得 $a, b$ 與完全因式分解！",
            "<b>因式定理法（雙重驗證）</b>：將 $x^2 + x - 2$ 分解為 $(x - 1)(x + 2)$，則 $f(1) = 0$ 且 $f(-2) = 0$，聯立解出 $a, b$。"
          ],
          "pitfall": "在 (b) 中別忘了三個實根要完整列出（$-2, -1, 1$），不要漏掉商式給出的根 $x = -1$！"
        },
        "solution": {
          "thinking": "(a) 設商式為 $x + u$，比較常數項與各次項係數求出 $u, a, b$；(b) 將 $f(x)$ 完全因式分解列出全部實根。",
          "steps": [
            "(a) 因 $f(x) = x^3 + ax^2 + bx - 2$ 為首一三次多項式，且可被 $x^2 + x - 2$ 整除，故可設商式為 $x + u$：",
            "$$x^3 + ax^2 + bx - 2 = (x^2 + x - 2)(x + u)$$",
            "比較常數項得 $-2u = -2 \\implies u = 1$。",
            "展開右式：$(x^2 + x - 2)(x + 1) = x^3 + 2x^2 - x - 2$。",
            "比較同次項係數，得 $a = 2$，$b = -1$。",
            "(b) 將二次因式分解：$x^2 + x - 2 = (x - 1)(x + 2)$。",
            "因此 $f(x) = (x - 1)(x + 2)(x + 1)$。",
            "令 $f(x) = 0$，得 $f$ 的所有實根為 $x = -2, -1, 1$。"
          ],
          "ans": "(a) $a = 2, \\ b = -1$；(b) $-2, -1, 1$",
          "quickTip": "用因式定理秒驗：$f(1) = 1 + 2 - 1 - 2 = 0$，$f(-2) = -8 + 8 + 2 - 2 = 0$，$f(-1) = -1 + 2 + 1 - 2 = 0$，百分百無誤！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "解答題 第18題",
        "topic": "解三角形 · 餘弦定理、面積公式與正弦定理",
        "score": "8分",
        "q": "三角形邊長 $a = 4$，$b = 5$，$c = \\sqrt{21}$。<br>(a) 求 $C$ 及面積。(4分)<br>(b) 求外接圓半徑 $R$。(4分)",
        "knowledge": {
          "formulas": [
            "\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}",
            "S = \\frac{1}{2}ab\\sin C, \\quad \\frac{c}{\\sin C} = 2R"
          ],
          "points": [
            "<b>已知三邊先用餘弦定理</b>：由三邊長直接求 $\\cos C = \\frac{1}{2}$，因 $C \\in (0^\\circ, 180^\\circ)$ 唯一確定 $C = 60^\\circ$。",
            "<b>正弦定理求外接圓半徑</b>：千萬記得是 $\\frac{c}{\\sin C} = 2R$（有係數 $2$！），最後要除以 $2$ 才是 $R$。"
          ],
          "pitfall": "最易忘記正弦定理右邊是 $2R$ 而非 $R$，若忘記除以 $2$ 會錯算成 $2\\sqrt{7}$！"
        },
        "solution": {
          "thinking": "(a) 套用餘弦定理求角 $C$，再用兩邊夾角公式求面積；(b) 套用正弦定理 $\\frac{c}{\\sin C} = 2R$ 求外接圓半徑。",
          "steps": [
            "(a) 由餘弦定理：$$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{4^2 + 5^2 - (\\sqrt{21})^2}{2 \\times 4 \\times 5} = \\frac{16 + 25 - 21}{40} = \\frac{20}{40} = \\frac{1}{2}$$",
            "因 $0^\\circ < C < 180^\\circ$，故 $C = 60^\\circ$（即 $\\frac{\\pi}{3}$）。",
            "三角形面積為：$S = \\frac{1}{2}ab\\sin C = \\frac{1}{2} \\times 4 \\times 5 \\times \\sin 60^\\circ = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}$。",
            "(b) 由正弦定理 $2R = \\dfrac{c}{\\sin C}$，代入得：",
            "$$2R = \\frac{\\sqrt{21}}{\\sin 60^\\circ} = \\frac{\\sqrt{21}}{\\frac{\\sqrt{3}}{2}} = 2\\sqrt{7}$$",
            "故外接圓半徑 $R = \\sqrt{7}$。"
          ],
          "ans": "(a) $C = 60^\\circ$（或 $\\frac{\\pi}{3}$），面積 $5\\sqrt{3}$；(b) $R = \\sqrt{7}$",
          "quickTip": "用面積公式 $R = \\frac{abc}{4S}$ 交叉驗算：$R = \\frac{4 \\times 5 \\times \\sqrt{21}}{4 \\times 5\\sqrt{3}} = \\sqrt{7}$，一秒驗證無誤！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "解答題 第19題",
        "topic": "數學歸納法 · 階乘級數求和與不等式",
        "score": "8分",
        "q": "設 $n$ 為正整數。<br>(a) 用數學歸納法證明 $\\displaystyle\\sum_{k=1}^{n} \\frac{k}{(k+1)!} = 1 - \\frac{1}{(n+1)!}$。(6分)<br>(b) 使上述和大於 $\\dfrac{99}{100}$ 的最小正整數 $n$ 為何？(2分)",
        "knowledge": {
          "formulas": [
            "(m + 2)! = (m + 2) \\cdot (m + 1)!",
            "\\frac{1}{(m+1)!} - \\frac{m+1}{(m+2)!} = \\frac{(m+2) - (m+1)}{(m+2)!} = \\frac{1}{(m+2)!}"
          ],
          "points": [
            "<b>階乘通分核心</b>：將 $\\frac{1}{(m+1)!}$ 分子分母同乘 $(m+2)$ 化為 $\\frac{m+2}{(m+2)!}$，即可順利與新增項合併！",
            "<b>裂項背景直覺</b>：其實 $\\frac{k}{(k+1)!} = \\frac{(k+1)-1}{(k+1)!} = \\frac{1}{k!} - \\frac{1}{(k+1)!}$，但題目明確規定「用歸納法證明」，必須完整寫出奠基、假設與遞推三步驟！"
          ],
          "pitfall": "在 (b) 中解出 $(n+1)! > 100$，因 $5! = 120 > 100$，是 $n + 1 = 5$，故 $n = 4$，切勿粗心答成 $n = 5$！"
        },
        "solution": {
          "thinking": "(a) 按標準數學歸納法三步驟，在遞推步利用 $(m+2)! = (m+2)(m+1)!$ 通分合併；(b) 將不等式化為 $(n+1)! > 100$ 逐項試算最小 $n$。",
          "steps": [
            "(a) ① <b>奠基</b>：當 $n = 1$ 時，左式 $= \\frac{1}{2!} = \\frac{1}{2}$，右式 $= 1 - \\frac{1}{2!} = \\frac{1}{2}$，左右相等，命題成立。",
            "② <b>歸納假設</b>：假設當 $n = m$（$m \\in \\mathbb{Z}^+$）時命題成立，即 $\\displaystyle\\sum_{k=1}^{m} \\frac{k}{(k+1)!} = 1 - \\frac{1}{(m+1)!}$。",
            "③ <b>歸納遞推</b>：當 $n = m + 1$ 時，利用歸納假設：",
            "$$\\sum_{k=1}^{m+1} \\frac{k}{(k+1)!} = \\left(1 - \\frac{1}{(m+1)!}\\right) + \\frac{m+1}{(m+2)!}$$",
            "因 $\\frac{1}{(m+1)!} = \\frac{m+2}{(m+2)!}$，通分合併得：",
            "$$= 1 - \\frac{m+2}{(m+2)!} + \\frac{m+1}{(m+2)!} = 1 - \\frac{1}{(m+2)!}$$",
            "故命題對 $n = m + 1$ 亦成立。由數學歸納法原理，等式對所有正整數 $n$ 成立。",
            "(b) 依題意 $1 - \\frac{1}{(n+1)!} > \\frac{99}{100} \\iff \\frac{1}{(n+1)!} < \\frac{1}{100} \\iff (n+1)! > 100$。",
            "計算階乘：$4! = 24 < 100$，$5! = 120 > 100$，故 $n + 1 \\ge 5 \\implies n \\ge 4$，最小正整數為 $n = 4$。"
          ],
          "ans": "(a) 證畢；(b) $n = 4$",
          "quickTip": "記住前幾個階乘值：$3!=6, 4!=24, 5!=120$；看到 $(n+1)! > 100$ 立刻反應 $n+1=5 \\implies n=4$！"
        }
      },
      {
        "year": "Mock W",
        "paper": "正卷",
        "qNum": "解答題 第20題",
        "topic": "解析幾何 · 橢圓標準方程與焦半徑性質",
        "score": "8分",
        "q": "橢圓中心在原點，長軸在 $x$ 軸上，經過 $(3, 0)$、$(0, \\sqrt{5})$。<br>(a) 求方程與焦點。(3分)<br>(b) 求橢圓上滿足 $|PF_1 - PF_2| = 2$ 的所有點 $P$。(5分)",
        "knowledge": {
          "formulas": [
            "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad c = \\sqrt{a^2 - b^2}",
            "PF_1 + PF_2 = 2a, \\quad PF_1^2 - PF_2^2 = 4cx",
            "PF_1 = a + ex, \\quad PF_2 = a - ex \\quad \\left(e = \\frac{c}{a}\\right)"
          ],
          "points": [
            "<b>焦點距離平方差神技</b>：$PF_1^2 - PF_2^2 = [(x+c)^2 + y^2] - [(x-c)^2 + y^2] = 4cx$！配合 $PF_1 + PF_2 = 2a$ 與 $|PF_1 - PF_2| = 2$，一步解出 $x$！",
            "<b>四點對稱性</b>：由於條件含絕對值 $|PF_1 - PF_2| = 2$，橢圓關於 $x, y$ 軸皆對稱，解出 $x = \\pm\\frac{3}{2}$ 與 $y = \\pm\\frac{\\sqrt{15}}{2}$ 後共有 $4$ 個點！"
          ],
          "pitfall": "切勿忘記正負號彼此獨立，總共是四個象限的 $4$ 個點，而非只有 $2$ 個點！"
        },
        "solution": {
          "thinking": "(a) 直接由頂點讀出 $a, b$ 並算 $c$；(b) 結合橢圓定義 $PF_1 + PF_2 = 6$ 與平方差 $PF_1^2 - PF_2^2 = 8x$ 求出 $x$，再代回橢圓方程求 $y$。",
          "steps": [
            "(a) 橢圓中心在原點且長軸在 $x$ 軸上，過頂點 $(3, 0)$ 與 $(0, \\sqrt{5})$，故 $a = 3, \\ b = \\sqrt{5}$。",
            "標準方程為：$$\\frac{x^2}{9} + \\frac{y^2}{5} = 1$$",
            "由 $c = \\sqrt{a^2 - b^2} = \\sqrt{9 - 5} = 2$，得兩焦點為 $F_1(-2, 0)$、$F_2(2, 0)$。",
            "(b) 設 $P(x, y)$ 在橢圓上。由橢圓定義知 $PF_1 + PF_2 = 2a = 6$。",
            "又 $|PF_1 - PF_2| = 2$，兩式相乘得 $|PF_1^2 - PF_2^2| = (PF_1 + PF_2)|PF_1 - PF_2| = 6 \\times 2 = 12$。",
            "另一方面，$PF_1^2 - PF_2^2 = \\big[(x + 2)^2 + y^2\\big] - \\big[(x - 2)^2 + y^2\\big] = 8x$。",
            "故 $|8x| = 12 \\implies x = \\pm\\frac{3}{2}$。",
            "代回橢圓方程：$\\frac{(\\pm 3/2)^2}{9} + \\frac{y^2}{5} = 1 \\implies \\frac{1}{4} + \\frac{y^2}{5} = 1 \\implies y^2 = \\frac{15}{4} \\implies y = \\pm\\frac{\\sqrt{15}}{2}$。",
            "因此所有滿足條件的點 $P$ 共 $4$ 個：$\\left(\\frac{3}{2}, \\frac{\\sqrt{15}}{2}\\right)$、$\\left(\\frac{3}{2}, -\\frac{\\sqrt{15}}{2}\\right)$、$\\left(-\\frac{3}{2}, \\frac{\\sqrt{15}}{2}\\right)$、$\\left(-\\frac{3}{2}, -\\frac{\\sqrt{15}}{2}\\right)$。"
          ],
          "ans": "(a) $\\frac{x^2}{9} + \\frac{y^2}{5} = 1$，焦點 $(\\pm 2, 0)$；(b) $\\left(\\pm\\frac{3}{2}, \\pm\\frac{\\sqrt{15}}{2}\\right)$（正負號獨立，共 4 點）",
          "quickTip": "用焦半徑公式秒算：$|PF_1 - PF_2| = |2ex| = 2 \\cdot \\frac{2}{3}|x| = \\frac{4}{3}|x| = 2 \\implies |x| = \\frac{3}{2}$，一步到位！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：沿橢圓拖動點 $P$，觀察焦半徑差 $|PF_1 - PF_2| = \\frac{4}{3}|x|$
            </div>
            <div id="vis-mw-q20" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>離心角 $\\theta$：</label>
              <input type="range" id="mwQ20Slider" min="0" max="360" value="60" step="2">
              <span class="ival" id="mwQ20Val">60°</span>
            </div>
            <div class="step-txt" id="mwQ20Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mw-q20');
          const slider = host.querySelector('#mwQ20Slider');
          const valLbl = host.querySelector('#mwQ20Val');
          const info = host.querySelector('#mwQ20Info');

          function update(deg) {
            const rad = deg * Math.PI / 180;
            const px = 3 * Math.cos(rad);
            const py = Math.sqrt(5) * Math.sin(rad);
            const pf1 = Math.hypot(px + 2, py);
            const pf2 = Math.hypot(px - 2, py);
            const diff = Math.abs(pf1 - pf2);

            const W = 340, H = 205, cx = 170, cy = 102, sc = 36;
            const sx = u => cx + u * sc;
            const sy = u => cy - u * sc;
            const ty = Math.sqrt(15) / 2;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.1"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.1"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${3*sc}" ry="${Math.sqrt(5)*sc}" fill="rgba(13,148,136,0.08)" stroke="#0d9488" stroke-width="2"/>
                <line x1="${sx(-1.5)}" y1="14" x2="${sx(-1.5)}" y2="${H-14}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="${sx(1.5)}" y1="14" x2="${sx(1.5)}" y2="${H-14}" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>
                <circle cx="${sx(1.5)}" cy="${sy(ty)}" r="3.2" fill="#059669" opacity="0.7"/>
                <circle cx="${sx(1.5)}" cy="${sy(-ty)}" r="3.2" fill="#059669" opacity="0.7"/>
                <circle cx="${sx(-1.5)}" cy="${sy(ty)}" r="3.2" fill="#059669" opacity="0.7"/>
                <circle cx="${sx(-1.5)}" cy="${sy(-ty)}" r="3.2" fill="#059669" opacity="0.7"/>
                <line x1="${sx(-2)}" y1="${sy(0)}" x2="${sx(px).toFixed(1)}" y2="${sy(py).toFixed(1)}" stroke="#e11d48" stroke-width="1.9"/>
                <line x1="${sx(2)}" y1="${sy(0)}" x2="${sx(px).toFixed(1)}" y2="${sy(py).toFixed(1)}" stroke="#2563eb" stroke-width="1.9"/>
                <circle cx="${sx(-2)}" cy="${sy(0)}" r="3.8" fill="#e11d48"/>
                <text x="${sx(-2)-18}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#e11d48">F1(-2,0)</text>
                <circle cx="${sx(2)}" cy="${sy(0)}" r="3.8" fill="#2563eb"/>
                <text x="${sx(2)-10}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#2563eb">F2(2,0)</text>
                <circle cx="${sx(px).toFixed(1)}" cy="${sy(py).toFixed(1)}" r="4.8" fill="#0f172a"/>
                <text x="${(sx(px)+7).toFixed(1)}" y="${(sy(py)-5).toFixed(1)}" font-size="10.5" font-weight="800" fill="#0f172a">P</text>
              </svg>
            `;
            const isTarget = Math.abs(diff - 2) < 0.08;
            valLbl.textContent = `${deg}°` + (isTarget ? ' ★' : '');
            info.innerHTML = `$PF_1 = ${pf1.toFixed(2)},\\ PF_2 = ${pf2.toFixed(2)}$，$|PF_1 - PF_2| = <b>${diff.toFixed(2)}</b>$` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ 命中目標！$|x| = \\frac{3}{2}$，$|PF_1 - PF_2| = 2$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(60);
        }
      }
    ]
  });
})();
