/* 澳門四校聯考數學模擬卷 Mock U · 正卷 (20 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock U 正卷",
    year: "Mock U",
    paper: "正卷",
    title: "澳門四校聯考 數學模擬卷 Mock U 正卷",
    color: "#0891b2",
    sections: ["選擇題 1~15 題", "解答題 16~20 題"],
    slides: [
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第1題",
        "topic": "集合運算 · 聯集與元素個數",
        "score": "4分",
        "q": "設集合 $A = \\{1, 2, 3, 4\\}$，$B = \\{2, 4, 6\\}$，則 $|A \\cup B| = (\\quad)$。",
        "options": [
          "A. $5$",
          "B. $2$",
          "C. $7$",
          "D. $4$",
          "E. $6$"
        ],
        "knowledge": {
          "formulas": [
            "|A \\cup B| = |A| + |B| - |A \\cap B|"
          ],
          "points": [
            "<b>集合互異性</b>：聯集 $A \\cup B$ 收集屬於 $A$ 或屬於 $B$ 的所有元素，重複出現的元素只計一次。",
            "<b>容斥原理</b>：先求交集 $A \\cap B = \\{2, 4\\}$，再用 $|A| + |B| - |A \\cap B|$ 快速驗證元素個數。"
          ],
          "pitfall": "切勿直接把兩集合元素個數相加 $4 + 3 = 7$，忽略了公共元素 $2$ 與 $4$ 的重複計算！"
        },
        "solution": {
          "thinking": "直接列出聯集 $A \\cup B$ 的所有互異元素並點算個數，或用容斥原理驗算。",
          "steps": [
            "將集合 $A = \\{1, 2, 3, 4\\}$ 與 $B = \\{2, 4, 6\\}$ 合併並去重，得 $A \\cup B = \\{1, 2, 3, 4, 6\\}$。",
            "點算得聯集共有 $5$ 個元素，即 $|A \\cup B| = 5$。"
          ],
          "ans": "A",
          "quickTip": "交集為 $\\{2, 4\\}$ 共 $2$ 個元素，由容斥原理 $|A \\cup B| = 4 + 3 - 2 = 5$，秒選 A！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第2題",
        "topic": "一元二次方程 · 韋達定理",
        "score": "4分",
        "q": "方程 $x^2 - 3x - 4 = 0$ 的兩根之積為 $(\\quad)$。",
        "options": [
          "A. $4$",
          "B. $3$",
          "C. $-4$",
          "D. $-3$",
          "E. $1$"
        ],
        "knowledge": {
          "formulas": [
            "ax^2 + bx + c = 0 \\implies x_1 + x_2 = -\\frac{b}{a}, \\quad x_1 x_2 = \\frac{c}{a}"
          ],
          "points": [
            "<b>韋達定理</b>：對於首一二次方程 $x^2 + bx + c = 0$，兩根之和為 $-b$，兩根之積直接等於常數項 $c$。",
            "<b>實根檢驗</b>：判別式 $\\Delta = (-3)^2 - 4(1)(-4) = 25 > 0$，確有兩相異實根。"
          ],
          "pitfall": "兩根之積為 $+\\frac{c}{a}$ 而非 $-\\frac{c}{a}$！常數項為 $-4$，切勿漏掉負號誤選 $4$！"
        },
        "solution": {
          "thinking": "確認判別式大於零後，直接套用韋達定理求兩根之積。",
          "steps": [
            "方程 $x^2 - 3x - 4 = 0$ 中，$a = 1$，$b = -3$，$c = -4$。",
            "判別式 $\\Delta = (-3)^2 - 4(1)(-4) = 25 > 0$，方程有兩實根。",
            "由韋達定理，兩根之積為 $x_1 x_2 = \\frac{c}{a} = \\frac{-4}{1} = -4$。"
          ],
          "ans": "C",
          "quickTip": "因式分解 $(x - 4)(x + 1) = 0$ 得兩根 $4$ 與 $-1$，乘積 $4 \\times (-1) = -4$，選 C！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第3題",
        "topic": "立體幾何 · 圓錐體積",
        "score": "4分",
        "q": "底半徑 $3$、高 $4$ 的圓錐，其體積為 $(\\quad)$。",
        "options": [
          "A. $36\\pi$",
          "B. $9\\pi$",
          "C. $16\\pi$",
          "D. $24\\pi$",
          "E. $12\\pi$"
        ],
        "knowledge": {
          "formulas": [
            "V_{\\text{圓錐}} = \\frac{1}{3}\\pi r^2 h"
          ],
          "points": [
            "<b>圓錐體積公式</b>：等於同底等高圓柱體積的三分之一，先算底面積 $\\pi r^2$，再乘高 $h$ 並除以 $3$。"
          ],
          "pitfall": "最常見失誤是忘記乘係數 $\\frac{1}{3}$ 而誤選圓柱體積 $36\\pi$！"
        },
        "solution": {
          "thinking": "將底半徑 $r = 3$ 與高 $h = 4$ 代入圓錐體積公式計算。",
          "steps": [
            "圓錐體積公式為 $V = \\frac{1}{3}\\pi r^2 h$。",
            "代入 $r = 3$、$h = 4$，得 $V = \\frac{1}{3} \\cdot \\pi \\cdot 3^2 \\cdot 4 = 12\\pi$。"
          ],
          "ans": "E",
          "quickTip": "分母的 $3$ 剛好約掉一個 $r = 3$，剩下 $3 \\times 4\\pi = 12\\pi$，秒選 E！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第4題",
        "topic": "根式與代數化簡 · 分式拆項",
        "score": "4分",
        "q": "已知 $x > 0$，則 $\\frac{x - \\sqrt{x}}{\\sqrt{x}} + \\frac{1}{\\sqrt{x}}$ 化簡為 $(\\quad)$。",
        "options": [
          "A. $x$",
          "B. $\\sqrt{x} - 1 + \\frac{1}{\\sqrt{x}}$",
          "C. $\\sqrt{x}$",
          "D. $\\sqrt{x} + 1$",
          "E. $x - 1$"
        ],
        "knowledge": {
          "formulas": [
            "\\frac{a - b}{c} = \\frac{a}{c} - \\frac{b}{c}, \\quad \\frac{x}{\\sqrt{x}} = \\sqrt{x} \\ (x > 0)"
          ],
          "points": [
            "<b>逐項相除</b>：分母為單項式 $\\sqrt{x}$ 時，直接把分子各項分別除以 $\\sqrt{x}$，化簡最直觀。",
            "<b>特值驗算</b>：代入 $x = 4$（完全平方數）可一秒排除錯誤選項！"
          ],
          "pitfall": "切勿把 $\\frac{-\\sqrt{x}}{\\sqrt{x}} = -1$ 與後面的 $+\\frac{1}{\\sqrt{x}}$ 錯誤抵消成 $0$！"
        },
        "solution": {
          "thinking": "將第一項分子逐項除以 $\\sqrt{x}$，再與後面的 $+\\frac{1}{\\sqrt{x}}$ 合併整理。",
          "steps": [
            "因 $x > 0$，有 $\\frac{x}{\\sqrt{x}} = \\sqrt{x}$ 且 $\\frac{\\sqrt{x}}{\\sqrt{x}} = 1$。",
            "逐項拆開第一項：$$\\frac{x - \\sqrt{x}}{\\sqrt{x}} + \\frac{1}{\\sqrt{x}} = \\frac{x}{\\sqrt{x}} - \\frac{\\sqrt{x}}{\\sqrt{x}} + \\frac{1}{\\sqrt{x}} = \\sqrt{x} - 1 + \\frac{1}{\\sqrt{x}}$$"
          ],
          "ans": "B",
          "quickTip": "代特值 $x = 4$：原式 $= \\frac{4 - 2}{2} + \\frac{1}{2} = \\frac{3}{2}$；選項 B 為 $2 - 1 + \\frac{1}{2} = \\frac{3}{2}$，唯一符合！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第5題",
        "topic": "對數運算 · 換底公式",
        "score": "4分",
        "q": "若 $\\log_2 a = 3$，則 $\\log_a 32 = (\\quad)$。",
        "options": [
          "A. $\\frac{3}{5}$",
          "B. $15$",
          "C. $2$",
          "D. $\\frac{5}{3}$",
          "E. $8$"
        ],
        "knowledge": {
          "formulas": [
            "\\log_a b = \\frac{\\log_c b}{\\log_c a}, \\quad \\log_{b^m} b^n = \\frac{n}{m}"
          ],
          "points": [
            "<b>統一換底至 $2$</b>：題目給出以 $2$ 為底的對數，且 $32 = 2^5$，將所求對數全部換成以 $2$ 為底即可一步出答案！"
          ],
          "pitfall": "換底公式分子是「真數的對數」、分母是「底數的對數」，即 $\\frac{\\log_2 32}{\\log_2 a} = \\frac{5}{3}$，切勿寫顛倒選成 $\\frac{3}{5}$！"
        },
        "solution": {
          "thinking": "利用換底公式將 $\\log_a 32$ 轉換為以 $2$ 為底的對數比值。",
          "steps": [
            "由換底公式，將 $\\log_a 32$ 換底至 $2$：$$\\log_a 32 = \\frac{\\log_2 32}{\\log_2 a}$$",
            "因 $32 = 2^5$，故 $\\log_2 32 = 5$；又已知 $\\log_2 a = 3$。",
            "代入得 $\\log_a 32 = \\frac{5}{3}$。"
          ],
          "ans": "D",
          "quickTip": "或先求 $a = 2^3 = 8$，再算 $\\log_{2^3} 2^5 = \\frac{5}{3}$，雙重驗證選 D！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第6題",
        "topic": "不等式 · 含絕對值的不等式",
        "score": "4分",
        "q": "不等式 $|x + 2| < x + 4$ 的解集為 $(\\quad)$。",
        "options": [
          "A. $(-3, +\\infty)$",
          "B. $(-4, +\\infty)$",
          "C. $(-\\infty, -3)$",
          "D. $[-3, +\\infty)$",
          "E. $(-2, +\\infty)$"
        ],
        "knowledge": {
          "formulas": [
            "|A| < B \\iff -B < A < B"
          ],
          "points": [
            "<b>等價轉化</b>：$|A| < B$ 等價於聯立 $-B < A$ 與 $A < B$（若兩式同時成立，自動保證 $-B < B \\implies B > 0$，無需另立條件）。",
            "<b>嚴格不等號</b>：原題為嚴格小於號 $<$，端點 $-3$ 不在解集內，應為開區間。"
          ],
          "pitfall": "注意原不等式為嚴格小於號 $<$，區間左端點 $-3$ 不可取等號，切勿誤選閉區間 $[-3, +\\infty)$！"
        },
        "solution": {
          "thinking": "利用 $|A| < B \\iff -B < A < B$ 去掉絕對值符號，再分別解左右兩個一次不等式。",
          "steps": [
            "原不等式 $|x + 2| < x + 4$ 等價於：$$-(x + 4) < x + 2 < x + 4$$",
            "右側不等式 $x + 2 < x + 4$ 化簡為 $2 < 4$，對所有實數 $x$ 恆成立。",
            "左側不等式 $-x - 4 < x + 2$ 移項得 $2x > -6$，解得 $x > -3$。",
            "此時右端 $x + 4 > 1 > 0$ 亦自然滿足，故解集為 $(-3, +\\infty)$。"
          ],
          "ans": "A",
          "quickTip": "代檢驗點 $x = -3$，左 $= 1$、右 $= 1$ 不成立（排除 D）；代 $x = -2.5$，左 $= 0.5 < 1.5$ 成立（排除 E），鎖定 A！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第7題",
        "topic": "排列組合 · 有限制條件的排列",
        "score": "4分",
        "q": "七人中選正、副班長各一人，甲不得擔任正班長，共有多少種選法？ $(\\quad)$",
        "options": [
          "A. $42$",
          "B. $30$",
          "C. $36$",
          "D. $21$",
          "E. $35$"
        ],
        "knowledge": {
          "formulas": [
            "N = 6 \\times 6 = 36 \\quad \\text{或} \\quad N = P^7_2 - 6 = 42 - 6 = 36"
          ],
          "points": [
            "<b>特殊位置優先法</b>：正班長有限制（不能是甲），先從其餘 $6$ 人選正班長；選定後甲可當副班長，剩餘 $6$ 人皆可選為副班長。",
            "<b>間接扣除法</b>：總選法 $7 \\times 6 = 42$ 種，扣除甲任正班長的 $1 \\times 6 = 6$ 種，餘 $36$ 種。"
          ],
          "pitfall": "選出正班長後，甲仍可擔任副班長，故副班長有 $7 - 1 = 6$ 種選法，切勿誤算為 $6 \\times 5 = 30$！"
        },
        "solution": {
          "thinking": "依「有限制的位置優先安排」原則，先選正班長，再選副班長，用乘法原理計算。",
          "steps": [
            "步驟一（選正班長）：甲不得擔任正班長，故從其餘 $6$ 人中任選 $1$ 人，有 $6$ 種選法。",
            "步驟二（選副班長）：正班長選定後，從剩下的 $6$ 人（包含甲）中任選 $1$ 人，有 $6$ 種選法。",
            "由乘法原理，共有 $6 \\times 6 = 36$ 種選法。"
          ],
          "ans": "C",
          "quickTip": "反向驗算：無限制共 $7 \\times 6 = 42$ 種，減去甲當正班長的 $6$ 種，$42 - 6 = 36$，選 C！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第8題",
        "topic": "統計初步 · 平均數與總和",
        "score": "4分",
        "q": "一組數據總和 $40$、平均數 $5$。再加入兩個數 $6$ 及 $10$，新平均數為 $(\\quad)$。",
        "options": [
          "A. $6$",
          "B. $\\frac{23}{4}$",
          "C. $7$",
          "D. $\\frac{11}{2}$",
          "E. $\\frac{28}{5}$"
        ],
        "knowledge": {
          "formulas": [
            "\\bar{x} = \\frac{\\text{總和}}{n} \\implies n = \\frac{\\text{總和}}{\\bar{x}}"
          ],
          "points": [
            "<b>先反推原個數</b>：由原總和與原平均數求出原數據個數 $n = \\frac{40}{5} = 8$，再將新總和除以新個數 $n + 2$。"
          ],
          "pitfall": "加入兩個數後，總個數是 $8 + 2 = 10$ 個，而非維持 $8$ 個；最後記得約分 $\\frac{56}{10} = \\frac{28}{5}$！"
        },
        "solution": {
          "thinking": "先由原總和與原平均數求出數據個數，再更新總和與個數以求新平均數。",
          "steps": [
            "原數據的個數為 $n = \\frac{40}{5} = 8$。",
            "加入 $6$ 及 $10$ 後，新總和為 $40 + 6 + 10 = 56$，新數據個數為 $8 + 2 = 10$。",
            "新平均數為 $\\frac{56}{10} = \\frac{28}{5}$。"
          ],
          "ans": "E",
          "quickTip": "新加入兩數的總和為 $16$，比原平均 $2 \\times 5 = 10$ 多出 $6$，均攤給 $10$ 個數即增加 $0.6$，新平均為 $5.6 = \\frac{28}{5}$！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第9題",
        "topic": "二項式定理 · 指定項係數",
        "score": "4分",
        "q": "$(1 - 2x)^4$ 展開式中 $x^2$ 項的係數為 $(\\quad)$。",
        "options": [
          "A. $-24$",
          "B. $24$",
          "C. $16$",
          "D. $-16$",
          "E. $6$"
        ],
        "knowledge": {
          "formulas": [
            "T_{r+1} = \\binom{n}{r} a^{n-r} b^r"
          ],
          "points": [
            "<b>通項公式定位</b>：$(1 - 2x)^4$ 的通項為 $\\binom{4}{r} 1^{4-r} (-2x)^r = \\binom{4}{r}(-2)^r x^r$，令 $r = 2$ 即得 $x^2$ 項係數。"
          ],
          "pitfall": "注意 $(-2)^2 = +4$ 為正數，切勿忘記把負號一起平方而誤選 $-24$，也別漏掉組合數 $\\binom{4}{2} = 6$！"
        },
        "solution": {
          "thinking": "寫出二項展開通項，令 $x$ 的次數 $r = 2$ 計算係數。",
          "steps": [
            "$(1 - 2x)^4$ 展開式的通項為 $T_{r+1} = \\binom{4}{r} \\cdot 1^{4-r} \\cdot (-2x)^r = \\binom{4}{r}(-2)^r x^r$。",
            "令 $r = 2$，得 $x^2$ 項的係數為：$$\\binom{4}{2}(-2)^2 = 6 \\times 4 = 24$$"
          ],
          "ans": "B",
          "quickTip": "偶數次冪負號變正，直接算 $C^4_2 \\times 2^2 = 6 \\times 4 = 24$，秒選 B！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第10題",
        "topic": "解析幾何 · 圓上一點到定點的最值距離",
        "score": "4分",
        "q": "圓 $(x - 2)^2 + (y + 1)^2 = 10$ 上各點到原點距離的最大值與最小值之差為 $(\\quad)$。",
        "options": [
          "A. $2\\sqrt{10}$",
          "B. $\\sqrt{5}$",
          "C. $\\sqrt{10}$",
          "D. $2\\sqrt{5}$",
          "E. $5$"
        ],
        "knowledge": {
          "formulas": [
            "d_{\\max} = r + d, \\quad d_{\\min} = |r - d|",
            "d < r \\implies d_{\\max} - d_{\\min} = (r + d) - (r - d) = 2d"
          ],
          "points": [
            "<b>先判點與圓的位置關係</b>：比較圓心距 $d$ 與半徑 $r$ 的大小！",
            "<b>兩種情況的極差</b>：若點在圓外（$d > r$），最大與最小距離差為 $2r$；若點在圓內（$d < r$），最大與最小距離差為 $2d$！"
          ],
          "pitfall": "大陷阱！本題圓心距 $d = \\sqrt{5} < \\sqrt{10} = r$，原點在「圓內」！若盲目套用點在圓外的 $2r = 2\\sqrt{10}$ 就會掉入選項 A 的陷阱！"
        },
        "solution": {
          "thinking": "先求出圓心與半徑，計算圓心到原點的距離 $d$，判斷原點在圓內還是圓外，再寫出最大、最小距離作差。",
          "steps": [
            "圓 $(x - 2)^2 + (y + 1)^2 = 10$ 的圓心為 $C(2, -1)$，半徑 $r = \\sqrt{10}$。",
            "圓心 $C$ 到原點 $O(0, 0)$ 的距離為 $d = |OC| = \\sqrt{2^2 + (-1)^2} = \\sqrt{5}$。",
            "因為 $d = \\sqrt{5} < \\sqrt{10} = r$，所以原點 $O$ 在圓內部。",
            "圓上各點到原點的最大距離為 $r + d = \\sqrt{10} + \\sqrt{5}$，最小距離為 $r - d = \\sqrt{10} - \\sqrt{5}$。",
            "兩者之差為 $(\\sqrt{10} + \\sqrt{5}) - (\\sqrt{10} - \\sqrt{5}) = 2\\sqrt{5}$。"
          ],
          "ans": "D",
          "quickTip": "記口訣：「點在圓外差 $2r$，點在圓內差 $2d$」！本題 $d = \\sqrt{5} < \\sqrt{10} = r$ 在圓內，差為 $2d = 2\\sqrt{5}$，選 D！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第11題",
        "topic": "解析幾何 · 拋物線焦點與準線",
        "score": "4分",
        "q": "拋物線 $y^2 = 12x$ 的焦點到準線的距離為 $(\\quad)$。",
        "options": [
          "A. $6$",
          "B. $3$",
          "C. $12$",
          "D. $\\frac{3}{2}$",
          "E. $9$"
        ],
        "knowledge": {
          "formulas": [
            "y^2 = 4px \\implies \\text{焦點 } (p, 0), \\quad \\text{準線 } x = -p, \\quad \\text{焦準距} = 2p"
          ],
          "points": [
            "<b>焦準距定義</b>：在 $y^2 = 4px$ 記法下，焦點 $(p, 0)$ 到準線 $x = -p$ 的距離為 $2p$，剛好等於 $x$ 係數的一半（若記為 $y^2 = 2Px$，焦準距即為 $P = 6$）。"
          ],
          "pitfall": "焦點到頂點距離是 $3$，但題目問的是焦點到「準線」的距離，應為 $3 - (-3) = 6$，切勿誤選 $3$！"
        },
        "solution": {
          "thinking": "對照標準方程求出焦點坐標與準線方程，再計算兩者之間的距離。",
          "steps": [
            "將拋物線 $y^2 = 12x$ 對照標準式 $y^2 = 4px$，得 $4p = 12 \\implies p = 3$。",
            "因此焦點為 $F(3, 0)$，準線方程為 $x = -3$。",
            "焦點到準線的距離為 $3 - (-3) = 6$。"
          ],
          "ans": "A",
          "quickTip": "拋物線 $y^2 = kx$ 的焦點到準線距離恆為 $\\frac{|k|}{2}$，本題 $\\frac{12}{2} = 6$，秒選 A！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第12題",
        "topic": "概率 · 條件機率",
        "score": "4分",
        "q": "一枚公平骰子擲兩次。已知第一次為偶數，兩次點數和為 $7$ 的機率為 $(\\quad)$。",
        "options": [
          "A. $\\frac{1}{12}$",
          "B. $\\frac{1}{3}$",
          "C. $\\frac{1}{6}$",
          "D. $\\frac{1}{2}$",
          "E. $\\frac{5}{18}$"
        ],
        "knowledge": {
          "formulas": [
            "P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{n(A \\cap B)}{n(A)}"
          ],
          "points": [
            "<b>縮減樣本空間法</b>：條件「第一次為偶數」把樣本空間縮小為 $3 \\times 6 = 18$ 個等可能有序對。",
            "<b>獨立性直覺</b>：無論第一次擲出什麼點數 $a \\in \\{1,2,3,4,5,6\\}$，第二次都恰有唯一點數 $7 - a$ 使和為 $7$，機率恆為 $\\frac{1}{6}$！"
          ],
          "pitfall": "條件機率的分母是 $n(A) = 18$，切勿誤用全樣本空間 $36$ 算成 $\\frac{3}{36} = \\frac{1}{12}$！"
        },
        "solution": {
          "thinking": "在「第一次為偶數」的條件樣本空間中，點算兩次點數和為 $7$ 的有序結果數。",
          "steps": [
            "設事件 $A$ 為「第一次擲出偶數」，事件 $B$ 為「兩次點數和為 $7$」。",
            "事件 $A$ 包含第一次為 $2, 4, 6$、第二次為 $1 \\sim 6$，共 $n(A) = 3 \\times 6 = 18$ 個等可能結果。",
            "同時滿足 $A$ 與 $B$ 的有序結果為 $(2, 5)$、$(4, 3)$、$(6, 1)$，共 $n(A \\cap B) = 3$ 個。",
            "故所求條件機率為 $P(B \\mid A) = \\frac{3}{18} = \\frac{1}{6}$。"
          ],
          "ans": "C",
          "quickTip": "第一次不管擲出哪個偶數，第二次要湊成 $7$ 都只有唯一對應點數，機率永遠是 $\\frac{1}{6}$，秒選 C！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第13題",
        "topic": "數列 · 等差中項性質",
        "score": "4分",
        "q": "等差數列的相鄰三項為 $2k - 1,\\ k + 3,\\ 3k - 2$，則 $k = (\\quad)$。",
        "options": [
          "A. $1$",
          "B. $2$",
          "C. $4$",
          "D. $5$",
          "E. $3$"
        ],
        "knowledge": {
          "formulas": [
            "a, b, c \\text{ 成等差數列} \\iff 2b = a + c"
          ],
          "points": [
            "<b>等差中項公式</b>：中間項的兩倍等於前後兩項之和，列出一次方程即可快速解出 $k$。"
          ],
          "pitfall": "列式時注意常數項相加 $(-1) + (-2) = -3$，移項變號務必細心！"
        },
        "solution": {
          "thinking": "利用等差中項公式「中間項的兩倍等於兩端之和」列方程求解。",
          "steps": [
            "由等差數列性質，得 $2(k + 3) = (2k - 1) + (3k - 2)$。",
            "展開整理：$2k + 6 = 5k - 3$。",
            "移項得 $3k = 9$，解得 $k = 3$。"
          ],
          "ans": "E",
          "quickTip": "代回 $k = 3$ 驗算三項為 $5, 6, 7$，公差為 $1$，完美成等差數列，選 E！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第14題",
        "topic": "線性規劃 · 可行域與目標函數最值",
        "score": "4分",
        "q": "在 $x, y \\ge 0$，$x + 2y \\le 8$，$2x + y \\le 8$ 的約束下，$x + y$ 的最大值為 $(\\quad)$。",
        "options": [
          "A. $4$",
          "B. $\\frac{16}{3}$",
          "C. $8$",
          "D. $6$",
          "E. $\\frac{8}{3}$"
        ],
        "knowledge": {
          "formulas": [
            "(x + 2y) + (2x + y) \\le 8 + 8 \\implies 3(x + y) \\le 16 \\implies x + y \\le \\frac{16}{3}"
          ],
          "points": [
            "<b>不等式相加秒殺法</b>：兩條約束不等式直接相加，左側恰為目標函數的 $3$ 倍，只需再檢驗等號可同時取得即可！",
            "<b>頂點代入法</b>：可行域四個頂點為 $(0,0)$、$(4,0)$、$(0,4)$、$\\left(\\frac{8}{3}, \\frac{8}{3}\\right)$，逐一代入比較 $x + y$。"
          ],
          "pitfall": "只看坐標軸截距 $(4, 0)$ 與 $(0, 4)$ 會誤以為最大值是 $4$，漏掉了兩直線在第一象限的交點 $\\left(\\frac{8}{3}, \\frac{8}{3}\\right)$！"
        },
        "solution": {
          "thinking": "將兩約束不等式直接相加得到 $x + y$ 的上界，再確認兩直線交點位於可行域內即可取等號。",
          "steps": [
            "將兩約束 $x + 2y \\le 8$ 與 $2x + y \\le 8$ 相加，得 $3(x + y) \\le 16$，即 $x + y \\le \\frac{16}{3}$。",
            "聯立兩邊界直線 $x + 2y = 8$ 與 $2x + y = 8$，解得交點為 $x = \\frac{8}{3}$、$y = \\frac{8}{3}$。",
            "此交點滿足 $x \\ge 0, y \\ge 0$，落在可行域內，故等號可以取得。",
            "因此 $x + y$ 的最大值為 $\\frac{16}{3}$。"
          ],
          "ans": "B",
          "quickTip": "對稱約束相加：$3(x + y) \\le 16 \\implies x + y \\le \\frac{16}{3}$，交點 $\\left(\\frac{8}{3}, \\frac{8}{3}\\right)$ 在第一象限，秒選 B！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：拖動目標值 $z = x + y$，觀察直線滑出可行域的極值點
            </div>
            <div id="vis-mu-q14" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>目標值 $z$：</label>
              <input type="range" id="muQ14Slider" min="0" max="70" value="53" step="1">
              <span class="ival" id="muQ14Val">z = 5.30</span>
            </div>
            <div class="step-txt" id="muQ14Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mu-q14');
          const slider = host.querySelector('#muQ14Slider');
          const valLbl = host.querySelector('#muQ14Val');
          const info = host.querySelector('#muQ14Info');

          function update(v) {
            const z = v / 10;
            const W = 340, H = 205, ox = 42, oy = 178, sc = 22;
            const sx = u => ox + u * sc;
            const sy = u => oy - u * sc;
            const px = 8 / 3, py = 8 / 3;
            const maxZ = 16 / 3;
            const feasible = z <= maxZ + 0.05;
            const isMax = Math.abs(z - maxZ) < 0.08;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="18" y1="${oy}" x2="${W-15}" y2="${oy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.3"/>
                <polygon points="${sx(0)},${sy(0)} ${sx(4)},${sy(0)} ${sx(px).toFixed(1)},${sy(py).toFixed(1)} ${sx(0)},${sy(4)}" fill="rgba(8,145,178,0.18)" stroke="#0891b2" stroke-width="2"/>
                <line x1="${sx(0)}" y1="${sy(4)}" x2="${sx(8)}" y2="${sy(0)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="${sx(0)}" y1="${sy(8)}" x2="${sx(4)}" y2="${sy(0)}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                <line x1="${sx(0)}" y1="${sy(z).toFixed(1)}" x2="${sx(z).toFixed(1)}" y2="${sy(0)}" stroke="${isMax ? '#059669' : feasible ? '#e11d48' : '#94a3b8'}" stroke-width="2.4"/>
                <circle cx="${sx(px).toFixed(1)}" cy="${sy(py).toFixed(1)}" r="4.5" fill="#059669"/>
                <text x="${(sx(px)+7).toFixed(1)}" y="${(sy(py)-4).toFixed(1)}" font-size="10.5" font-weight="800" fill="#059669">(8/3, 8/3)</text>
                <text x="${sx(4)-4}" y="${oy+14}" font-size="10" font-weight="700" fill="#475569">4</text>
                <text x="${sx(8)-4}" y="${oy+14}" font-size="10" font-weight="700" fill="#475569">8</text>
                <text x="${ox-14}" y="${sy(4)+4}" font-size="10" font-weight="700" fill="#475569">4</text>
              </svg>
            `;
            valLbl.textContent = `z = ${z.toFixed(1)}` + (isMax ? ' ★' : '');
            info.innerHTML = isMax
              ? `<span style="color:#059669; font-weight:800;">★ 恰好通過最優頂點 $\\left(\\frac{8}{3}, \\frac{8}{3}\\right)$，取得最大值 $\\frac{16}{3} \\approx 5.33$！</span>`
              : feasible
                ? `直線 $x + y = ${z.toFixed(1)}$ 與可行域有交點（尚未達最大 $\\frac{16}{3}$）`
                : `<span style="color:#e11d48;">直線 $x + y = ${z.toFixed(1)}$ 已超出可行域，無可行解！</span>`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(53);
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "選擇題 第15題",
        "topic": "函數性質 · 偶函數與單調性",
        "score": "4分",
        "q": "已知 $f$ 為偶函數，在 $[0, +\\infty)$ 上嚴格遞減。若 $f(x) > f(2)$，則 $x$ 的取值範圍為 $(\\quad)$。",
        "options": [
          "A. $(-\\infty, -2) \\cup (2, +\\infty)$",
          "B. $[-2, 2]$",
          "C. $(0, 2)$",
          "D. $(-2, 2)$",
          "E. $(-2, +\\infty)$"
        ],
        "knowledge": {
          "formulas": [
            "f(-x) = f(x) \\implies f(x) = f(|x|)",
            "f \\text{ 在 } [0, +\\infty) \\text{ 嚴格遞減} \\implies \\big(f(|x|) > f(2) \\iff |x| < 2\\big)"
          ],
          "points": [
            "<b>偶函數萬能套路</b>：把所有自變數統一加上絕對值 $f(x) = f(|x|)$，全部轉到已知單調性的非負半軸 $[0, +\\infty)$ 上比較！",
            "<b>遞減不等號反轉</b>：在 $[0, +\\infty)$ 上嚴格遞減，所以函數值越大，自變數（絕對值）越小，即 $|x| < 2$。"
          ],
          "pitfall": "若漏掉負半軸會誤選 $(0, 2)$；若忘記遞減要反轉不等號會誤選 $(-\\infty, -2) \\cup (2, +\\infty)$！"
        },
        "solution": {
          "thinking": "利用偶函數性質將 $f(x)$ 改寫為 $f(|x|)$，再根據 $[0, +\\infty)$ 上的嚴格遞減性解出 $|x|$ 的範圍。",
          "steps": [
            "因 $f$ 為偶函數，對任意實數 $x$ 皆有 $f(x) = f(|x|)$。",
            "原不等式 $f(x) > f(2)$ 等價於 $f(|x|) > f(2)$。",
            "因 $|x| \\ge 0$、$2 \\ge 0$，且 $f$ 在 $[0, +\\infty)$ 上嚴格遞減，故 $|x| < 2$。",
            "解得 $-2 < x < 2$，即 $x \\in (-2, 2)$。"
          ],
          "ans": "D",
          "quickTip": "取具體例子 $f(x) = -x^2$（偶函數且在 $[0,+\\infty)$ 嚴格遞減），$-x^2 > -4 \\iff x^2 < 4 \\iff x \\in (-2, 2)$，秒選 D！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "解答題 第16題",
        "topic": "等差數列 · 通項公式與奇數項求和",
        "score": "8分",
        "q": "等差數列滿足 $a_1 + a_5 = 10$，$a_2 + a_6 = 14$。<br>(a) 求通項 $a_n$。(4分)<br>(b) 求 $a_1 + a_3 + \\cdots + a_{2n-1}$。(4分)",
        "knowledge": {
          "formulas": [
            "a_n = a_1 + (n - 1)d",
            "S_n = \\frac{n(a_1 + a_n)}{2} = na_1 + \\frac{n(n-1)}{2}d"
          ],
          "points": [
            "<b>整體相減求公差</b>：$(a_2 + a_6) - (a_1 + a_5) = (a_2 - a_1) + (a_6 - a_5) = 2d$，一眼算出 $d = 2$！",
            "<b>抽項仍為等差數列</b>：原等差數列的奇數項 $a_1, a_3, \\dots, a_{2n-1}$ 仍構成等差數列，首項 $a_1 = 1$、公差 $2d = 4$、項數為 $n$。"
          ],
          "pitfall": "在 (b) 中要注意項數是 $n$ 項而非 $2n - 1$ 項，且抽出的新公差是 $2d = 4$ 而非原公差 $2$！"
        },
        "solution": {
          "thinking": "(a) 設首項與公差列出二元一次方程組解出通項；(b) 確認奇數項構成首項 $1$、公差 $4$、共 $n$ 項的等差數列並套用求和公式。",
          "steps": [
            "(a) 設等差數列的首項為 $a_1$、公差為 $d$，由題意得：",
            "$$\\begin{cases} a_1 + (a_1 + 4d) = 10 \\\\ (a_1 + d) + (a_1 + 5d) = 14 \\end{cases} \\implies \\begin{cases} 2a_1 + 4d = 10 \\\\ 2a_1 + 6d = 14 \\end{cases}$$",
            "兩式相減得 $2d = 4 \\implies d = 2$；代回第一式得 $2a_1 + 8 = 10 \\implies a_1 = 1$。",
            "故通項為 $a_n = 1 + 2(n - 1) = 2n - 1$。",
            "(b) 奇數項通項為 $a_{2k-1} = 2(2k - 1) - 1 = 4k - 3$（$k = 1, 2, \\dots, n$）。",
            "這 $n$ 項構成首項為 $a_1 = 1$、公差為 $4$、末項為 $a_{2n-1} = 4n - 3$ 的等差數列。",
            "其和為：$$a_1 + a_3 + \\cdots + a_{2n-1} = \\frac{n\\big[1 + (4n - 3)\\big]}{2} = \\frac{n(4n - 2)}{2} = n(2n - 1)$$"
          ],
          "ans": "(a) $a_n = 2n - 1$；(b) $n(2n - 1)$（即 $2n^2 - n$）",
          "quickTip": "代 $n = 1, 2$ 驗算 (b)：$n=1$ 時 $a_1 = 1 = 1(1)$；$n=2$ 時 $a_1 + a_3 = 1 + 5 = 6 = 2(3)$，完全正確！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "解答題 第17題",
        "topic": "多項式 · 待定係數法與多項式除法",
        "score": "8分",
        "q": "設 $f(x) = x^2 + ax + b$ 滿足 $f(1) = 2$，$f(2) = 5$。<br>(a) 求 $a$ 及 $b$。(4分)<br>(b) 求 $f(x)$ 除以 $x^2 - 1$ 的商及餘式。(4分)",
        "knowledge": {
          "formulas": [
            "f(x) = q(x)g(x) + r(x), \\quad \\deg r < \\deg g"
          ],
          "points": [
            "<b>待定係數法</b>：將已知函數值 $f(1), f(2)$ 代入多項式，得到關於 $a, b$ 的線性方程組。",
            "<b>帶餘除法配湊</b>：當被除式與除式同次且首項係數相同時，直接配湊 $x^2 + 1 = (x^2 - 1) + 2$ 即可一眼讀出商與餘式。"
          ],
          "pitfall": "在 (b) 中須明確分別寫出「商為 $1$」與「餘式為 $2$」，且檢查餘式次數小於除式次數 $2$。"
        },
        "solution": {
          "thinking": "(a) 代入 $x = 1, 2$ 解聯立方程得 $a, b$；(b) 將 $f(x)$ 寫成除式 $x^2 - 1$ 的倍數加餘式。",
          "steps": [
            "(a) 將 $x = 1$ 與 $x = 2$ 分別代入 $f(x) = x^2 + ax + b$：",
            "$$\\begin{cases} 1 + a + b = 2 \\\\ 4 + 2a + b = 5 \\end{cases} \\implies \\begin{cases} a + b = 1 \\\\ 2a + b = 1 \\end{cases}$$",
            "兩式相減得 $a = 0$，代回得 $b = 1$。",
            "(b) 由 (a) 得 $f(x) = x^2 + 1$。",
            "將其改寫為 $f(x) = 1 \\cdot (x^2 - 1) + 2$，其中常數 $2$ 的次數小於除式 $x^2 - 1$ 的次數。",
            "因此，商為 $1$，餘式為 $2$。"
          ],
          "ans": "(a) $a = 0,\\ b = 1$；(b) 商為 $1$，餘式為 $2$",
          "quickTip": "驗算餘式：因 $f(1) = 2$ 且 $f(-1) = 2$，對稱常數餘式必為 $r(x) = 2$！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "解答題 第18題",
        "topic": "解三角形 · 同角三角函數、餘弦定理與面積",
        "score": "8分",
        "q": "在 $\\triangle ABC$ 中，$a = b = 3$，$\\cos C = -\\frac{1}{3}$，其中 $a, b, c$ 分別為角 $A, B, C$ 的對邊。<br>(a) 求 $\\sin C$。(3分)<br>(b) 求 $c$ 及 $\\triangle ABC$ 的面積。(5分)",
        "knowledge": {
          "formulas": [
            "\\sin^2 C + \\cos^2 C = 1 \\quad (0^\\circ < C < 180^\\circ \\implies \\sin C > 0)",
            "c^2 = a^2 + b^2 - 2ab\\cos C",
            "S_{\\triangle ABC} = \\frac{1}{2}ab\\sin C"
          ],
          "points": [
            "<b>三角形內角正弦恆正</b>：無論角 $C$ 是銳角還是鈍角（本題 $\\cos C < 0$ 為鈍角），因 $0^\\circ < C < 180^\\circ$，必有 $\\sin C > 0$！",
            "<b>已知兩邊夾角雙公式</b>：求對邊用餘弦定理 $c^2 = a^2 + b^2 - 2ab\\cos C$，求面積用 $S = \\frac{1}{2}ab\\sin C$。"
          ],
          "pitfall": "代入餘弦定理時注意 $-2ab\\cos C = -2(3)(3)\\left(-\\frac{1}{3}\\right) = +6$（負負得正），切勿誤算為 $18 - 6 = 12$！"
        },
        "solution": {
          "thinking": "(a) 利用同角平方關係與三角形內角範圍求 $\\sin C$；(b) 分別套用餘弦定理與面積公式求 $c$ 和面積。",
          "steps": [
            "(a) 因為 $C$ 為三角形內角，$0^\\circ < C < 180^\\circ$，故 $\\sin C > 0$。",
            "由 $\\sin^2 C = 1 - \\cos^2 C = 1 - \\left(-\\frac{1}{3}\\right)^2 = 1 - \\frac{1}{9} = \\frac{8}{9}$，得 $\\sin C = \\frac{2\\sqrt{2}}{3}$。",
            "(b) 由餘弦定理：$$c^2 = a^2 + b^2 - 2ab\\cos C = 3^2 + 3^2 - 2 \\times 3 \\times 3 \\times \\left(-\\frac{1}{3}\\right) = 9 + 9 + 6 = 24$$",
            "因 $c > 0$，得 $c = \\sqrt{24} = 2\\sqrt{6}$。",
            "$\\triangle ABC$ 的面積為：$$S = \\frac{1}{2}ab\\sin C = \\frac{1}{2} \\times 3 \\times 3 \\times \\frac{2\\sqrt{2}}{3} = 3\\sqrt{2}$$"
          ],
          "ans": "(a) $\\sin C = \\frac{2\\sqrt{2}}{3}$；(b) $c = 2\\sqrt{6}$，面積為 $3\\sqrt{2}$",
          "quickTip": "等腰三角形檢驗：底邊 $c = 2\\sqrt{6}$，底邊上的高 $h = \\sqrt{3^2 - (\\sqrt{6})^2} = \\sqrt{3}$，面積 $= \\frac{1}{2}(2\\sqrt{6})(\\sqrt{3}) = 3\\sqrt{2}$，完美吻合！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "解答題 第19題",
        "topic": "數學歸納法 · 連乘求和公式證明",
        "score": "8分",
        "q": "用數學歸納法證明：對所有正整數 $n$，$$\\sum_{k=1}^{n} k(k + 1)(k + 2) = \\frac{n(n + 1)(n + 2)(n + 3)}{4}$$<br>(a) 寫出完整證明。(8分)",
        "knowledge": {
          "formulas": [
            "\\sum_{k=1}^{m+1} k(k+1)(k+2) = \\sum_{k=1}^{m} k(k+1)(k+2) + (m+1)(m+2)(m+3)"
          ],
          "points": [
            "<b>標準三步驟不可缺</b>：① 奠基（驗證 $n = 1$）；② 歸納假設（設 $n = m$ 成立）；③ 歸納遞推（證 $n = m + 1$ 成立並下結論）。",
            "<b>提取公因式最簡潔</b>：千萬不要把四次多項式全部展開！直接提取公因式 $(m+1)(m+2)(m+3)$，兩行就收工！"
          ],
          "pitfall": "在歸納步驟中若把分子展開成 $m^4 + \\cdots$ 再重新因式分解，既費時又極易出錯；務必直接提公因式 $(m+1)(m+2)(m+3)$！"
        },
        "solution": {
          "thinking": "按照數學歸納法標準三步驟書寫，在 $n = m + 1$ 時先代入歸納假設，再提取公因式化簡至目標形式。",
          "steps": [
            "① <b>奠基步驟</b>：當 $n = 1$ 時，左式 $= 1 \\times 2 \\times 3 = 6$，右式 $= \\frac{1 \\times 2 \\times 3 \\times 4}{4} = 6$，左式 $=$ 右式，命題成立。",
            "② <b>歸納假設</b>：假設當 $n = m$（$m \\in \\mathbb{Z}^+$）時命題成立，即：$$\\sum_{k=1}^{m} k(k + 1)(k + 2) = \\frac{m(m + 1)(m + 2)(m + 3)}{4}$$",
            "③ <b>歸納遞推</b>：當 $n = m + 1$ 時，左式為：",
            "$$\\sum_{k=1}^{m+1} k(k + 1)(k + 2) = \\sum_{k=1}^{m} k(k + 1)(k + 2) + (m + 1)(m + 2)(m + 3)$$",
            "代入歸納假設並提取公因式 $(m + 1)(m + 2)(m + 3)$：",
            "$$= \\frac{m(m + 1)(m + 2)(m + 3)}{4} + (m + 1)(m + 2)(m + 3) = (m + 1)(m + 2)(m + 3)\\left(\\frac{m}{4} + 1\\right)$$",
            "$$= \\frac{(m + 1)(m + 2)(m + 3)(m + 4)}{4}$$",
            "這恰好是 $n = m + 1$ 時的右式，故命題對 $n = m + 1$ 亦成立。由數學歸納法原理，原等式對所有正整數 $n$ 皆成立。"
          ],
          "ans": "證畢",
          "quickTip": "本質是裂項相消：$k(k+1)(k+2) = \\frac{1}{4}\\big[k(k+1)(k+2)(k+3) - (k-1)k(k+1)(k+2)\\big]$，歸納法證明時記住「提公因式，莫展開」！"
        }
      },
      {
        "year": "Mock U",
        "paper": "正卷",
        "qNum": "解答題 第20題",
        "topic": "解析幾何 · 橢圓焦點、水平弦長與三角形面積",
        "score": "8分",
        "q": "已知橢圓 $E: \\frac{x^2}{9} + \\frac{y^2}{4} = 1$。<br>(a) 求兩個焦點。(3分)<br>(b) 直線 $y = 1$ 交 $E$ 於 $A, B$。求弦長 $|AB|$ 及 $\\triangle OAB$ 的面積，其中 $O$ 為原點。(5分)",
        "knowledge": {
          "formulas": [
            "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\ (a > b > 0) \\implies c = \\sqrt{a^2 - b^2}, \\quad F(\\pm c, 0)",
            "S_{\\triangle OAB} = \\frac{1}{2} \\cdot |AB| \\cdot h"
          ],
          "points": [
            "<b>焦點軸判定</b>：誰的分母大，焦點就在哪條軸上！本題 $9 > 4$，焦點在 $x$ 軸上。",
            "<b>水平弦對稱速算</b>：直線 $y = 1$ 平行於 $x$ 軸，兩交點關於 $y$ 軸對稱，弦長直接為 $|x_2 - x_1| = 2|x|$，原點到弦的高即為 $|y| = 1$。"
          ],
          "pitfall": "焦半距公式是 $c^2 = a^2 - b^2 = 9 - 4 = 5$（橢圓用減號），切勿誤用加號算成 $\\sqrt{13}$！"
        },
        "solution": {
          "thinking": "(a) 由標準方程讀出 $a^2, b^2$ 求 $c$ 寫出焦點；(b) 代入 $y = 1$ 求出 $A, B$ 橫坐標，再求弦長與三角形面積。",
          "steps": [
            "(a) 由標準方程 $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$，得 $a^2 = 9$、$b^2 = 4$，焦點在 $x$ 軸上。",
            "焦半距滿足 $c^2 = a^2 - b^2 = 9 - 4 = 5 \\implies c = \\sqrt{5}$，故兩個焦點為 $(-\\sqrt{5}, 0)$ 與 $(\\sqrt{5}, 0)$。",
            "(b) 將 $y = 1$ 代入橢圓方程，得 $\\frac{x^2}{9} + \\frac{1}{4} = 1 \\implies \\frac{x^2}{9} = \\frac{3}{4} \\implies x^2 = \\frac{27}{4}$。",
            "解得 $x = \\pm\\frac{3\\sqrt{3}}{2}$，故兩交點為 $A\\left(-\\frac{3\\sqrt{3}}{2}, 1\\right)$ 與 $B\\left(\\frac{3\\sqrt{3}}{2}, 1\\right)$。",
            "弦長為 $|AB| = \\frac{3\\sqrt{3}}{2} - \\left(-\\frac{3\\sqrt{3}}{2}\\right) = 3\\sqrt{3}$。",
            "原點 $O(0, 0)$ 到水平直線 $y = 1$ 的距離（即高）為 $h = 1$，故：$$S_{\\triangle OAB} = \\frac{1}{2} \\times |AB| \\times h = \\frac{1}{2} \\times 3\\sqrt{3} \\times 1 = \\frac{3\\sqrt{3}}{2}$$"
          ],
          "ans": "(a) $(\\pm\\sqrt{5}, 0)$；(b) $|AB| = 3\\sqrt{3}$，$S_{\\triangle OAB} = \\frac{3\\sqrt{3}}{2}$",
          "quickTip": "對橢圓 $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$，水平直線 $y = t$ 截得的 $\\triangle OAB$ 面積在 $t = \\frac{b}{\\sqrt{2}} = \\sqrt{2}$ 時達最大值 $\\frac{1}{2}ab = 3$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🎯 動態探究：拖動水平線 $y = t$，觀察弦長 $|AB|$ 與 $\\triangle OAB$ 面積變化
            </div>
            <div id="vis-mu-q20" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>高度 $t$：</label>
              <input type="range" id="muQ20Slider" min="-19" max="19" value="10" step="1">
              <span class="ival" id="muQ20Val">y = 1.0</span>
            </div>
            <div class="step-txt" id="muQ20Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mu-q20');
          const slider = host.querySelector('#muQ20Slider');
          const valLbl = host.querySelector('#muQ20Val');
          const info = host.querySelector('#muQ20Info');

          function update(v) {
            const t = v / 10;
            const xVal = 3 * Math.sqrt(Math.max(0, 1 - (t * t) / 4));
            const chord = 2 * xVal;
            const area = 0.5 * chord * Math.abs(t);
            const W = 340, H = 205, cx = 170, cy = 102, sc = 42;
            const sx = u => cx + u * sc;
            const sy = u => cy - u * sc;
            const cF = Math.sqrt(5);

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <ellipse cx="${cx}" cy="${cy}" rx="${3*sc}" ry="${2*sc}" fill="rgba(8,145,178,0.08)" stroke="#0891b2" stroke-width="2"/>
                <polygon points="${sx(0)},${sy(0)} ${sx(-xVal).toFixed(1)},${sy(t).toFixed(1)} ${sx(xVal).toFixed(1)},${sy(t).toFixed(1)}" fill="rgba(225,29,72,0.16)" stroke="#e11d48" stroke-width="1.8"/>
                <line x1="${sx(-xVal).toFixed(1)}" y1="${sy(t).toFixed(1)}" x2="${sx(xVal).toFixed(1)}" y2="${sy(t).toFixed(1)}" stroke="#e11d48" stroke-width="2.4"/>
                <circle cx="${sx(-cF).toFixed(1)}" cy="${sy(0)}" r="3.5" fill="#059669"/>
                <circle cx="${sx(cF).toFixed(1)}" cy="${sy(0)}" r="3.5" fill="#059669"/>
                <text x="${(sx(-cF)-18).toFixed(1)}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#059669">F1</text>
                <text x="${(sx(cF)+4).toFixed(1)}" y="${sy(0)+14}" font-size="10" font-weight="700" fill="#059669">F2</text>
                <circle cx="${sx(-xVal).toFixed(1)}" cy="${sy(t).toFixed(1)}" r="4" fill="#e11d48"/>
                <circle cx="${sx(xVal).toFixed(1)}" cy="${sy(t).toFixed(1)}" r="4" fill="#e11d48"/>
                <circle cx="${sx(0)}" cy="${sy(0)}" r="3.5" fill="#1e293b"/>
              </svg>
            `;
            const isTarget = Math.abs(t - 1) < 0.05;
            valLbl.textContent = `y = ${t.toFixed(1)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `$|AB| = <b>${chord.toFixed(2)}</b>$，$S_{\\triangle OAB} = <b>${area.toFixed(2)}</b>$` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ 題目狀態 $y = 1$：$|AB| = 3\\sqrt{3} \\approx 5.20$，面積 $= \\frac{3\\sqrt{3}}{2} \\approx 2.60$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(10);
        }
      }
    ]
  });
})();
