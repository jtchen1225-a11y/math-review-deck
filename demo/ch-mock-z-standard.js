/* 澳門四校聯考數學模擬卷 Mock Z · 正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock Z 正卷",
    year: "Mock Z",
    paper: "正卷",
    title: "澳門四校聯考 數學模擬卷 Mock Z 正卷",
    color: "#0284c7",
    sections: ["選擇題 1~15 題", "解答題 16~20 題"],
    slides: [
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合運算 · 聯集與元素個數",
        "score": "4分",
        "q": "設集合 $A = \\{1, 2, 3\\}$，$B = \\{1, 2, 3, 4\\}$，則 $A \\cup B$ 的元素個數為 $(\\quad)$。",
        "options": [
          "A. $4$",
          "B. $3$",
          "C. $7$",
          "D. $1$",
          "E. $0$"
        ],
        "knowledge": {
          "formulas": [
            "A \\subseteq B \\implies A \\cup B = B",
            "|A \\cup B| = |A| + |B| - |A \\cap B|"
          ],
          "points": [
            "<b>集合互異性</b>：聯集 $A \\cup B$ 合併兩集合所有元素，但重複元素只計算一次。",
            "<b>子集性質</b>：因 $A$ 的每個元素皆屬於 $B$，故 $A \\subseteq B$，直接得 $A \\cup B = B$。"
          ],
          "pitfall": "切勿把兩集合元素個數直接相加 $3 + 4 = 7$，忽略了公共元素 $\\{1, 2, 3\\}$ 的重複計算！"
        },
        "solution": {
          "thinking": "觀察集合 $A$ 與 $B$ 的包含關係，直接寫出聯集並計算元素個數。",
          "steps": [
            "集合 $A = \\{1, 2, 3\\}$ 為集合 $B = \\{1, 2, 3, 4\\}$ 的子集，即 $A \\subseteq B$。",
            "因此 $A \\cup B = B = \\{1, 2, 3, 4\\}$。",
            "故 $A \\cup B$ 的元素個數為 $4$。"
          ],
          "ans": "A",
          "quickTip": "一眼看出 $A \\subseteq B$，聯集取較大集合 $B$，元素個數為 $4$，秒選 A！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "一元二次方程 · 兩根之差與韋達定理",
        "score": "4分",
        "q": "方程 $x^2 - 2x - 3 = 0$ 的兩根之差的絕對值為 $(\\quad)$。",
        "options": [
          "A. $2$",
          "B. $3$",
          "C. $4$",
          "D. $1$",
          "E. $6$"
        ],
        "knowledge": {
          "formulas": [
            "|x_1 - x_2| = \\sqrt{(x_1 + x_2)^2 - 4x_1 x_2} = \\frac{\\sqrt{\\Delta}}{|a|}"
          ],
          "points": [
            "<b>十字相乘法</b>：係數簡單時直接因式分解求兩根最快。",
            "<b>通用根差公式</b>：$|x_1 - x_2| = \\frac{\\sqrt{b^2 - 4ac}}{|a|}$，不必求根也能一步算距離。"
          ],
          "pitfall": "兩根分別為 $3$ 與 $-1$，計算距離時是 $|3 - (-1)| = 4$，切勿誤算為 $3 - 1 = 2$！"
        },
        "solution": {
          "thinking": "對一元二次方程因式分解求出兩根，再計算兩根之差的絕對值。",
          "steps": [
            "將方程因式分解：$(x - 3)(x + 1) = 0$。",
            "解得兩根為 $x_1 = 3$，$x_2 = -1$。",
            "兩根之差的絕對值為 $|3 - (-1)| = 4$。"
          ],
          "ans": "C",
          "quickTip": "直接套用根差公式 $\\frac{\\sqrt{(-2)^2 - 4(1)(-3)}}{1} = \\sqrt{16} = 4$，無需怕正負號出錯！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "立體幾何 · 圓錐與圓柱體積比",
        "score": "4分",
        "q": "圓錐與圓柱的底面積及高相同，則圓錐體積與圓柱體積之比為 $(\\quad)$。",
        "options": [
          "A. $1:2$",
          "B. $2:3$",
          "C. $3:1$",
          "D. $1:1$",
          "E. $1:3$"
        ],
        "knowledge": {
          "formulas": [
            "V_{\\text{圓錐}} = \\frac{1}{3} S h, \\quad V_{\\text{圓柱}} = S h"
          ],
          "points": [
            "<b>等底等高體積關係</b>：任意錐體（圓錐、角錐）體積均為同底同高柱體體積的 $\\frac{1}{3}$。"
          ],
          "pitfall": "審題注意順序是「圓錐體積與圓柱體積之比」，即 $1:3$，切勿選成 $3:1$！"
        },
        "solution": {
          "thinking": "設共同底面積為 $S$、高為 $h$，代入體積公式作比。",
          "steps": [
            "設底面積為 $S$、高為 $h$，則圓錐體積為 $V_{\\text{圓錐}} = \\frac{1}{3}Sh$，圓柱體積為 $V_{\\text{圓柱}} = Sh$。",
            "故 $V_{\\text{圓錐}} : V_{\\text{圓柱}} = \\frac{1}{3}Sh : Sh = 1 : 3$。"
          ],
          "ans": "E",
          "quickTip": "「等底等高，錐是柱的三分之一」，確認順序為「錐 : 柱 = 1 : 3」，秒選 E！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "指數運算 · 乘法公式與化簡",
        "score": "4分",
        "q": "若 $a > 0$，則 $(a^{1/4} + a^{-1/4})^2 - (a^{1/4} - a^{-1/4})^2 = (\\quad)$。",
        "options": [
          "A. $2$",
          "B. $4$",
          "C. $0$",
          "D. $4\\sqrt{a}$",
          "E. $4a$"
        ],
        "knowledge": {
          "formulas": [
            "(u + v)^2 - (u - v)^2 = 4uv",
            "a^m \\cdot a^{-m} = a^0 = 1 \\quad (a > 0)"
          ],
          "points": [
            "<b>恆等式秒殺</b>：令 $u = a^{1/4}, v = a^{-1/4}$，兩完全平方相減必消去平方項，只剩 $4uv$。",
            "<b>互為倒數相乘得 $1$</b>：$a^{1/4} \\cdot a^{-1/4} = 1$，結果與 $a$ 無關！"
          ],
          "pitfall": "展開減去第二個平方時，$-(-2uv) = +2uv$，合計為 $+4uv$，切勿誤算為 $2$ 或 $0$！"
        },
        "solution": {
          "thinking": "利用恆等式 $(u + v)^2 - (u - v)^2 = 4uv$ 或平方差公式直接化簡。",
          "steps": [
            "令 $u = a^{1/4}$，$v = a^{-1/4}$，則原式 $= (u + v)^2 - (u - v)^2 = 4uv$。",
            "代入 $u, v$ 得 $4 \\cdot a^{1/4} \\cdot a^{-1/4} = 4 \\cdot a^0 = 4$。"
          ],
          "ans": "B",
          "quickTip": "特值法驗算：令 $a = 1$，原式 $= (1 + 1)^2 - (1 - 1)^2 = 4 - 0 = 4$；再看選項，令 $a = 16$ 原式仍為 $4$，排除 D、E，秒選 B！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "對數運算 · 換底公式與指數互化",
        "score": "4分",
        "q": "若 $\\log_a b = 3$，其中 $a, b > 0$ 且 $a, b \\ne 1$，則 $\\log_{ab} a = (\\quad)$。",
        "options": [
          "A. $\\frac{1}{3}$",
          "B. $3$",
          "C. $4$",
          "D. $\\frac{1}{4}$",
          "E. $\\frac{3}{4}$"
        ],
        "knowledge": {
          "formulas": [
            "\\log_a b = 3 \\iff b = a^3",
            "\\log_{a^k} a = \\frac{1}{k}, \\quad \\log_{ab} a = \\frac{1}{\\log_a(ab)} = \\frac{1}{1 + \\log_a b}"
          ],
          "points": [
            "<b>指對互化最直觀</b>：把 $b$ 換成 $a^3$，則底數 $ab = a^4$，一目了然！",
            "<b>倒數換底法</b>：$\\log_{ab} a = \\frac{1}{\\log_a(ab)} = \\frac{1}{1 + \\log_a b}$。"
          ],
          "pitfall": "注意 $\\log_a(ab) = \\log_a a + \\log_a b = 1 + 3 = 4$，別忘記 $\\log_a a = 1$ 而誤選 $\\frac{1}{3}$！"
        },
        "solution": {
          "thinking": "將對數條件轉為指數式 $b = a^3$，代入所求對數化簡。",
          "steps": [
            "由 $\\log_a b = 3$ 得 $b = a^3$。",
            "故 $ab = a \\cdot a^3 = a^4$（因 $a > 0$ 且 $a \\ne 1$，故 $a^4 \\ne 1$，底數有意義）。",
            "因此 $\\log_{ab} a = \\log_{a^4} a = \\frac{1}{4}$。"
          ],
          "ans": "D",
          "quickTip": "取特值 $a = 2, b = 8$，則 $ab = 16$，$\\log_{16} 2 = \\frac{1}{4}$，3 秒確認選 D！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "不等式 · 雙絕對值不等式與幾何意義",
        "score": "4分",
        "q": "不等式 $|x - 2| < |x + 2|$ 的解集為 $(\\quad)$。",
        "options": [
          "A. $(0, +\\infty)$",
          "B. $(-\\infty, 0)$",
          "C. $(-2, 2)$",
          "D. $[0, +\\infty)$",
          "E. $\\mathbb{R}$"
        ],
        "knowledge": {
          "formulas": [
            "|A| < |B| \\iff A^2 < B^2"
          ],
          "points": [
            "<b>兩邊非負直接平方</b>：絕對值必大於等於 $0$，平方去絕對值最安全快速。",
            "<b>數軸距離幾何意義</b>：$|x - 2| < |x - (-2)|$ 表示數軸上點 $x$ 到 $2$ 的距離小於到 $-2$ 的距離，即點 $x$ 在中點 $0$ 的右側！"
          ],
          "pitfall": "不等式為嚴格小於「$<$」，$x = 0$ 時兩邊相等（$2 = 2$）不成立，切勿誤選閉區間 $[0, +\\infty)$！"
        },
        "solution": {
          "thinking": "將非負不等式兩邊平方消去絕對值，展開整理成一次不等式。",
          "steps": [
            "因兩邊均非負，同時平方得 $(x - 2)^2 < (x + 2)^2$。",
            "展開得 $x^2 - 4x + 4 < x^2 + 4x + 4$。",
            "移項整理得 $8x > 0$，解得 $x > 0$，即解集為 $(0, +\\infty)$。"
          ],
          "ans": "A",
          "quickTip": "幾何直覺秒解：到 $2$ 比到 $-2$ 近 $\\iff$ 在中點 $0$ 右邊 $\\iff x > 0$，秒選 A！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "排列組合 · 分步計數與特殊職位選取",
        "score": "4分",
        "q": "從 $5$ 名不同學生中選 $3$ 人，其中一人當組長，其餘二人無職位之分，共有多少種選法？",
        "options": [
          "A. $10$",
          "B. $20$",
          "C. $30$",
          "D. $60$",
          "E. $15$"
        ],
        "knowledge": {
          "formulas": [
            "N = C_5^1 \\cdot C_4^2 = C_5^3 \\cdot C_3^1"
          ],
          "points": [
            "<b>先選特殊職位再選一般成員</b>：先從 $5$ 人中選 $1$ 位組長（$5$ 種），再從餘下 $4$ 人選 $2$ 位組員（$C_4^2 = 6$ 種）。",
            "<b>反向檢驗法</b>：也可先從 $5$ 人選 $3$ 人成組（$C_5^3 = 10$ 種），再由這 $3$ 人中指定 $1$ 位當組長（$3$ 種），共 $10 \\times 3 = 30$ 種。"
          ],
          "pitfall": "其餘二人「無職位之分」，屬組合數 $C_4^2 = 6$ 而非排列數 $A_4^2 = 12$，切勿多乘 $2!$ 誤選 $60$！"
        },
        "solution": {
          "thinking": "依分步計數原理，先選定組長，再從剩下的人中任選兩名組員。",
          "steps": [
            "第一步：從 $5$ 名學生中選出 $1$ 人擔任組長，有 $C_5^1 = 5$ 種方法。",
            "第二步：從餘下 $4$ 名學生中選出 $2$ 人作為無區別組員，有 $C_4^2 = \\frac{4 \\times 3}{2} = 6$ 種方法。",
            "由乘法原理，共有 $5 \\times 6 = 30$ 種選法。"
          ],
          "ans": "C",
          "quickTip": "兩種拆法互相驗算：$5 \\times C_4^2 = 30$ 且 $C_5^3 \\times 3 = 30$，萬無一失選 C！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "統計基礎 · 平均數與中位數",
        "score": "4分",
        "q": "五個數依序為 $1, 2, 3, 4, t$，且 $t \\ge 4$。若平均數比中位數多 $1$，則 $t = (\\quad)$。",
        "options": [
          "A. $5$",
          "B. $6$",
          "C. $8$",
          "D. $12$",
          "E. $10$"
        ],
        "knowledge": {
          "formulas": [
            "\\bar{x} = \\frac{x_1 + x_2 + x_3 + x_4 + x_5}{5}"
          ],
          "points": [
            "<b>由小到大排序定中位數</b>：因 $t \\ge 4$，數列 $1, 2, 3, 4, t$ 已經排好序，正中間第 $3$ 個數 $3$ 即為中位數。",
            "<b>總和轉化法</b>：平均數 $= 3 + 1 = 4$，故 $5$ 個數的總和必為 $5 \\times 4 = 20$。"
          ],
          "pitfall": "別忘記計算總和要乘以資料個數 $5$，求 $t$ 時應扣去前四數之和 $1+2+3+4 = 10$。"
        },
        "solution": {
          "thinking": "由已知排序確定中位數，推得平均數與五數總和，進而解出 $t$。",
          "steps": [
            "因 $1 < 2 < 3 < 4 \\le t$，五個數已由小到大排列，故中位數為第 $3$ 個數，即 $3$。",
            "由題意，平均數比中位數多 $1$，所以平均數 $\\bar{x} = 3 + 1 = 4$。",
            "五個數的總和為 $1 + 2 + 3 + 4 + t = 5 \\times 4 = 20$。",
            "解得 $10 + t = 20 \\implies t = 10$（滿足 $t \\ge 4$）。"
          ],
          "ans": "E",
          "quickTip": "把每數都減去平均數 $4$ 看偏差：$-3, -2, -1, 0, (t-4)$，偏差和為 $0 \\implies t - 4 = 6 \\implies t = 10$！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "二項式定理 · 展開式特定項係數",
        "score": "4分",
        "q": "$(2 + x)^4$ 的常數項與 $x^4$ 項係數之和為 $(\\quad)$。",
        "options": [
          "A. $16$",
          "B. $17$",
          "C. $8$",
          "D. $9$",
          "E. $32$"
        ],
        "knowledge": {
          "formulas": [
            "T_{r+1} = C_4^r \\cdot 2^{4-r} \\cdot x^r",
            "\\text{常數項} = f(0)"
          ],
          "points": [
            "<b>首尾項直讀</b>：常數項只需令 $x = 0$，得 $2^4 = 16$；最高次項 $x^4$ 只需看 $(x)^4$ 係數，為 $1$。"
          ],
          "pitfall": "常數項是 $2^4 = 16$，切勿誤算為 $2 \\times 4 = 8$！"
        },
        "solution": {
          "thinking": "分別求出 $(2 + x)^4$ 的常數項（$r = 0$）與 $x^4$ 項係數（$r = 4$），相加即得。",
          "steps": [
            "令 $x = 0$，得常數項為 $(2 + 0)^4 = 2^4 = 16$。",
            "展開式中 $x^4$ 項為 $C_4^4 \\cdot 2^0 \\cdot x^4 = 1 \\cdot x^4$，其係數為 $1$。",
            "兩者之和為 $16 + 1 = 17$。"
          ],
          "ans": "B",
          "quickTip": "首尾係數一眼看穿：$2^4 + 1^4 = 16 + 1 = 17$，秒選 B！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "解析幾何 · 兩圓相交與公共弦所在直線",
        "score": "4分",
        "q": "兩圓 $(x - 1)^2 + y^2 = 4$ 與 $(x + 1)^2 + y^2 = 4$ 的公共弦所在直線方程為 $(\\quad)$。",
        "options": [
          "A. $y = 0$",
          "B. $x = 1$",
          "C. $y = 1$",
          "D. $x = 0$",
          "E. $x + y = 0$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{兩圓方程相減（需先化為 } x^2 + y^2 \\text{ 係數相同）} \\implies \\text{公共弦所在直線方程}"
          ],
          "points": [
            "<b>兩圓相減法</b>：將兩圓一般式相減消去 $x^2, y^2$，立即得過兩交點的直線方程。",
            "<b>幾何對稱性</b>：兩圓半徑均為 $2$，圓心分別為 $(1, 0)$ 與 $(-1, 0)$，關於 $y$ 軸對稱，故公共弦必在對稱軸 $x = 0$ 上！"
          ],
          "pitfall": "注意 $y$ 軸的方程是 $x = 0$，而不是 $y = 0$（$y = 0$ 是 $x$ 軸、連心線）！"
        },
        "solution": {
          "thinking": "驗證兩圓相交後，將兩圓方程直接相減消去二次項即可得到公共弦所在直線。",
          "steps": [
            "兩圓圓心為 $O_1(1, 0)$、$O_2(-1, 0)$，圓心距 $d = 2$，半徑 $r_1 = r_2 = 2$，因 $|r_1 - r_2| < d < r_1 + r_2$，兩圓相交。",
            "將兩圓方程相減：$\\big[(x - 1)^2 + y^2\\big] - \\big[(x + 1)^2 + y^2\\big] = 4 - 4$。",
            "化簡得 $(x^2 - 2x + 1) - (x^2 + 2x + 1) = 0 \\implies -4x = 0 \\implies x = 0$。"
          ],
          "ans": "D",
          "quickTip": "等圓的公共弦即為兩圓心連線的垂直平分線：$(1,0)$ 與 $(-1,0)$ 的中垂線就是 $y$ 軸，方程 $x = 0$！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "解析幾何 · 直線與拋物線交點",
        "score": "4分",
        "q": "直線 $y = x$ 與拋物線 $y^2 = 4x$ 的兩個交點，其橫坐標之和為 $(\\quad)$。",
        "options": [
          "A. $4$",
          "B. $0$",
          "C. $2$",
          "D. $8$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "ax^2 + bx + c = 0 \\implies x_1 + x_2 = -\\frac{b}{a}"
          ],
          "points": [
            "<b>聯立消元</b>：將 $y = x$ 代入 $y^2 = 4x$ 得關於 $x$ 的二次方程。",
            "<b>韋達定理</b>：兩根之和 $x_1 + x_2$ 可直接由一次項係數讀出。"
          ],
          "pitfall": "解 $x^2 = 4x$ 時切勿直接約去 $x$ 而漏掉 $x = 0$ 這個交點（雖然不影響本題的和，但解交點題易掉根）！"
        },
        "solution": {
          "thinking": "聯立直線與拋物線方程消去 $y$，解出兩交點的橫坐標並求和。",
          "steps": [
            "將 $y = x$ 代入 $y^2 = 4x$，得 $x^2 = 4x$。",
            "移項因式分解：$x(x - 4) = 0$，解得 $x_1 = 0$，$x_2 = 4$。",
            "兩交點為 $(0, 0)$ 與 $(4, 4)$，橫坐標之和為 $0 + 4 = 4$。"
          ],
          "ans": "A",
          "quickTip": "聯立得 $x^2 - 4x = 0$，由韋達定理 $x_1 + x_2 = 4$，秒選 A！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "機率論 · 條件機率",
        "score": "4分",
        "q": "盒內有編號 $1$ 至 $8$ 的卡片，各一張。隨機取一張，已知編號大於 $4$，它是偶數的機率為 $(\\quad)$。",
        "options": [
          "A. $\\frac{1}{4}$",
          "B. $\\frac{3}{4}$",
          "C. $\\frac{1}{2}$",
          "D. $\\frac{3}{8}$",
          "E. $\\frac{5}{8}$"
        ],
        "knowledge": {
          "formulas": [
            "P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{n(A \\cap B)}{n(A)}"
          ],
          "points": [
            "<b>縮小樣本空間法</b>：「已知編號大於 $4$」即將樣本空間直接縮小為 $\\{5, 6, 7, 8\\}$，共 $4$ 張。",
            "<b>古典概型</b>：在縮小的空間中數出偶數 $\\{6, 8\\}$ 共 $2$ 張，比值即為條件機率。"
          ],
          "pitfall": "切勿誤算為 $P(A \\cap B) = \\frac{2}{8} = \\frac{1}{4}$！題目問的是「已知大於 $4$」的條件機率，分母是 $4$ 不是 $8$！"
        },
        "solution": {
          "thinking": "將「編號大於 $4$」作為新的等可能樣本空間，計算其中偶數所佔比例。",
          "steps": [
            "已知編號大於 $4$，條件樣本空間為 $A = \\{5, 6, 7, 8\\}$，共有 $n(A) = 4$ 個等可能結果。",
            "其中為偶數的事件為 $A \\cap B = \\{6, 8\\}$，共有 $n(A \\cap B) = 2$ 個結果。",
            "故所求條件機率為 $P(B \\mid A) = \\frac{2}{4} = \\frac{1}{2}$。"
          ],
          "ans": "C",
          "quickTip": "條件空間 $\\{5, 6, 7, 8\\}$ 剛好兩奇兩偶，偶數佔一半 $\\frac{1}{2}$，秒選 C！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "數列 · 等比數列的通項與整體代換",
        "score": "4分",
        "q": "等比數列公比為 $2$，已知 $a_2 + a_3 + a_4 = 28$，則 $a_5 = (\\quad)$。",
        "options": [
          "A. $16$",
          "B. $28$",
          "C. $56$",
          "D. $64$",
          "E. $32$"
        ],
        "knowledge": {
          "formulas": [
            "a_n = a_m \\cdot q^{n-m}"
          ],
          "points": [
            "<b>以 $a_2$ 為基準整體代換</b>：不必先求 $a_1$！直接設 $a_2 = t$，則 $a_3 = 2t, a_4 = 4t, a_5 = 8t$，減少計算步驟。"
          ],
          "pitfall": "注意 $a_5$ 與 $a_2$ 相差 $3$ 個公比（$2^3 = 8$），而非 $4$ 個公比，切勿誤算為 $64$！"
        },
        "solution": {
          "thinking": "設 $a_2 = t$，利用公比 $q = 2$ 表示 $a_3, a_4, a_5$，先解 $t$ 再求 $a_5$。",
          "steps": [
            "設 $a_2 = t$，因公比 $q = 2$，故 $a_3 = 2t$，$a_4 = 4t$。",
            "代入已知條件：$t + 2t + 4t = 28 \\implies 7t = 28 \\implies t = 4$。",
            "因此 $a_5 = a_2 \\cdot q^3 = 4 \\times 2^3 = 32$。"
          ],
          "ans": "E",
          "quickTip": "三項係數比 $1 : 2 : 4$（和為 $7$），$28 \\div 7 = 4$ 即為 $a_2$，故 $a_5 = 4 \\times 8 = 32$，秒選 E！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "線性規劃 · 可行域頂點法與含參最值",
        "score": "4分",
        "q": "在約束條件 $x \\ge 0, y \\ge 0, x + y \\le 4$ 下，目標函數 $z = x + ky$ 的最大值為 $8$，則實數 $k = (\\quad)$。",
        "options": [
          "A. $1$",
          "B. $2$",
          "C. $4$",
          "D. $-2$",
          "E. $\\frac{1}{2}$"
        ],
        "knowledge": {
          "formulas": [
            "\\text{線性目標函數在封閉凸多邊形可行域上的最值必在頂點處取得}"
          ],
          "points": [
            "<b>可行域頂點列舉</b>：不等式組圍成直角三角形，三個頂點為 $O(0, 0)$、$A(4, 0)$、$B(0, 4)$。",
            "<b>頂點代入比較</b>：三頂點對應目標值為 $0$、$4$、$4k$，欲使最大值為 $8$，必有 $4k = 8$。"
          ],
          "pitfall": "若 $k \\le 1$，則在 $(4, 0)$ 處取最大值 $4$，永遠達不到 $8$；因此最大值 $8$ 必然在 $(0, 4)$ 處取得！"
        },
        "solution": {
          "thinking": "畫出線性約束圍成的三角形可行域，計算三個頂點處的目標函數值並令最大者等於 $8$。",
          "steps": [
            "約束條件 $x \\ge 0, y \\ge 0, x + y \\le 4$ 構成以 $O(0, 0)$、$A(4, 0)$、$B(0, 4)$ 為頂點的封閉三角形區域。",
            "線性目標函數 $z = x + ky$ 的最大值必在三個頂點之一取得。",
            "分別代入頂點得：$z(0, 0) = 0$，$z(4, 0) = 4$，$z(0, 4) = 4k$。",
            "因最大目標值為 $8 > 4$，故最大值只能在 $(0, 4)$ 處取得，即 $4k = 8 \\implies k = 2$。"
          ],
          "ans": "B",
          "quickTip": "三頂點代入 $0, 4, 4k$，最大值為 $8$ 只能是 $4k = 8 \\implies k = 2$，秒選 B！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：拖動參數 $k$ 觀察目標函數 $z = x + ky$ 在可行域的最大值
            </div>
            <div id="vis-mz-q14" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>參數 $k$：</label>
              <input type="range" id="mzQ14Slider" min="-20" max="40" value="20" step="2">
              <span class="ival" id="mzQ14Val">k = 2.0</span>
            </div>
            <div class="step-txt" id="mzQ14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mz-q14');
          const slider = host.querySelector('#mzQ14Slider');
          const valLbl = host.querySelector('#mzQ14Val');
          const info = host.querySelector('#mzQ14Info');

          function update(v) {
            const k = v / 10;
            const z0 = 0, zA = 4, zB = 4 * k;
            const zMax = Math.max(z0, zA, zB);
            const bestPt = zB >= zA && zB >= z0 ? 'B(0,4)' : 'A(4,0)';
            const W = 340, H = 210, ox = 55, oy = 170, sc = 32;
            const sx = x => ox + x * sc;
            const sy = y => oy - y * sc;

            // Draw level line x + k*y = zMax
            let lx1, ly1, lx2, ly2;
            if (Math.abs(k) < 0.05) {
              lx1 = sx(zMax); ly1 = sy(-0.5); lx2 = sx(zMax); ly2 = sy(4.8);
            } else {
              lx1 = sx(-0.5); ly1 = sy((zMax - (-0.5)) / k);
              lx2 = sx(5.5);  ly2 = sy((zMax - 5.5) / k);
            }

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="20" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.4"/>
                <line x1="${ox}" y1="12" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.4"/>
                <polygon points="${sx(0)},${sy(0)} ${sx(4)},${sy(0)} ${sx(0)},${sy(4)}" fill="rgba(2,132,199,0.16)" stroke="#0284c7" stroke-width="2"/>
                <line x1="${lx1.toFixed(1)}" y1="${ly1.toFixed(1)}" x2="${lx2.toFixed(1)}" y2="${ly2.toFixed(1)}" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,3"/>
                <circle cx="${sx(0)}" cy="${sy(0)}" r="4" fill="#334155"/>
                <text x="${sx(0)-34}" y="${sy(0)+14}" font-size="10.5" font-weight="700" fill="#334155">O(0,0)</text>
                <circle cx="${sx(4)}" cy="${sy(0)}" r="${bestPt==='A(4,0)'?6:4.5}" fill="${bestPt==='A(4,0)'?'#e11d48':'#0284c7'}"/>
                <text x="${sx(4)+6}" y="${sy(0)+14}" font-size="10.5" font-weight="700" fill="#0284c7">A(4,0) z=4</text>
                <circle cx="${sx(0)}" cy="${sy(4)}" r="${bestPt==='B(0,4)'?6:4.5}" fill="${bestPt==='B(0,4)'?'#e11d48':'#0284c7'}"/>
                <text x="${sx(0)+8}" y="${sy(4)-4}" font-size="10.5" font-weight="700" fill="#e11d48">B(0,4) z=${zB.toFixed(1)}</text>
              </svg>
            `;
            const isTarget = Math.abs(k - 2) < 0.05;
            valLbl.textContent = `k = ${k.toFixed(1)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `最大目標值 $z_{\\max} = <b>${zMax.toFixed(1)}</b>$（在頂點 ${bestPt} 取得）` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ 當 $k = 2$ 時，最大目標值恰好為 $8$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(20);
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "函數性質 · 偶函數與單調性解方程",
        "score": "4分",
        "q": "已知 $f$ 為偶函數，且在 $[0, +\\infty)$ 上嚴格遞增。若 $f(x - 1) = f(2x + 1)$，則 $x = (\\quad)$。",
        "options": [
          "A. $0$ 或 $2$",
          "B. $-1$ 或 $1$",
          "C. $-2$",
          "D. $0$ 或 $-2$",
          "E. $0$"
        ],
        "knowledge": {
          "formulas": [
            "f(-u) = f(u) = f(|u|)",
            "\\text{偶函數且在 } [0, +\\infty) \\text{ 嚴格單調} \\implies \\big(f(u) = f(v) \\iff |u| = |v|\\big)"
          ],
          "points": [
            "<b>脫去 $f$ 轉絕對值</b>：對偶函數而言，$f(u) = f(|u|)$；又因在 $[0, +\\infty)$ 嚴格遞增（單射），故 $f(|u|) = f(|v|) \\iff |u| = |v|$！",
            "<b>兩類情況防漏解</b>：$|u| = |v|$ 等價於 $u = v$ 或 $u = -v$。"
          ],
          "pitfall": "若只寫 $x - 1 = 2x + 1$ 只會得出 $x = -2$ 而漏掉 $x = 0$（選項 C 是典型漏解陷阱）！"
        },
        "solution": {
          "thinking": "利用偶函數與非負半軸嚴格單調性，將函數方程轉化為絕對值方程 $|x - 1| = |2x + 1|$。",
          "steps": [
            "因 $f$ 為偶函數，有 $f(x - 1) = f(|x - 1|)$ 及 $f(2x + 1) = f(|2x + 1|)$。",
            "又 $f$ 在 $[0, +\\infty)$ 上嚴格遞增，故 $f(|x - 1|) = f(|2x + 1|) \\iff |x - 1| = |2x + 1|$。",
            "分兩種情況求解：",
            "① $x - 1 = 2x + 1 \\implies x = -2$；",
            "② $x - 1 = -(2x + 1) \\implies 3x = 0 \\implies x = 0$。",
            "綜上，$x = 0$ 或 $x = -2$。"
          ],
          "ans": "D",
          "quickTip": "代入檢驗最快：$x = 0$ 得 $f(-1) = f(1)$（偶函數必成立！），排除 C；$x = -2$ 得 $f(-3) = f(-3)$（必成立！），排除 A、B、E，秒選 D！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "解答題 第16題",
        "topic": "等差數列 · 通項公式與前 n 項和最值",
        "score": "8分",
        "q": "已知等差數列 $\\{a_n\\}$ 的首項為 $7$、公差為 $-2$。<br>(a) 求通項 $a_n$ 及前 $n$ 項和 $S_n$。(4分)<br>(b) 求正整數 $n$ 使 $S_n$ 最大，並求其最大值。(4分)",
        "knowledge": {
          "formulas": [
            "a_n = a_1 + (n - 1)d",
            "S_n = \\frac{n(a_1 + a_n)}{2} = na_1 + \\frac{n(n-1)}{2}d"
          ],
          "points": [
            "<b>配方法求最值</b>：將 $S_n$ 寫成關於 $n$ 的二次函數並配方，檢查頂點橫坐標是否為正整數。",
            "<b>正負分界法</b>：也可由 $a_n \\ge 0$ 判斷最後一個非負項的位置：$9 - 2n \\ge 0 \\implies n \\le 4.5$，故 $n = 4$ 時 $S_n$ 最大！"
          ],
          "pitfall": "在 (b) 中務必檢查使 $S_n$ 最大的 $n$ 必須是「正整數」，並同時寫出「$n$ 的值」與「最大值」兩項答案！"
        },
        "solution": {
          "thinking": "(a) 直接套用等差數列通項與前 $n$ 項和公式；(b) 將 $S_n$ 配方為二次函數頂點式求最大值。",
          "steps": [
            "(a) 由 $a_1 = 7$，$d = -2$，得通項公式：$$a_n = 7 + (n - 1)(-2) = 9 - 2n$$",
            "前 $n$ 項和為：$$S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{n[7 + (9 - 2n)]}{2} = n(8 - n) = 8n - n^2$$",
            "(b) 將 $S_n$ 配方：$$S_n = -(n^2 - 8n) = 16 - (n - 4)^2$$",
            "因 $(n - 4)^2 \\ge 0$，且 $n = 4$ 為正整數，當 $n = 4$ 時 $(n - 4)^2 = 0$。",
            "故當 $n = 4$ 時，$S_n$ 取得最大值 $16$。"
          ],
          "ans": "(a) $a_n = 9 - 2n$，$S_n = n(8 - n)$；(b) $n = 4$ 時最大，最大值為 $16$",
          "quickTip": "列出前 5 項驗算：$7, 5, 3, 1, -1$，前 4 項皆正、第 5 項開始轉負，故最大和為 $7 + 5 + 3 + 1 = 16$！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "解答題 第17題",
        "topic": "多項式 · 因式定理與餘式定理",
        "score": "8分",
        "q": "已知首一三次多項式 $f(x)$ 滿足 $f(1) = f(-1) = 0$，$f(0) = 2$。<br>(a) 求 $f(x)$ 並作因式分解。(4分)<br>(b) 求 $f(x)$ 除以 $x^2 - 4$ 的餘式。(4分)",
        "knowledge": {
          "formulas": [
            "f(a) = 0 \\iff (x - a) \\mid f(x)",
            "f(x) = (x^2 - 4)Q(x) + (px + q)"
          ],
          "points": [
            "<b>「首一」的含義</b>：最高次項（$x^3$）的係數為 $1$，故可直接設 $f(x) = (x - 1)(x + 1)(x - r)$。",
            "<b>降次代換求餘式</b>：除以 $x^2 - 4$ 時，令 $x^2 \\equiv 4$（即 $x^3 \\equiv 4x$），可直接口算餘式，比長除法更快且不易算錯！"
          ],
          "pitfall": "除以二次式 $x^2 - 4$ 的餘式次數必小於 $2$，應設為一次式 $px + q$；代入 $f(0) = 2$ 時注意 $(-1)(-r) = +r$ 的符號！"
        },
        "solution": {
          "thinking": "(a) 由首一條件與已知兩根設因式分解形式，代入 $f(0)=2$ 定出第三根；(b) 利用 $x^2 \\equiv 4$ 降次或待定餘式法求餘式。",
          "steps": [
            "(a) 因 $f(x)$ 為首一三次多項式，且 $f(1) = f(-1) = 0$，可設 $f(x) = (x - 1)(x + 1)(x - r) = (x^2 - 1)(x - r)$。",
            "代入 $x = 0$：$f(0) = (-1)(-r) = r = 2$。",
            "故因式分解為 $f(x) = (x - 1)(x + 1)(x - 2)$，展開得 $f(x) = x^3 - 2x^2 - x + 2$。",
            "(b) 設 $f(x) = (x^2 - 4)Q(x) + R(x)$，其中餘式 $R(x)$ 次數小於 $2$。",
            "利用除式為零的降次代換 $x^2 \\equiv 4$（從而 $x^3 = x \\cdot x^2 \\equiv 4x$），代入 $f(x)$：",
            "$$R(x) = 4x - 2(4) - x + 2 = 3x - 6$$",
            "（亦可用待定餘式法：$R(2) = f(2) = 0$，$R(-2) = f(-2) = (-3)(-1)(-4) = -12$，解得 $R(x) = 3x - 6$。）"
          ],
          "ans": "(a) $f(x) = x^3 - 2x^2 - x + 2 = (x - 1)(x + 1)(x - 2)$；(b) 餘式為 $3x - 6$",
          "quickTip": "雙重驗算：把 $x = 2$ 與 $x = -2$ 代入餘式 $3x - 6$，得 $0$ 與 $-12$，恰好等於 $f(2) = 0$ 與 $f(-2) = 3(-4) = -12$！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "解答題 第18題",
        "topic": "解三角形 · 面積公式、餘弦定理與對稱方程組",
        "score": "8分",
        "q": "在 $\\triangle ABC$ 中，已知 $a^2 + b^2 = 41$，$\\cos C = \\frac{3}{5}$，三角形面積為 $8$。<br>(a) 求 $\\sin C$ 及 $ab$。(4分)<br>(b) 求邊長 $c$ 及無序邊長組 $\\{a, b\\}$。(4分)",
        "knowledge": {
          "formulas": [
            "S_{\\triangle ABC} = \\frac{1}{2}ab\\sin C",
            "c^2 = a^2 + b^2 - 2ab\\cos C",
            "(a + b)^2 = a^2 + b^2 + 2ab"
          ],
          "points": [
            "<b>內角正弦恆正</b>：因 $0 < C < \\pi$，故 $\\sin C = +\\sqrt{1 - \\cos^2 C} > 0$。",
            "<b>由平方和與積反求兩數</b>：已知 $a^2 + b^2$ 與 $ab$，先求 $a + b = \\sqrt{a^2 + b^2 + 2ab}$，再用韋達定理構造二次方程 $t^2 - (a+b)t + ab = 0$ 解出 $\\{a, b\\}$。"
          ],
          "pitfall": "題目要求的是「無序邊長組 $\\{a, b\\}$」，因條件對 $a, b$ 完全對稱，無法區分誰是 $4$、誰是 $5$，答案應寫為 $\\{4, 5\\}$！"
        },
        "solution": {
          "thinking": "(a) 由同角關係求 $\\sin C$，代入面積公式求 $ab$；(b) 用餘弦定理求 $c$，配成 $(a+b)^2$ 解出 $a, b$。",
          "steps": [
            "(a) 因 $C \\in (0, \\pi)$，故 $\\sin C > 0$，得 $\\sin C = \\sqrt{1 - \\cos^2 C} = \\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = \\frac{4}{5}$。",
            "由三角形面積公式 $S = \\frac{1}{2}ab\\sin C = 8$，代入得 $\\frac{1}{2}ab \\cdot \\frac{4}{5} = 8 \\implies ab = 20$。",
            "(b) 由餘弦定理：$$c^2 = a^2 + b^2 - 2ab\\cos C = 41 - 2(20)\\left(\\frac{3}{5}\\right) = 41 - 24 = 17$$",
            "因 $c > 0$，故 $c = \\sqrt{17}$。",
            "又 $(a + b)^2 = a^2 + b^2 + 2ab = 41 + 40 = 81$，因 $a, b > 0$，得 $a + b = 9$。",
            "由此 $a, b$ 為二次方程 $t^2 - 9t + 20 = 0$ 之兩根，因式分解 $(t - 4)(t - 5) = 0$，解得無序邊長組 $\\{a, b\\} = \\{4, 5\\}$。"
          ],
          "ans": "(a) $\\sin C = \\frac{4}{5}$，$ab = 20$；(b) $c = \\sqrt{17}$，$\\{a, b\\} = \\{4, 5\\}$",
          "quickTip": "勾股數 $3, 4, 5$ 秒出 $\\sin C = \\frac{4}{5}$；兩數積 $20$、平方和 $41$，馬上聯想到 $4^2 + 5^2 = 16 + 25 = 41$！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "解答題 第19題",
        "topic": "數學歸納法 · 整除性與數論性質證明",
        "score": "8分",
        "q": "設 $n$ 為正整數。<br>(a) 用數學歸納法證明 $n^5 - n$ 可被 $5$ 整除。(6分)<br>(b) 再證明 $n^5$ 與 $n$ 的個位數相同。(2分)",
        "knowledge": {
          "formulas": [
            "(m + 1)^5 = m^5 + 5m^4 + 10m^3 + 10m^2 + 5m + 1",
            "\\gcd(2, 5) = 1 \\text{ 且 } 2 \\mid N, \\ 5 \\mid N \\implies 10 \\mid N"
          ],
          "points": [
            "<b>歸納步驟必用假設</b>：展開 $(m+1)^5 - (m+1)$ 後，刻意將 $m^5 - m$ 拆出並代入歸納假設 $5t$，其餘各項係數 $5, 10, 10, 5$ 均為 $5$ 的倍數！",
            "<b>個位數相同 $\\iff$ 差為 $10$ 的倍數</b>：已證 $5 \\mid (n^5 - n)$，只需再補證 $2 \\mid (n^5 - n)$（奇偶性相同），即可由 $\\gcd(2, 5) = 1$ 得 $10 \\mid (n^5 - n)$！"
          ],
          "pitfall": "數學歸納法切勿漏寫「奠基步驟 $n=1$」與「最後的歸納總結句」；(b) 小問需明確說明「$2$ 與 $5$ 互質」才能推出被 $10$ 整除！"
        },
        "solution": {
          "thinking": "(a) 按標準數學歸納法三步驟展開 $(m+1)^5 - (m+1)$ 提出公因數 $5$；(b) 結合奇偶性與互質性質證明被 $10$ 整除。",
          "steps": [
            "(a) ① <b>奠基</b>：當 $n = 1$ 時，$1^5 - 1 = 0 = 5 \\times 0$，可被 $5$ 整除，命題成立。",
            "② <b>歸納假設</b>：假設當 $n = m$（$m$ 為正整數）時命題成立，即存在整數 $t$ 使得 $m^5 - m = 5t$。",
            "③ <b>歸納遞推</b>：當 $n = m + 1$ 時，利用二項式展開：",
            "$$(m + 1)^5 - (m + 1) = (m^5 + 5m^4 + 10m^3 + 10m^2 + 5m + 1) - (m + 1)$$",
            "$$= (m^5 - m) + 5(m^4 + 2m^3 + 2m^2 + m) = 5(t + m^4 + 2m^3 + 2m^2 + m)$$",
            "因 $t + m^4 + 2m^3 + 2m^2 + m$ 為整數，故 $(m + 1)^5 - (m + 1)$ 可被 $5$ 整除，命題對 $n = m + 1$ 亦成立。",
            "由數學歸納法原理，對所有正整數 $n$，$n^5 - n$ 均可被 $5$ 整除。",
            "(b) 若 $n$ 為偶數則 $n^5$ 為偶數，若 $n$ 為奇數則 $n^5$ 為奇數，即 $n^5$ 與 $n$ 同奇偶，故 $n^5 - n$ 為偶數，可被 $2$ 整除。",
            "由 (a) 知 $5 \\mid (n^5 - n)$，又 $2$ 與 $5$ 互質，故 $10 \\mid (n^5 - n)$，因此 $n^5$ 與 $n$ 的個位數相同。"
          ],
          "ans": "(a)(b) 證畢",
          "quickTip": "費馬小定理背景：$p = 5$ 為質數，故對任意整數皆有 $n^5 \\equiv n \\pmod 5$；搭配 $n^5 \\equiv n \\pmod 2$ 即得 $n^5 \\equiv n \\pmod{10}$！"
        }
      },
      {
        "year": "Mock Z",
        "paper": "正卷",
        "qNum": "解答題 第20題",
        "topic": "解析幾何 · 橢圓標準方程與焦點弦長",
        "score": "8分",
        "q": "已知橢圓上各點到 $F_1(-3, 0)$、$F_2(3, 0)$ 的距離之和為 $10$。過 $F_2$ 的非豎直直線為 $y = k(x - 3)$。<br>(a) 求橢圓方程。(3分)<br>(b) 若直線被橢圓截得的弦長為 $8$，求所有可能的 $k$。(5分)",
        "knowledge": {
          "formulas": [
            "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad b^2 = a^2 - c^2",
            "|AB| = \\sqrt{1 + k^2}\\,|x_1 - x_2| = \\sqrt{1 + k^2} \\cdot \\frac{\\sqrt{\\Delta}}{|A|}"
          ],
          "points": [
            "<b>橢圓定義定方程</b>：距離之和 $2a = 10 \\implies a = 5$，焦點在 $x$ 軸且 $c = 3 \\implies b^2 = 25 - 9 = 16$。",
            "<b>焦點弦長公式 / 聯立韋達</b>：聯立直線與橢圓消去 $y$，利用弦長公式 $\\sqrt{1+k^2}\\frac{\\sqrt{\\Delta}}{|A|}$ 直接列出關於 $k^2$ 的方程！"
          ],
          "pitfall": "解出 $k^2 = \\frac{4}{5}$ 後，切勿漏掉負根！斜率有正負兩條對稱直線：$k = \\pm\\frac{2}{\\sqrt{5}} = \\pm\\frac{2\\sqrt{5}}{5}$；且需確認判別式 $\\Delta > 0$。"
        },
        "solution": {
          "thinking": "(a) 由橢圓定義求 $a, c, b$ 寫出標準方程；(b) 聯立方程並套用弦長公式解出 $k$。",
          "steps": [
            "(a) 由題意，焦點 $F_1(-3, 0), F_2(3, 0)$ 在 $x$ 軸上，故 $c = 3$；又 $2a = 10 \\implies a = 5$。",
            "由 $b^2 = a^2 - c^2 = 25 - 9 = 16$，得橢圓標準方程為：$$\\frac{x^2}{25} + \\frac{y^2}{16} = 1$$",
            "(b) 聯立 $y = k(x - 3)$ 與 $16x^2 + 25y^2 = 400$，得：",
            "$$(16 + 25k^2)x^2 - 150k^2 x + (225k^2 - 400) = 0$$",
            "計算判別式：$\\Delta = (-150k^2)^2 - 4(16 + 25k^2)(225k^2 - 400) = 25600(1 + k^2) > 0$（對所有實數 $k$ 恆有兩相異交點）。",
            "由弦長公式：$$|AB| = \\sqrt{1 + k^2} \\cdot \\frac{\\sqrt{\\Delta}}{16 + 25k^2} = \\frac{160(1 + k^2)}{16 + 25k^2}$$",
            "令 $\\frac{160(1 + k^2)}{16 + 25k^2} = 8$，兩邊約去 $8$ 得 $20(1 + k^2) = 16 + 25k^2 \\implies 5k^2 = 4 \\implies k^2 = \\frac{4}{5}$。",
            "解得 $k = \\pm\\frac{2}{\\sqrt{5}} = \\pm\\frac{2\\sqrt{5}}{5}$。"
          ],
          "ans": "(a) $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$；(b) $k = \\pm\\frac{2\\sqrt{5}}{5}$（即 $\\pm\\frac{2}{\\sqrt{5}}$）",
          "quickTip": "橢圓焦點弦長秒算公式：$|AB| = \\frac{2ab^2(1+k^2)}{b^2 + a^2 k^2} = \\frac{2(5)(16)(1+k^2)}{16 + 25k^2} = \\frac{160(1+k^2)}{16 + 25k^2}$，直接一步驗證無誤！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：拖動斜率 $k$，觀察過右焦點 $F_2(3,0)$ 的弦長變化
            </div>
            <div id="vis-mz-q20" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>斜率 $k$：</label>
              <input type="range" id="mzQ20Slider" min="-25" max="25" value="9" step="1">
              <span class="ival" id="mzQ20Val">k = 0.90</span>
            </div>
            <div class="step-txt" id="mzQ20Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mz-q20');
          const slider = host.querySelector('#mzQ20Slider');
          const valLbl = host.querySelector('#mzQ20Val');
          const info = host.querySelector('#mzQ20Info');

          function update(v) {
            const k = v / 10;
            const A = 16 + 25 * k * k;
            const B = -150 * k * k;
            const disc = Math.sqrt(25600 * (1 + k * k));
            const x1 = (-B - disc) / (2 * A);
            const x2 = (-B + disc) / (2 * A);
            const y1 = k * (x1 - 3);
            const y2 = k * (x2 - 3);
            const chord = 160 * (1 + k * k) / A;

            const W = 340, H = 210, cx = 170, cy = 105, sc = 24;
            const sx = x => cx + x * sc;
            const sy = y => cy - y * sc;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${5*sc}" ry="${4*sc}" fill="rgba(2,132,199,0.08)" stroke="#0284c7" stroke-width="2"/>
                <line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="#e11d48" stroke-width="2.4"/>
                <circle cx="${sx(-3)}" cy="${sy(0)}" r="3.5" fill="#64748b"/>
                <text x="${sx(-3)-14}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#64748b">F1</text>
                <circle cx="${sx(3)}" cy="${sy(0)}" r="4" fill="#059669"/>
                <text x="${sx(3)+4}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#059669">F2(3,0)</text>
                <circle cx="${sx(x1).toFixed(1)}" cy="${sy(y1).toFixed(1)}" r="4" fill="#e11d48"/>
                <circle cx="${sx(x2).toFixed(1)}" cy="${sy(y2).toFixed(1)}" r="4" fill="#e11d48"/>
              </svg>
            `;
            const isTarget = Math.abs(Math.abs(k) - 2 / Math.sqrt(5)) < 0.06;
            valLbl.textContent = `k = ${k.toFixed(2)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `當前弦長 $|AB| = <b>${chord.toFixed(2)}</b>$（目標弦長 $8$，對應 $k = \\pm\\frac{2}{\\sqrt{5}} \\approx \\pm 0.89$）` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ 命中目標弦長 $|AB| = 8$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(9);
        }
      }
    ]
  });
})();
