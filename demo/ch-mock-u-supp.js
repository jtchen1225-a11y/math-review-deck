/* 澳門四校聯考數學模擬卷 Mock U · 附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock U 附加卷",
    year: "Mock U",
    paper: "附加卷",
    title: "澳門四校聯考 數學模擬卷 Mock U 附加卷",
    color: "#c026d3",
    sections: ["綜合題 1~5 題（每題20分，選答3題）"],
    slides: [
      {
        "year": "Mock U",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "空間幾何 · 兩點距離、四面體體積與點到平面距離",
        "score": "20分",
        "q": "四面體 $PABC$ 的頂點為 $A(0,0,0)$、$B(3,0,0)$、$C(0,4,0)$、$P(0,0,12)$。<br>(a) 求 $PB$ 及 $PC$。(6分)<br>(b) 求四面體 $PABC$ 的體積。(6分)<br>(c) 求點 $A$ 到平面 $PBC$ 的距離。(8分)",
        "knowledge": {
          "formulas": [
            "|PQ| = \\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2 + (z_1-z_2)^2}",
            "\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1 \\implies d(O, \\Pi) = \\frac{1}{\\sqrt{\\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2}}}"
          ],
          "points": [
            "<b>牆角三垂直四面體</b>：$AB, AC, AP$ 兩兩互相垂直，直接用截距式寫出平面 $PBC$ 的方程 $\\frac{x}{3} + \\frac{y}{4} + \\frac{z}{12} = 1$ 最快！",
            "<b>等體積法互驗</b>：也可用 $V = \\frac{1}{3} S_{\\triangle PBC} \\cdot d$ 交叉驗算點到平面的距離。"
          ],
          "pitfall": "在 (a) 中記得將根式化為最簡根式：$\\sqrt{153} = 3\\sqrt{17}$、$\\sqrt{160} = 4\\sqrt{10}$；在 (c) 中分子別漏絕對值！"
        },
        "solution": {
          "thinking": "(a) 直接用三維兩點距離公式求側稜長；(b) 以直角三角形 $ABC$ 為底、$PA$ 為高算體積；(c) 寫出平面 $PBC$ 方程並套用點到平面距離公式。",
          "steps": [
            "(a) 由三維兩點距離公式：",
            "$$PB = \\sqrt{(3 - 0)^2 + (0 - 0)^2 + (0 - 12)^2} = \\sqrt{9 + 144} = \\sqrt{153} = 3\\sqrt{17}$$",
            "$$PC = \\sqrt{(0 - 0)^2 + (4 - 0)^2 + (0 - 12)^2} = \\sqrt{16 + 144} = \\sqrt{160} = 4\\sqrt{10}$$",
            "(b) 底面 $\\triangle ABC$ 位於 $xy$ 平面內，且 $AB \\perp AC$，面積為 $S_{\\triangle ABC} = \\frac{1}{2} \\times 3 \\times 4 = 6$。",
            "又 $PA$ 沿 $z$ 軸垂直於底面 $ABC$，高為 $PA = 12$，故四面體體積為：",
            "$$V_{PABC} = \\frac{1}{3} S_{\\triangle ABC} \\cdot PA = \\frac{1}{3} \\times 6 \\times 12 = 24$$",
            "(c) 平面 $PBC$ 在三條坐標軸上的截距分別為 $3, 4, 12$，故其截距式方程為：$$\\frac{x}{3} + \\frac{y}{4} + \\frac{z}{12} = 1$$",
            "兩邊同乘 $12$ 化為一般式：$4x + 3y + z - 12 = 0$（法向量可取 $(4, 3, 1)$）。",
            "點 $A(0, 0, 0)$ 到平面 $PBC$ 的距離為：$$d = \\frac{|4(0) + 3(0) + 1(0) - 12|}{\\sqrt{4^2 + 3^2 + 1^2}} = \\frac{12}{\\sqrt{26}} = \\frac{6\\sqrt{26}}{13}$$"
          ],
          "ans": "(a) $PB = 3\\sqrt{17}$，$PC = 4\\sqrt{10}$；(b) $24$；(c) $\\frac{12}{\\sqrt{26}}$（即 $\\frac{6\\sqrt{26}}{13}$）",
          "quickTip": "牆角四面體秒殺公式：$\\frac{1}{d^2} = \\frac{1}{a^2} + \\frac{1}{b^2} + \\frac{1}{c^2} = \\frac{1}{9} + \\frac{1}{16} + \\frac{1}{144} = \\frac{16 + 9 + 1}{144} = \\frac{26}{144}$，立即得 $d = \\frac{12}{\\sqrt{26}}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：牆角四面體 $PABC$ 與高 $AH \\perp$ 平面 $PBC$
            </div>
            <svg viewBox="0 0 340 220" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <polygon points="122,154 246,182 54,174" fill="rgba(148,163,184,0.14)" stroke="#475569" stroke-width="1.6"/>
              <polygon points="122,22 246,182 54,174" fill="rgba(192,38,211,0.10)" stroke="none"/>
              <line x1="122" y1="22" x2="122" y2="154" stroke="#334155" stroke-width="1.9"/>
              <line x1="122" y1="22" x2="246" y2="182" stroke="#0891b2" stroke-width="2"/>
              <line x1="122" y1="22" x2="54" y2="174" stroke="#0891b2" stroke-width="2"/>
              <line x1="122" y1="154" x2="146" y2="132" stroke="#c026d3" stroke-width="2.2" stroke-dasharray="4,3"/>
              <circle cx="146" cy="132" r="4" fill="#c026d3"/>
              <text x="152" y="128" font-size="11" font-weight="800" fill="#c026d3">H (d = 12/√26)</text>
              <circle cx="122" cy="22" r="3.8" fill="#1e293b"/>
              <text x="130" y="26" font-size="11.5" font-weight="800" fill="#1e293b">P(0,0,12)</text>
              <circle cx="122" cy="154" r="3.8" fill="#1e293b"/>
              <text x="108" y="170" font-size="11.5" font-weight="800" fill="#1e293b">A(0,0,0)</text>
              <circle cx="246" cy="182" r="3.8" fill="#1e293b"/>
              <text x="252" y="186" font-size="11.5" font-weight="800" fill="#1e293b">B(3,0,0)</text>
              <circle cx="54" cy="174" r="3.8" fill="#1e293b"/>
              <text x="10" y="180" font-size="11.5" font-weight="800" fill="#1e293b">C(0,4,0)</text>
              <text x="192" y="102" font-size="10.5" font-weight="700" fill="#0891b2">PB = 3√17</text>
              <text x="34" y="102" font-size="10.5" font-weight="700" fill="#0891b2">PC = 4√10</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              $AB \\perp AC \\perp AP \\implies V = \\frac{1}{6}(3)(4)(12) = 24$，平面 $PBC: 4x + 3y + z = 12$
            </div>
          `;
        }
      },
      {
        "year": "Mock U",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分綜合 · 三次函數極值、閉區間最值與定積分面積",
        "score": "20分",
        "q": "設 $f(x) = x^3 - 3x$。<br>(a) 求駐點並判斷其為局部極大或局部極小。(6分)<br>(b) 求 $f$ 在 $[-2, 2]$ 上的最大、最小值及所有取值位置。(6分)<br>(c) 求曲線與 $x$ 軸所圍兩個有限區域的總面積。(8分)",
        "knowledge": {
          "formulas": [
            "f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)",
            "S = \\int_{-\\sqrt{3}}^{0} f(x)\\,dx + \\int_{0}^{\\sqrt{3}} \\big(-f(x)\\big)\\,dx = 2\\int_{0}^{\\sqrt{3}} (3x - x^3)\\,dx"
          ],
          "points": [
            "<b>閉區間最值比較</b>：同時比較所有區間內駐點與兩個端點 $x = -2, 2$ 的函數值，且注意本題最大、最小值各有「兩個」取值位置！",
            "<b>奇函數對稱求面積</b>：$f(-x) = -f(x)$，曲線與 $x$ 軸在 $[-\\sqrt{3}, 0]$ 和 $[0, \\sqrt{3}]$ 所圍兩區域面積相等，務必取絕對值後相加，切勿直接從 $-\\sqrt{3}$ 積到 $\\sqrt{3}$ 得到 $0$！"
          ],
          "pitfall": "在 (b) 中若漏寫端點位置 $x = 2$（取最大 $2$）與 $x = -2$（取最小 $-2$），就會丟失「所有取值位置」的分數；在 (c) 中面積必須為正數！"
        },
        "solution": {
          "thinking": "(a) 求導定駐點並用導數符號變化判別局部極值；(b) 比較駐點與端點值；(c) 求零點並利用奇函數對稱性用定積分求總面積。",
          "steps": [
            "(a) 求導得 $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$。令 $f'(x) = 0$，得駐點 $x = -1$ 與 $x = 1$。",
            "當 $x \\in (-\\infty, -1)$ 與 $(1, +\\infty)$ 時，$f'(x) > 0$（遞增）；當 $x \\in (-1, 1)$ 時，$f'(x) < 0$（遞減）。",
            "故 $x = -1$ 為局部極大點，局部極大值 $f(-1) = 2$（點 $(-1, 2)$）；$x = 1$ 為局部極小點，局部極小值 $f(1) = -2$（點 $(1, -2)$）。",
            "(b) 計算區間 $[-2, 2]$ 的端點與駐點函數值：$f(-2) = -2$，$f(-1) = 2$，$f(1) = -2$，$f(2) = 2$。",
            "比較得：最大值為 $2$，在 $x = -1$ 及 $x = 2$ 取得；最小值為 $-2$，在 $x = -2$ 及 $x = 1$ 取得。",
            "(c) 令 $f(x) = x(x^2 - 3) = 0$，得曲線與 $x$ 軸的三個交點橫坐標為 $-\\sqrt{3},\\ 0,\\ \\sqrt{3}$。",
            "因 $f(x)$ 為奇函數，且在 $[0, \\sqrt{3}]$ 上 $f(x) \\le 0$，兩有限區域面積相等，故總面積為：",
            "$$S = 2\\int_{0}^{\\sqrt{3}} (3x - x^3)\\,dx = 2\\left[\\frac{3}{2}x^2 - \\frac{1}{4}x^4\\right]_{0}^{\\sqrt{3}} = 2\\left(\\frac{9}{2} - \\frac{9}{4}\\right) = \\frac{9}{2}$$"
          ],
          "ans": "(a) 局部極大點 $(-1, 2)$、局部極小點 $(1, -2)$；(b) 最大值 $2$（$x = -1, 2$），最小值 $-2$（$x = -2, 1$）；(c) $\\frac{9}{2}$",
          "quickTip": "檢查 (b) 的對稱性：$f(x) = x^3 - 3x$ 為奇函數，所以最大值位置 $\\{-1, 2\\}$ 取相反數正好是最小值位置 $\\{1, -2\\}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：拖動 $x \\in [-2, 2]$ 觀察 $f(x) = x^3 - 3x$ 的切線斜率與圍成面積
            </div>
            <div id="vis-mu-sup2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>點 $x$：</label>
              <input type="range" id="muSup2Slider" min="-200" max="200" value="-100" step="5">
              <span class="ival" id="muSup2Val">x = -1.00</span>
            </div>
            <div class="step-txt" id="muSup2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mu-sup2');
          const slider = host.querySelector('#muSup2Slider');
          const valLbl = host.querySelector('#muSup2Val');
          const info = host.querySelector('#muSup2Info');

          function update(v) {
            const x = v / 100;
            const y = x * x * x - 3 * x;
            const slope = 3 * x * x - 3;
            const W = 340, H = 205, cx = 170, cy = 102, scx = 68, scy = 36;
            const sx = u => cx + u * scx;
            const sy = u => cy - u * scy;
            const r3 = Math.sqrt(3);

            let curve = '';
            for (let t = -2; t <= 2.001; t += 0.05) {
              curve += (curve === '' ? 'M' : 'L') + `${sx(t).toFixed(1)},${sy(t*t*t - 3*t).toFixed(1)}`;
            }
            let leftArea = `M${sx(-r3).toFixed(1)},${sy(0)}`;
            for (let t = -r3; t <= 0.001; t += 0.05) {
              leftArea += ` L${sx(t).toFixed(1)},${sy(t*t*t - 3*t).toFixed(1)}`;
            }
            leftArea += ` L${sx(0)},${sy(0)} Z`;

            let rightArea = `M${sx(0)},${sy(0)}`;
            for (let t = 0; t <= r3 + 0.001; t += 0.05) {
              const tt = Math.min(t, r3);
              rightArea += ` L${sx(tt).toFixed(1)},${sy(tt*tt*tt - 3*tt).toFixed(1)}`;
            }
            rightArea += ` L${sx(r3).toFixed(1)},${sy(0)} Z`;

            const dx = 0.55;
            const x1 = x - dx, y1 = y - slope * dx;
            const x2 = x + dx, y2 = y + slope * dx;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <path d="${leftArea}" fill="rgba(192,38,211,0.16)" stroke="none"/>
                <path d="${rightArea}" fill="rgba(8,145,178,0.16)" stroke="none"/>
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.2"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.2"/>
                <path d="${curve}" fill="none" stroke="#2563eb" stroke-width="2.4"/>
                <line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4,2"/>
                <circle cx="${sx(-1)}" cy="${sy(2)}" r="3.5" fill="#059669"/>
                <circle cx="${sx(1)}" cy="${sy(-2)}" r="3.5" fill="#059669"/>
                <circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="4.8" fill="#e11d48"/>
                <text x="${sx(-r3)-16}" y="${cy+14}" font-size="9.5" font-weight="700" fill="#475569">-√3</text>
                <text x="${sx(r3)-4}" y="${cy-6}" font-size="9.5" font-weight="700" fill="#475569">√3</text>
              </svg>
            `;
            const isCrit = Math.abs(Math.abs(x) - 1) < 0.03;
            valLbl.textContent = `x = ${x.toFixed(2)}` + (isCrit ? ' ★' : '');
            info.innerHTML = `$f(${x.toFixed(2)}) = <b>${y.toFixed(2)}</b>$，$f'(${x.toFixed(2)}) = <b>${slope.toFixed(2)}</b>$（陰影總面積 $= \\frac{9}{2} = 4.5$）` +
              (isCrit ? `<br><span style="color:#059669; font-weight:800;">★ 駐點 $f' = 0$：${x < 0 ? '局部極大點 $(-1, 2)$' : '局部極小點 $(1, -2)$'}！</span>` : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(-100);
        }
      },
      {
        "year": "Mock U",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何 · 拋物線焦點弦與兩切線垂直性",
        "score": "20分",
        "q": "拋物線為 $y^2 = 8x$，焦點為 $F$。過 $F$ 且斜率為 $1$ 的直線交拋物線於 $A, B$。<br>(a) 求 $A, B$ 的坐標。(6分)<br>(b) 求弦 $AB$ 的長。(6分)<br>(c) 求 $A, B$ 處切線的交點 $T$，並證明兩切線互相垂直。(8分)",
        "knowledge": {
          "formulas": [
            "y^2 = 4px \\ (p = 2) \\implies F(2, 0), \\quad \\text{切線 } y y_0 = 4(x + x_0)",
            "|AB| = \\sqrt{1 + k^2}|x_A - x_B| = x_A + x_B + 2p"
          ],
          "points": [
            "<b>焦點弦雙重速算</b>：除了用 $|AB| = \\sqrt{2}|x_A - x_B| = 16$，還可用拋物線焦點弦公式 $|AB| = x_A + x_B + 4 = 12 + 4 = 16$ 一秒驗證！",
            "<b>阿基米德三角形經典性質</b>：拋物線焦點弦兩端點的切線，必然相交於準線 $x = -2$ 上，且兩切線恆互相垂直！"
          ],
          "pitfall": "在 (a) 中求得 $x = 6 \\pm 4\\sqrt{2}$ 後，必須同號配對代入 $y = x - 2$ 得 $y = 4 \\pm 4\\sqrt{2}$，切勿交叉配錯正負號！"
        },
        "solution": {
          "thinking": "(a) 寫出焦點 $F(2,0)$ 與直線 $y = x - 2$，聯立解一元二次方程；(b) 用弦長公式求 $|AB|$；(c) 寫出切線方程聯立求交點 $T$，再計算兩切線斜率積證明垂直。",
          "steps": [
            "(a) 由 $y^2 = 8x$ 得 $4p = 8 \\implies p = 2$，故焦點為 $F(2, 0)$。過 $F$ 且斜率為 $1$ 的直線方程為 $y = x - 2$。",
            "代入拋物線方程得 $(x - 2)^2 = 8x \\implies x^2 - 12x + 4 = 0$。",
            "由求根公式得 $x = \\frac{12 \\pm \\sqrt{144 - 16}}{2} = 6 \\pm 4\\sqrt{2}$。",
            "代回 $y = x - 2$，得對應縱坐標 $y = 4 \\pm 4\\sqrt{2}$（同號配對）。",
            "故兩交點為 $A(6 + 4\\sqrt{2},\\ 4 + 4\\sqrt{2})$ 與 $B(6 - 4\\sqrt{2},\\ 4 - 4\\sqrt{2})$。",
            "(b) 兩點橫坐標之差為 $|x_A - x_B| = 8\\sqrt{2}$，又直線斜率 $k = 1$，故弦長為：",
            "$$|AB| = \\sqrt{1 + 1^2}\\,|x_A - x_B| = \\sqrt{2} \\cdot 8\\sqrt{2} = 16$$",
            "(c) 對 $y^2 = 8x$ 隱微分得 $2y y' = 8 \\implies y' = \\frac{4}{y}$，故拋物線上點 $(x_0, y_0)$ 處的切線方程為 $y y_0 = 4(x + x_0)$。",
            "設兩切線交點為 $T(x_T, y_T)$，則同時滿足 $y_T y_A = 4(x_T + x_A)$ 與 $y_T y_B = 4(x_T + x_B)$。",
            "兩式相減得 $y_T(y_A - y_B) = 4(x_A - x_B)$；因 $y_A - y_B = x_A - x_B \\ne 0$，故 $y_T = 4$。",
            "代回第一式得 $4 y_A = 4(x_T + x_A) \\implies x_T = y_A - x_A = -2$，故交點為 $T(-2, 4)$。",
            "兩切線斜率分別為 $k_A = \\frac{4}{y_A}$、$k_B = \\frac{4}{y_B}$。因 $y_A y_B = (4 + 4\\sqrt{2})(4 - 4\\sqrt{2}) = 16 - 32 = -16$，故：$$k_A k_B = \\frac{16}{y_A y_B} = \\frac{16}{-16} = -1$$",
            "因此 $A, B$ 處的兩條切線互相垂直。"
          ],
          "ans": "(a) $(6 + 4\\sqrt{2}, 4 + 4\\sqrt{2})$ 與 $(6 - 4\\sqrt{2}, 4 - 4\\sqrt{2})$；(b) $16$；(c) $T(-2, 4)$，兩切線斜率積為 $-1$ 故互相垂直",
          "quickTip": "記住拋物線焦點弦通用結論：焦點弦斜率為 $k$ 時，兩切線交點必為準線上的 $T\\left(-p, \\frac{2p}{k}\\right) = (-2, 4)$，且 $y_A y_B = -4p^2 = -16$ 恆成立！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📐 動態探究：改變過焦點直線斜率 $k$，驗證切線交點 $T$ 恆在準線 $x = -2$ 且互相垂直
            </div>
            <div id="vis-mu-sup3" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>斜率 $k$：</label>
              <input type="range" id="muSup3Slider" min="6" max="24" value="10" step="1">
              <span class="ival" id="muSup3Val">k = 1.0</span>
            </div>
            <div class="step-txt" id="muSup3Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mu-sup3');
          const slider = host.querySelector('#muSup3Slider');
          const valLbl = host.querySelector('#muSup3Val');
          const info = host.querySelector('#muSup3Info');

          function update(v) {
            const k = v / 10;
            const b = -4 - 8 / (k * k);
            const disc = Math.sqrt(b * b - 16);
            const xA = (-b + disc) / 2;
            const xB = (-b - disc) / 2;
            const yA = k * (xA - 2);
            const yB = k * (xB - 2);
            const xT = -2, yT = 4 / k;
            const chord = xA + xB + 4;

            const W = 340, H = 205, ox = 72, oy = 115, sc = 14.5;
            const sx = u => ox + u * sc;
            const sy = u => oy - u * sc;

            let pTop = '', pBot = '';
            for (let y = 0; y <= 10.5; y += 0.35) {
              const x = (y * y) / 8;
              pTop += (pTop === '' ? 'M' : 'L') + `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
              pBot += (pBot === '' ? 'M' : 'L') + `${sx(x).toFixed(1)},${sy(-y).toFixed(1)}`;
            }

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <line x1="12" y1="${oy}" x2="${W-12}" y2="${oy}" stroke="#94a3b8" stroke-width="1.1"/>
                <line x1="${ox}" y1="10" x2="${ox}" y2="${H-10}" stroke="#94a3b8" stroke-width="1.1"/>
                <line x1="${sx(-2)}" y1="10" x2="${sx(-2)}" y2="${H-10}" stroke="#9333ea" stroke-width="1.4" stroke-dasharray="4,3"/>
                <path d="${pTop}" fill="none" stroke="#0891b2" stroke-width="2"/>
                <path d="${pBot}" fill="none" stroke="#0891b2" stroke-width="2"/>
                <line x1="${sx(xA).toFixed(1)}" y1="${sy(yA).toFixed(1)}" x2="${sx(xB).toFixed(1)}" y2="${sy(yB).toFixed(1)}" stroke="#e11d48" stroke-width="2"/>
                <line x1="${sx(xT).toFixed(1)}" y1="${sy(yT).toFixed(1)}" x2="${sx(xA).toFixed(1)}" y2="${sy(yA).toFixed(1)}" stroke="#c026d3" stroke-width="1.7" stroke-dasharray="4,2"/>
                <line x1="${sx(xT).toFixed(1)}" y1="${sy(yT).toFixed(1)}" x2="${sx(xB).toFixed(1)}" y2="${sy(yB).toFixed(1)}" stroke="#c026d3" stroke-width="1.7" stroke-dasharray="4,2"/>
                <circle cx="${sx(2)}" cy="${sy(0)}" r="3.8" fill="#059669"/>
                <text x="${sx(2)+4}" y="${sy(0)+13}" font-size="10" font-weight="700" fill="#059669">F(2,0)</text>
                <circle cx="${sx(xT).toFixed(1)}" cy="${sy(yT).toFixed(1)}" r="4.5" fill="#c026d3"/>
                <text x="${(sx(xT)-36).toFixed(1)}" y="${(sy(yT)-5).toFixed(1)}" font-size="10" font-weight="800" fill="#c026d3">T(-2,${yT.toFixed(1)})</text>
                <circle cx="${sx(xA).toFixed(1)}" cy="${sy(yA).toFixed(1)}" r="4" fill="#e11d48"/>
                <circle cx="${sx(xB).toFixed(1)}" cy="${sy(yB).toFixed(1)}" r="4" fill="#e11d48"/>
              </svg>
            `;
            const isTarget = Math.abs(k - 1) < 0.05;
            valLbl.textContent = `k = ${k.toFixed(1)}` + (isTarget ? ' ★' : '');
            info.innerHTML = `弦長 $|AB| = <b>${chord.toFixed(1)}</b>$，交點 $T(-2, ${yT.toFixed(2)})$ 恆在準線 $x=-2$ 且 $TA \\perp TB$` +
              (isTarget ? '<br><span style="color:#059669; font-weight:800;">★ 題目狀態 $k = 1$：$|AB| = 16$，$T(-2, 4)$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(10);
        }
      },
      {
        "year": "Mock U",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數與三角 · 複數開平方、棣莫弗公式與三角方程",
        "score": "20分",
        "q": "設 $z = \\frac{1 + i}{1 - i}$。<br>(a) 求 $z$ 的代數式、模及主輻角（取 $(-\\pi, \\pi]$）。(6分)<br>(b) 求方程 $w^2 = z$ 的所有複數根。(6分)<br>(c) 利用棣莫弗公式導出 $\\cos 2\\theta = 1 - 2\\sin^2\\theta$，並解 $\\cos 2\\theta = \\sin\\theta$（$0 \\le \\theta < 2\\pi$）。(8分)",
        "knowledge": {
          "formulas": [
            "w^n = r(\\cos\\varphi + i\\sin\\varphi) \\implies w_k = r^{1/n}\\left(\\cos\\frac{\\varphi + 2k\\pi}{n} + i\\sin\\frac{\\varphi + 2k\\pi}{n}\\right)",
            "(\\cos\\theta + i\\sin\\theta)^2 = \\cos 2\\theta + i\\sin 2\\theta"
          ],
          "points": [
            "<b>複數除法乘共軛</b>：分子分母同乘 $1 + i$，分母化為實數 $1^2 + 1^2 = 2$，瞬間化簡出 $z = i$。",
            "<b>複數開 $n$ 次方根對稱性</b>：開平方的兩個根必互為相反數，在複平面上關於原點對稱！"
          ],
          "pitfall": "解三角方程 $2\\sin^2\\theta + \\sin\\theta - 1 = 0$ 時，別忘記 $\\sin\\theta = \\frac{1}{2}$ 在 $[0, 2\\pi)$ 內有「兩個」解 $\\frac{\\pi}{6}$ 與 $\\frac{5\\pi}{6}$，加上 $\\sin\\theta = -1$ 的 $\\frac{3\\pi}{2}$ 共 $3$ 個解！"
        },
        "solution": {
          "thinking": "(a) 分母實數化求出 $z = i$ 並寫出模與主輻角；(b) 將 $i$ 寫成三角形式開平方求兩根；(c) 展開 $(\\cos\\theta + i\\sin\\theta)^2$ 比較實部導出二倍角公式，再化為關於 $\\sin\\theta$ 的二次方程求解。",
          "steps": [
            "(a) 分子分母同乘 $1 + i$：$$z = \\frac{(1 + i)^2}{(1 - i)(1 + i)} = \\frac{1 + 2i - 1}{1 + 1} = i$$",
            "故 $z$ 的代數式為 $i$，模為 $|z| = 1$，主輻角為 $\\operatorname{Arg}(z) = \\frac{\\pi}{2} \\in (-\\pi, \\pi]$。",
            "(b) 將 $z = i$ 寫成三角形式：$z = \\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}$。設 $w = r(\\cos\\alpha + i\\sin\\alpha)$，由 $w^2 = z$ 得 $r^2 = 1 \\implies r = 1$，且 $2\\alpha = \\frac{\\pi}{2} + 2k\\pi$（$k = 0, 1$）。",
            "當 $k = 0$ 時，$\\alpha = \\frac{\\pi}{4}$，得 $w_1 = \\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4} = \\frac{1 + i}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}i$；",
            "當 $k = 1$ 時，$\\alpha = \\frac{5\\pi}{4}$，得 $w_2 = \\cos\\frac{5\\pi}{4} + i\\sin\\frac{5\\pi}{4} = -\\frac{1 + i}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2}i$。",
            "(c) 由棣莫弗公式：$$\\cos 2\\theta + i\\sin 2\\theta = (\\cos\\theta + i\\sin\\theta)^2 = (\\cos^2\\theta - \\sin^2\\theta) + i(2\\sin\\theta\\cos\\theta)$$",
            "比較兩邊實部並代入 $\\cos^2\\theta = 1 - \\sin^2\\theta$，得：$$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 1 - 2\\sin^2\\theta$$",
            "代入方程 $\\cos 2\\theta = \\sin\\theta$，設 $s = \\sin\\theta$，得 $1 - 2s^2 = s \\implies 2s^2 + s - 1 = 0 \\implies (2s - 1)(s + 1) = 0$。",
            "解得 $\\sin\\theta = \\frac{1}{2}$ 或 $\\sin\\theta = -1$。在 $0 \\le \\theta < 2\\pi$ 內：",
            "① $\\sin\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6}$ 或 $\\frac{5\\pi}{6}$；② $\\sin\\theta = -1 \\implies \\theta = \\frac{3\\pi}{2}$。",
            "故全部解為 $\\theta \\in \\left\\{\\frac{\\pi}{6},\\ \\frac{5\\pi}{6},\\ \\frac{3\\pi}{2}\\right\\}$。"
          ],
          "ans": "(a) $z = i$，模 $1$，主輻角 $\\frac{\\pi}{2}$；(b) $w = \\pm\\frac{1 + i}{\\sqrt{2}}$；(c) 證畢，三解為 $\\frac{\\pi}{6},\\ \\frac{5\\pi}{6},\\ \\frac{3\\pi}{2}$",
          "quickTip": "記住兩個高頻複數秒化式：$\\frac{1+i}{1-i} = i$、$\\frac{1-i}{1+i} = -i$；且 $i$ 的平方根直接由 $(1+i)^2 = 2i$ 除以 $2$ 得 $\\pm\\frac{1+i}{\\sqrt{2}}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🟣 單位圓幾何：$z = i$、平方根 $w_{1,2}$ 與 $\\cos 2\\theta = \\sin\\theta$ 的三個解
            </div>
            <svg viewBox="0 0 340 210" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="50" y1="105" x2="290" y2="105" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="170" y1="12" x2="170" y2="198" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="170" cy="105" r="76" fill="none" stroke="#0891b2" stroke-width="1.8"/>
              <line x1="223.7" y1="51.3" x2="116.3" y2="158.7" stroke="#c026d3" stroke-width="1.6" stroke-dasharray="4,3"/>
              <polygon points="235.8,67 104.2,67 170,181" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.5"/>
              <circle cx="170" cy="29" r="5" fill="#0891b2"/>
              <text x="178" y="28" font-size="10.5" font-weight="800" fill="#0891b2">z = i (π/2)</text>
              <circle cx="223.7" cy="51.3" r="4.8" fill="#c026d3"/>
              <text x="231" y="51" font-size="10.5" font-weight="800" fill="#c026d3">w1 (π/4)</text>
              <circle cx="116.3" cy="158.7" r="4.8" fill="#c026d3"/>
              <text x="62" y="168" font-size="10.5" font-weight="800" fill="#c026d3">w2 (5π/4)</text>
              <circle cx="235.8" cy="67" r="4.5" fill="#059669"/>
              <text x="242" y="72" font-size="10" font-weight="700" fill="#059669">π/6</text>
              <circle cx="104.2" cy="67" r="4.5" fill="#059669"/>
              <text x="76" y="72" font-size="10" font-weight="700" fill="#059669">5π/6</text>
              <circle cx="170" cy="181" r="4.5" fill="#059669"/>
              <text x="177" y="192" font-size="10" font-weight="700" fill="#059669">3π/2</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              紫點為 $w^2 = i$ 的對稱兩根；綠點構成正三角形，對應 (c) 的三個角 $\\frac{\\pi}{6},\\frac{5\\pi}{6},\\frac{3\\pi}{2}$
            </div>
          `;
        }
      },
      {
        "year": "Mock U",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 含參線性方程組與不等式組",
        "score": "20分",
        "q": "考慮實參數 $k$ 的線性方程組：$$\\begin{cases} x + y + z = 1 \\\\ x + ky + z = 2 \\\\ x + y + kz = 3 \\end{cases}$$<br>(a) 求係數行列式。(6分)<br>(b) 討論解的存在性，並在唯一解時求解。(8分)<br>(c) 求使唯一解三個分量皆非負的全部 $k$。(6分)",
        "knowledge": {
          "formulas": [
            "D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & 1 \\\\ 1 & 1 & k \\end{vmatrix} = (k - 1)^2"
          ],
          "points": [
            "<b>行變換化上三角</b>：第 2、3 行分別減去第 1 行，瞬間得到對角元素為 $1, k-1, k-1$ 的上三角行列式，完全不用展開九項！",
            "<b>直接相減消元</b>：由第 2 式減第 1 式直接得 $(k-1)y = 1$，第 3 式減第 1 式直接得 $(k-1)z = 2$，比克拉默法則快三倍！"
          ],
          "pitfall": "在 (c) 中解 $x = \\frac{k - 4}{k - 1} \\ge 0$ 時不能忘了同時要求 $y = \\frac{1}{k - 1} \\ge 0$ 與 $z = \\frac{2}{k - 1} \\ge 0$（限制 $k > 1$），因此不可納入 $k < 1$ 的區間！"
        },
        "solution": {
          "thinking": "(a) 用初等行變換把係數行列式化為上三角；(b) 分 $k = 1$ 與 $k \\ne 1$ 討論，後者直接兩式相減求解；(c) 聯立三個非負不等式求交集。",
          "steps": [
            "(a) 將係數行列式的第 2 行與第 3 行分別減去第 1 行：",
            "$$D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & k & 1 \\\\ 1 & 1 & k \\end{vmatrix} = \\begin{vmatrix} 1 & 1 & 1 \\\\ 0 & k - 1 & 0 \\\\ 0 & 0 & k - 1 \\end{vmatrix} = 1 \\cdot (k - 1) \\cdot (k - 1) = (k - 1)^2$$",
            "(b) ① 當 $k = 1$ 時，第 1 式為 $x + y + z = 1$，第 2 式為 $x + y + z = 2$，兩式左側相同而右側不同，產生矛盾，故方程組無解。",
            "② 當 $k \\ne 1$ 時，係數行列式 $D = (k - 1)^2 \\ne 0$，方程組有唯一解。",
            "第 2 式減第 1 式得 $(k - 1)y = 1 \\implies y = \\frac{1}{k - 1}$；",
            "第 3 式減第 1 式得 $(k - 1)z = 2 \\implies z = \\frac{2}{k - 1}$；",
            "代回第 1 式得 $x = 1 - y - z = 1 - \\frac{3}{k - 1} = \\frac{k - 4}{k - 1}$。",
            "故唯一解為 $(x, y, z) = \\left(\\frac{k - 4}{k - 1},\\ \\frac{1}{k - 1},\\ \\frac{2}{k - 1}\\right)$。",
            "(c) 要求唯一解滿足 $x \\ge 0,\\ y \\ge 0,\\ z \\ge 0$ 且 $k \\ne 1$：",
            "由 $y = \\frac{1}{k - 1} \\ge 0$ 與 $z = \\frac{2}{k - 1} \\ge 0$（分子為正），必有 $k - 1 > 0 \\implies k > 1$。",
            "在 $k > 1$ 下，$x = \\frac{k - 4}{k - 1} \\ge 0 \\iff k - 4 \\ge 0 \\iff k \\ge 4$。",
            "綜上，全部滿足條件的 $k$ 為 $k \\in [4, +\\infty)$。"
          ],
          "ans": "(a) $(k - 1)^2$；(b) $k = 1$ 無解；$k \\ne 1$ 唯一解 $\\left(\\frac{k-4}{k-1}, \\frac{1}{k-1}, \\frac{2}{k-1}\\right)$；(c) $[4, +\\infty)$",
          "quickTip": "端點驗算：代入 $k = 4$，唯一解為 $(x, y, z) = \\left(0, \\frac{1}{3}, \\frac{2}{3}\\right)$，滿足 $x+y+z=1$、$x+4y+z=2$、$x+y+4z=3$，完美！"
        }
      }
    ]
  });
})();
