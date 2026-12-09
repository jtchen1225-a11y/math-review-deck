/* 澳門四校聯考數學模擬卷 Mock W · 附加卷 (5 題全) */
(function() {
  const DECK = window.DECK = window.DECK || [];

  DECK.push({
    ch: "Mock W 附加卷",
    year: "Mock W",
    paper: "附加卷",
    title: "澳門四校聯考 數學模擬卷 Mock W 附加卷",
    color: "#7c3aed",
    sections: ["綜合題 1~5 題（每題20分，選答3題）"],
    slides: [
      {
        "year": "Mock W",
        "paper": "附加卷",
        "qNum": "第1題",
        "topic": "立體幾何與空間向量 · 線面角、二面角與點面距",
        "score": "20分",
        "q": "四棱錐 $PABCD$ 的底面為邊長 $2$ 的正方形，$A(0,0,0)$、$B(2,0,0)$、$C(2,2,0)$、$D(0,2,0)$，且 $P(0,0,2)$。<br>(a) 求 $PC$ 及四棱錐體積。(6分)<br>(b) 求 $PB$ 與底面所成角。(6分)<br>(c) 求平面 $PBC$ 與底面的銳二面角，以及 $A$ 到平面 $PBC$ 的距離。(8分)",
        "knowledge": {
          "formulas": [
            "V = \\frac{1}{3} S_{\\text{底}} h",
            "\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}",
            "d(A, \\Pi) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}"
          ],
          "points": [
            "<b>直觀平面方程</b>：點 $P(0,0,2)$、$B(2,0,0)$、$C(2,2,0)$ 皆滿足 $x + z = 2$（與 $y$ 無關，平行於 $y$ 軸），直接讀出法向量 $\\vec{n}_1 = (1, 0, 1)$！",
            "<b>純幾何秒驗證</b>：因 $BC \\perp$ 平面 $PAB$，故二面角 $P\\text{-}BC\\text{-}A$ 的平面角就是 $\\angle PBA = 45^\\circ$；$A$ 到平面 $PBC$ 的距離就是等腰直角 $\\triangle PAB$ 斜邊上的高 $\\sqrt{2}$！"
          ],
          "pitfall": "四棱錐體積公式切勿忘記係數 $\\frac{1}{3}$；計算點到平面距離時，平面方程須先寫成標準一般式 $x + z - 2 = 0$ 再代公式！"
        },
        "solution": {
          "thinking": "(a) 用兩點距離公式求 $PC$，由 $PA \\perp$ 底面算體積；(b) 利用 $PA \\perp$ 底面找 $PB$ 的正射影 $AB$；(c) 寫出平面 $PBC$ 方程與法向量求二面角及點面距。",
          "steps": [
            "(a) 由兩點距離公式：$PC = \\sqrt{(2 - 0)^2 + (2 - 0)^2 + (0 - 2)^2} = \\sqrt{4 + 4 + 4} = 2\\sqrt{3}$。",
            "底面正方形 $ABCD$ 面積 $S = 2 \\times 2 = 4$，因 $P(0,0,2)$ 在 $A(0,0,0)$ 正上方，故高 $h = PA = 2$。",
            "四棱錐體積為：$V = \\frac{1}{3} S h = \\frac{1}{3} \\times 4 \\times 2 = \\frac{8}{3}$。",
            "(b) 因 $PA \\perp$ 底面 $ABCD$，故 $PB$ 在底面上的正射影為 $AB$，所成角為 $\\angle PBA$。",
            "在直角 $\\triangle PAB$ 中，$PA = 2$，$AB = 2$，故 $\\tan\\angle PBA = \\frac{PA}{AB} = \\frac{2}{2} = 1$，所成角為 $45^\\circ$（即 $\\frac{\\pi}{4}$）。",
            "(c) 檢驗 $P(0,0,2)$、$B(2,0,0)$、$C(2,2,0)$ 三點，均滿足方程 $x + z = 2$，故平面 $PBC$ 的方程為 $x + z - 2 = 0$，法向量 $\\vec{n}_1 = (1, 0, 1)$。",
            "底面 $ABCD$（即 $xy$ 平面）的法向量為 $\\vec{n}_2 = (0, 0, 1)$，所求銳二面角 $\\theta$ 滿足：",
            "$$\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = \\frac{|1|}{\\sqrt{1^2 + 0^2 + 1^2} \\cdot 1} = \\frac{1}{\\sqrt{2}} \\implies \\theta = 45^\\circ \\ \\left(\\frac{\\pi}{4}\\right)$$",
            "點 $A(0, 0, 0)$ 到平面 $PBC$（$x + z - 2 = 0$）的距離為：",
            "$$d = \\frac{|0 + 0 - 2|}{\\sqrt{1^2 + 0^2 + 1^2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$$"
          ],
          "ans": "(a) $PC = 2\\sqrt{3}$，體積 $\\frac{8}{3}$；(b) $45^\\circ$（或 $\\frac{\\pi}{4}$）；(c) 銳二面角 $45^\\circ$（或 $\\frac{\\pi}{4}$），距離 $\\sqrt{2}$",
          "quickTip": "等體積法驗算點面距：$V_{A\\text{-}PBC} = V_{P\\text{-}ABC} = \\frac{4}{3}$，而 $S_{\\triangle PBC} = \\frac{1}{2} \\cdot 2 \\cdot 2\\sqrt{2} = 2\\sqrt{2}$，故 $d = \\frac{3V}{S} = \\frac{4}{2\\sqrt{2}} = \\sqrt{2}$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🧊 空間幾何結構：直立四棱錐 $PABCD$、平面 $PBC$ 與垂線 $AH$
            </div>
            <svg viewBox="0 0 340 220" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <polygon points="82,148 206,184 268,144 144,108" fill="rgba(148,163,184,0.14)" stroke="#475569" stroke-width="1.5"/>
              <polygon points="82,34 206,184 268,144" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="2"/>
              <line x1="82" y1="34" x2="82" y2="148" stroke="#1e293b" stroke-width="2"/>
              <line x1="82" y1="34" x2="144" y2="108" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,3"/>
              <line x1="82" y1="34" x2="268" y2="144" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="5,3"/>
              <line x1="82" y1="148" x2="144" y2="109" stroke="#e11d48" stroke-width="2.2"/>
              <circle cx="82" cy="34" r="4" fill="#1e293b"/>
              <text x="90" y="34" font-size="11.5" font-weight="800" fill="#1e293b">P(0,0,2)</text>
              <circle cx="82" cy="148" r="4" fill="#1e293b"/>
              <text x="32" y="154" font-size="11.5" font-weight="800" fill="#1e293b">A(0,0,0)</text>
              <circle cx="206" cy="184" r="4" fill="#7c3aed"/>
              <text x="200" y="201" font-size="11.5" font-weight="800" fill="#7c3aed">B(2,0,0)</text>
              <circle cx="268" cy="144" r="4" fill="#7c3aed"/>
              <text x="274" y="148" font-size="11.5" font-weight="800" fill="#7c3aed">C(2,2,0)</text>
              <circle cx="144" cy="108" r="3.6" fill="#475569"/>
              <text x="148" y="102" font-size="11" font-weight="700" fill="#475569">D(0,2,0)</text>
              <circle cx="144" cy="109" r="4.2" fill="#e11d48"/>
              <text x="108" y="128" font-size="10.5" font-weight="800" fill="#e11d48">H(1,0,1)</text>
              <text x="176" y="84" font-size="10.5" font-weight="700" fill="#0284c7">PC = 2√3</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              $H(1,0,1)$ 為 $PB$ 中點且 $AH \\perp$ 平面 $PBC$，$AH = \\sqrt{2}$，二面角 $= 45^\\circ$
            </div>
          `;
        }
      },
      {
        "year": "Mock W",
        "paper": "附加卷",
        "qNum": "第2題",
        "topic": "微積分綜合 · 駐點性質、閉區間最值與定積分面積",
        "score": "20分",
        "q": "設 $f(x) = x^4 - 4x^2$。<br>(a) 求全部駐點及其性質。(6分)<br>(b) 求 $f$ 在 $[-2, 2]$ 上的最大及最小值，列出所有位置。(6分)<br>(c) 求曲線與 $x$ 軸在 $[-2, 2]$ 之間的總面積。(8分)",
        "knowledge": {
          "formulas": [
            "f'(x) = 4x^3 - 8x = 4x(x^2 - 2), \\quad f''(x) = 12x^2 - 8",
            "S = \\int_{-2}^{2} |f(x)|\\,dx = 2\\int_0^2 (4x^2 - x^4)\\,dx"
          ],
          "points": [
            "<b>偶函數對稱性</b>：$f(-x) = f(x)$ 關於 $y$ 軸對稱，因此 (c) 的總面積直接化為 $2\\int_0^2 (4x^2 - x^4)\\,dx$，大幅降低計算錯誤率！",
            "<b>閉區間最值必查端點</b>：除三個駐點外，必須比較端點 $f(\\pm 2) = 0$，發現最大值 $0$ 同時在 $x = -2, 0, 2$ 三處取得！"
          ],
          "pitfall": "在 (c) 中曲線位於 $x$ 軸下方（$f(x) \\le 0$），求面積必須取 $-f(x) = 4x^2 - x^4$ 積分，切勿直接積 $f(x)$ 得出負面積 $-\\frac{128}{15}$！"
        },
        "solution": {
          "thinking": "(a) 求一階導數解駐點，再用二階導數（或符號表）判別極值性質；(b) 比較駐點與端點函數值；(c) 利用偶函數性與 $f(x) \\le 0$ 積分求總面積。",
          "steps": [
            "(a) 求導得 $f'(x) = 4x^3 - 8x = 4x(x^2 - 2)$，二階導數 $f''(x) = 12x^2 - 8$。",
            "令 $f'(x) = 0$，得全部駐點橫坐標為 $x = 0, \\ -\\sqrt{2}, \\ \\sqrt{2}$。",
            "判別性質：① $f''(0) = -8 < 0$，故 $(0, 0)$ 為局部極大值點，極大值 $f(0) = 0$；",
            "② $f''(\\pm\\sqrt{2}) = 12(2) - 8 = 16 > 0$，故 $(-\\sqrt{2}, -4)$ 與 $(\\sqrt{2}, -4)$ 為局部極小值點，極小值 $f(\\pm\\sqrt{2}) = -4$。",
            "(b) 比較閉區間 $[-2, 2]$ 內所有駐點與端點的值：$f(-2) = 0$、$f(-\\sqrt{2}) = -4$、$f(0) = 0$、$f(\\sqrt{2}) = -4$、$f(2) = 0$。",
            "故最大值為 $0$，在 $x = -2, \\ 0, \\ 2$ 處取得；最小值為 $-4$，在 $x = -\\sqrt{2}, \\ \\sqrt{2}$ 處取得。",
            "(c) 在 $[-2, 2]$ 上，$f(x) = x^2(x^2 - 4) \\le 0$，且 $f(x)$ 為偶函數，故曲線與 $x$ 軸所圍總面積為：",
            "$$S = \\int_{-2}^{2} (-f(x))\\,dx = 2\\int_0^2 (4x^2 - x^4)\\,dx = 2\\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2$$",
            "$$= 2\\left(\\frac{32}{3} - \\frac{32}{5}\\right) = 2 \\cdot \\frac{160 - 96}{15} = \\frac{128}{15}$$"
          ],
          "ans": "(a) $x = 0$ 局部極大值 $0$，$x = \\pm\\sqrt{2}$ 局部極小值 $-4$；(b) 最大值 $0$（$x = -2, 0, 2$），最小值 $-4$（$x = \\pm\\sqrt{2}$）；(c) $\\frac{128}{15}$",
          "quickTip": "記住 W 形四次偶函數特徵：$f(x) = x^2(x-2)(x+2)$ 在 $x=0$ 與 $x$ 軸相切，兩側谷底高度相同均為 $-4$！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              📈 動態探究：沿 $f(x) = x^4 - 4x^2$ 移動點 $x$，觀察切線斜率與極值
            </div>
            <div id="vis-mw-sup2" style="width:100%; max-width:360px;"></div>
            <div class="ictrl">
              <label>位置 $x$：</label>
              <input type="range" id="mwSup2Slider" min="-200" max="200" value="141" step="1">
              <span class="ival" id="mwSup2Val">x = 1.41</span>
            </div>
            <div class="step-txt" id="mwSup2Info" style="text-align:center; margin-top:4px; font-size:12.5px;"></div>
          `;
          const svgHost = host.querySelector('#vis-mw-sup2');
          const slider = host.querySelector('#mwSup2Slider');
          const valLbl = host.querySelector('#mwSup2Val');
          const info = host.querySelector('#mwSup2Info');

          function update(v) {
            const x = v / 100;
            const y = x * x * x * x - 4 * x * x;
            const dy = 4 * x * x * x - 8 * x;
            const W = 340, H = 205, cx = 170, cy = 42, scx = 68, scy = 34;
            const sx = u => cx + u * scx;
            const sy = u => cy - u * scy;

            let curve = '';
            for (let t = -2.0; t <= 2.001; t += 0.05) {
              const fy = t * t * t * t - 4 * t * t;
              curve += (curve === '' ? 'M' : 'L') + `${sx(t).toFixed(1)},${sy(fy).toFixed(1)}`;
            }
            const areaPath = curve + ` L${sx(2).toFixed(1)},${sy(0).toFixed(1)} L${sx(-2).toFixed(1)},${sy(0).toFixed(1)} Z`;

            // Tangent segment
            const dxT = 0.45;
            const tx1 = x - dxT, ty1 = y - dy * dxT;
            const tx2 = x + dxT, ty2 = y + dy * dxT;

            svgHost.innerHTML = `
              <svg viewBox="0 0 ${W} ${H}" width="100%" height="195" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
                <path d="${areaPath}" fill="rgba(124,58,237,0.15)" stroke="none"/>
                <line x1="15" y1="${cy}" x2="${W-15}" y2="${cy}" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="${cx}" y1="10" x2="${cx}" y2="${H-8}" stroke="#94a3b8" stroke-width="1.3"/>
                <path d="${curve}" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
                <line x1="${sx(tx1).toFixed(1)}" y1="${sy(ty1).toFixed(1)}" x2="${sx(tx2).toFixed(1)}" y2="${sy(ty2).toFixed(1)}" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4,2"/>
                <circle cx="${sx(-Math.SQRT2).toFixed(1)}" cy="${sy(-4).toFixed(1)}" r="3.5" fill="#059669"/>
                <circle cx="${sx(Math.SQRT2).toFixed(1)}" cy="${sy(-4).toFixed(1)}" r="3.5" fill="#059669"/>
                <circle cx="${sx(0)}" cy="${sy(0)}" r="3.5" fill="#0284c7"/>
                <circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="4.8" fill="#e11d48"/>
                <text x="${sx(-2)-8}" y="${cy-6}" font-size="10" font-weight="700" fill="#475569">-2</text>
                <text x="${sx(2)+2}" y="${cy-6}" font-size="10" font-weight="700" fill="#475569">2</text>
                <text x="${sx(Math.SQRT2)-14}" y="${sy(-4)+15}" font-size="10" font-weight="700" fill="#059669">(√2, -4)</text>
              </svg>
            `;
            const isMin = Math.abs(Math.abs(x) - Math.SQRT2) < 0.03;
            const isMax = Math.abs(x) < 0.03;
            valLbl.textContent = `x = ${x.toFixed(2)}` + (isMin ? ' (極小)' : isMax ? ' (極大)' : '');
            info.innerHTML = `$f(x) = <b>${y.toFixed(2)}</b>$，切線斜率 $f'(x) = <b>${dy.toFixed(2)}</b>$（陰影總面積 $= \\frac{128}{15} \\approx 8.53$）` +
              (isMin ? '<br><span style="color:#059669; font-weight:800;">★ 駐點 $x = \\pm\\sqrt{2}$：水平切線，取得最小值 $-4$！</span>' :
               isMax ? '<br><span style="color:#0284c7; font-weight:800;">★ 駐點 $x = 0$：水平切線，取得局部極大值 $0$！</span>' : '');
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
          }
          slider.oninput = () => update(+slider.value);
          update(141);
        }
      },
      {
        "year": "Mock W",
        "paper": "附加卷",
        "qNum": "第3題",
        "topic": "解析幾何 · 拋物線焦點弦、切線交點與直徑圓",
        "score": "20分",
        "q": "直線 $y = 3$ 交拋物線 $x^2 = 12y$ 於 $A, B$。<br>(a) 求 $A, B$ 及弦長。(6分)<br>(b) 求兩點處切線的交點 $T$。(6分)<br>(c) 求以 $AB$ 為直徑的圓，並求它與拋物線的所有公共點。(8分)",
        "knowledge": {
          "formulas": [
            "x^2 = 4py \\text{ 在 } (x_0, y_0) \\text{ 處切線：} x x_0 = 2p(y + y_0)",
            "\\text{以 } (x_0, y_0) \\text{ 為圓心、半徑 } r \\text{ 的圓：} (x - x_0)^2 + (y - y_0)^2 = r^2"
          ],
          "points": [
            "<b>焦點弦幾何彩蛋</b>：對 $x^2 = 12y$，$p = 3$，焦點恰好是 $F(0, 3)$，準線為 $y = -3$！因此 $AB$ 正是「通徑（正焦弦）」，兩端切線必互相垂直且交於準線上的 $T(0, -3)$！",
            "<b>排除偽根</b>：聯立圓與拋物線得 $y = 3$ 或 $y = -9$，必須由 $x^2 = 12y \\ge 0$ 明確排除 $y = -9$！"
          ],
          "pitfall": "在 (c) 中解出 $y = -9$ 時，切勿忘記檢查 $x^2 = 12y \\ge 0$ 而誤以為還有交點！"
        },
        "solution": {
          "thinking": "(a) 代入 $y = 3$ 解出 $A, B$ 並算弦長；(b) 求導（或用切線公式）寫出兩切線方程並聯立求 $T$；(c) 寫出以 $AB$ 為直徑的圓方程，代入 $x^2 = 12y$ 求解並依 $y \\ge 0$ 篩選。",
          "steps": [
            "(a) 將 $y = 3$ 代入 $x^2 = 12y$，得 $x^2 = 36 \\implies x = \\pm 6$。",
            "故兩交點為 $A(6, 3)$、$B(-6, 3)$（順序可互換），弦長 $|AB| = 6 - (-6) = 12$。",
            "(b) 由 $y = \\frac{1}{12}x^2$ 求導得 $y' = \\frac{1}{6}x$（或直接用公式 $xx_0 = 6(y + y_0)$）。",
            "在 $A(6, 3)$ 處切線斜率為 $1$，切線方程為 $y - 3 = 1 \\cdot (x - 6) \\implies y = x - 3$。",
            "在 $B(-6, 3)$ 處切線斜率為 $-1$，切線方程為 $y - 3 = -1 \\cdot (x + 6) \\implies y = -x - 3$。",
            "聯立兩切線方程得 $x = 0, \\ y = -3$，故交點為 $T(0, -3)$。",
            "(c) 以 $AB$ 為直徑的圓，圓心為 $AB$ 中點 $(0, 3)$，半徑 $r = \\frac{12}{2} = 6$，方程為：",
            "$$x^2 + (y - 3)^2 = 36$$",
            "將拋物線方程 $x^2 = 12y$ 代入圓方程：$12y + (y - 3)^2 = 36 \\implies y^2 + 6y - 27 = 0$。",
            "因式分解得 $(y - 3)(y + 9) = 0$，解得 $y = 3$ 或 $y = -9$。",
            "因拋物線上所有點須滿足 $12y = x^2 \\ge 0$（即 $y \\ge 0$），故捨去 $y = -9$。",
            "當 $y = 3$ 時 $x = \\pm 6$，因此圓與拋物線的所有公共點只有原來的兩點 $A(6, 3)$ 與 $B(-6, 3)$。"
          ],
          "ans": "(a) $A(6, 3), B(-6, 3)$，弦長 $12$；(b) $T(0, -3)$；(c) 圓 $x^2 + (y - 3)^2 = 36$，公共點僅 $(6, 3)$ 與 $(-6, 3)$",
          "quickTip": "幾何直覺秒懂 (c)：以焦點弦為直徑的圓必與準線相切！此圓以 $F(0,3)$ 為圓心、半徑 $6$，最低點恰在 $T(0,-3)$，與拋物線僅交於 $A, B$ 兩點！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🔵 幾何全貌：拋物線 $x^2 = 12y$、正焦弦 $AB$、切線交點 $T$ 與直徑圓
            </div>
            <svg viewBox="0 0 340 220" width="100%" height="205" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="15" y1="138" x2="325" y2="138" stroke="#94a3b8" stroke-width="1.1"/>
              <line x1="170" y1="8" x2="170" y2="212" stroke="#94a3b8" stroke-width="1.1"/>
              <line x1="25" y1="180" x2="315" y2="180" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
              <text x="262" y="193" font-size="9.5" font-weight="700" fill="#64748b">準線 y = -3</text>
              <circle cx="170" cy="96" r="84" fill="rgba(124,58,237,0.09)" stroke="#7c3aed" stroke-width="2"/>
              <path d="M 58,22.8 Q 170,253.2 282,22.8" fill="none" stroke="#0284c7" stroke-width="2.3"/>
              <line x1="86" y1="96" x2="254" y2="96" stroke="#059669" stroke-width="2.2"/>
              <line x1="58" y1="68" x2="170" y2="180" stroke="#e11d48" stroke-width="1.7" stroke-dasharray="5,3"/>
              <line x1="282" y1="68" x2="170" y2="180" stroke="#e11d48" stroke-width="1.7" stroke-dasharray="5,3"/>
              <circle cx="254" cy="96" r="4.5" fill="#059669"/>
              <text x="260" y="94" font-size="10.5" font-weight="800" fill="#059669">A(6,3)</text>
              <circle cx="86" cy="96" r="4.5" fill="#059669"/>
              <text x="38" y="94" font-size="10.5" font-weight="800" fill="#059669">B(-6,3)</text>
              <circle cx="170" cy="96" r="3.5" fill="#7c3aed"/>
              <text x="176" y="91" font-size="10" font-weight="700" fill="#7c3aed">F(0,3)</text>
              <circle cx="170" cy="180" r="4.5" fill="#e11d48"/>
              <text x="178" y="176" font-size="10.5" font-weight="800" fill="#e11d48">T(0,-3)</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              兩切線於準線 $T(0,-3)$ 處垂直相交；以 $AB$ 為直徑的圓恰與準線相切於 $T$
            </div>
          `;
        }
      },
      {
        "year": "Mock W",
        "paper": "附加卷",
        "qNum": "第4題",
        "topic": "複數極式與三角方程 · 棣莫弗公式與三倍角",
        "score": "20分",
        "q": "設 $z = -1 + i\\sqrt{3}$。<br>(a) 求模及主輻角，並寫出極式。(6分)<br>(b) 求 $z^3$ 及 $\\dfrac{1}{z}$。(6分)<br>(c) 導出 $\\cos 3\\theta$ 公式，再解 $\\cos 3\\theta + \\cos\\theta = 0$，$0 \\le \\theta < 2\\pi$。(8分)",
        "knowledge": {
          "formulas": [
            "z = r(\\cos\\theta + i\\sin\\theta) \\implies z^n = r^n(\\cos n\\theta + i\\sin n\\theta)",
            "\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta",
            "\\frac{1}{z} = \\frac{\\overline{z}}{|z|^2}"
          ],
          "points": [
            "<b>象限定主輻角</b>：$z = -1 + i\\sqrt{3}$ 實部為負、虛部為正，位於第二象限，故主輻角為 $\\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$！",
            "<b>解三角方程防漏解</b>：$2\\cos\\theta(2\\cos^2\\theta - 1) = 0$ 拆出 $\\cos\\theta = 0$（2 解）與 $\\cos\\theta = \\pm\\frac{\\sqrt{2}}{2}$（4 解），在 $[0, 2\\pi)$ 內共 $6$ 個解！"
          ],
          "pitfall": "在 (a) 切勿將第二象限的主輻角誤寫為 $-\\frac{\\pi}{3}$；在 (c) 務必完整列出 $[0, 2\\pi)$ 內全部 $6$ 個解，別漏掉第三、四象限的角！"
        },
        "solution": {
          "thinking": "(a) 計算模長與第二象限輻角寫出極式；(b) 用棣莫弗公式算 $z^3$、用共軛分母實數化算 $1/z$；(c) 展開 $(\\cos\\theta + i\\sin\\theta)^3$ 取實部得三倍角公式，代入方程因式分解求解。",
          "steps": [
            "(a) 模長 $|z| = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = 2$。",
            "因 $z$ 位於第二象限，且 $\\cos\\theta = -\\frac{1}{2}$、$\\sin\\theta = \\frac{\\sqrt{3}}{2}$，故主輻角 $\\arg z = \\frac{2\\pi}{3}$。",
            "極式為：$z = 2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)$。",
            "(b) 由棣莫弗公式：$z^3 = 2^3\\left(\\cos\\left(3 \\cdot \\frac{2\\pi}{3}\\right) + i\\sin\\left(3 \\cdot \\frac{2\\pi}{3}\\right)\\right) = 8(\\cos 2\\pi + i\\sin 2\\pi) = 8$。",
            "倒數為：$\\frac{1}{z} = \\frac{1}{-1 + i\\sqrt{3}} = \\frac{-1 - i\\sqrt{3}}{(-1)^2 + (\\sqrt{3})^2} = \\frac{-1 - i\\sqrt{3}}{4} = -\\frac{1}{4} - \\frac{\\sqrt{3}}{4}i$。",
            "(c) 由棣莫弗公式，$\\cos 3\\theta + i\\sin 3\\theta = (\\cos\\theta + i\\sin\\theta)^3 = \\cos^3\\theta + 3i\\cos^2\\theta\\sin\\theta - 3\\cos\\theta\\sin^2\\theta - i\\sin^3\\theta$。",
            "取實部並代入 $\\sin^2\\theta = 1 - \\cos^2\\theta$：$$\\cos 3\\theta = \\cos^3\\theta - 3\\cos\\theta(1 - \\cos^2\\theta) = 4\\cos^3\\theta - 3\\cos\\theta$$",
            "代入方程 $\\cos 3\\theta + \\cos\\theta = 0$，得 $4\\cos^3\\theta - 2\\cos\\theta = 0 \\implies 2\\cos\\theta(2\\cos^2\\theta - 1) = 0$。",
            "① $\\cos\\theta = 0 \\implies \\theta = \\frac{\\pi}{2}, \\ \\frac{3\\pi}{2}$；",
            "② $\\cos^2\\theta = \\frac{1}{2} \\implies \\cos\\theta = \\pm\\frac{\\sqrt{2}}{2} \\implies \\theta = \\frac{\\pi}{4}, \\ \\frac{3\\pi}{4}, \\ \\frac{5\\pi}{4}, \\ \\frac{7\\pi}{4}$。",
            "綜上，在 $0 \\le \\theta < 2\\pi$ 內共有 $6$ 解：$\\theta \\in \\left\\{\\frac{\\pi}{4}, \\frac{\\pi}{2}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{3\\pi}{2}, \\frac{7\\pi}{4}\\right\\}$。"
          ],
          "ans": "(a) $|z|=2$，$\\arg z = \\frac{2\\pi}{3}$，$2\\left(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}\\right)$；(b) $z^3=8$，$\\frac{1}{z} = \\frac{-1-i\\sqrt{3}}{4}$；(c) $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$，6 解為 $\\frac{\\pi}{4}, \\frac{\\pi}{2}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{3\\pi}{2}, \\frac{7\\pi}{4}$",
          "quickTip": "用和差化積秒驗 (c)：$\\cos 3\\theta + \\cos\\theta = 2\\cos 2\\theta\\cos\\theta = 0$，立刻看出 $\\cos 2\\theta = 0$（四個 45° 奇數倍角）與 $\\cos\\theta = 0$（兩個 90° 奇數倍角）！"
        },
        "visual": function(host) {
          host.innerHTML = `
            <div style="font-size:13px; font-weight:800; color:var(--ct); margin-bottom:4px;">
              🟣 複平面與單位圓：$z = -1 + i\\sqrt{3}$、$\\frac{1}{z}$ 與方程的 6 個解
            </div>
            <svg viewBox="0 0 340 212" width="100%" height="198" style="background:#f8fafc; border-radius:10px; border:1px solid #e2e8f0;">
              <line x1="40" y1="106" x2="300" y2="106" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="170" y1="10" x2="170" y2="202" stroke="#94a3b8" stroke-width="1.2"/>
              <circle cx="170" cy="106" r="44" fill="none" stroke="#0284c7" stroke-width="1.8"/>
              <circle cx="170" cy="106" r="88" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>
              <line x1="170" y1="106" x2="126" y2="29.8" stroke="#7c3aed" stroke-width="2.2"/>
              <circle cx="126" cy="29.8" r="5" fill="#7c3aed"/>
              <text x="64" y="28" font-size="10.5" font-weight="800" fill="#7c3aed">z (-1+i√3)</text>
              <line x1="170" y1="106" x2="159" y2="125.1" stroke="#e11d48" stroke-width="2"/>
              <circle cx="159" cy="125.1" r="4" fill="#e11d48"/>
              <text x="128" y="138" font-size="10" font-weight="800" fill="#e11d48">1/z</text>
              <circle cx="201.1" cy="74.9" r="4" fill="#059669"/>
              <circle cx="170" cy="62" r="4" fill="#059669"/>
              <circle cx="138.9" cy="74.9" r="4" fill="#059669"/>
              <circle cx="138.9" cy="137.1" r="4" fill="#059669"/>
              <circle cx="170" cy="150" r="4" fill="#059669"/>
              <circle cx="201.1" cy="137.1" r="4" fill="#059669"/>
              <text x="207" y="74" font-size="9.5" font-weight="700" fill="#059669">π/4</text>
              <text x="175" y="58" font-size="9.5" font-weight="700" fill="#059669">π/2</text>
              <text x="207" y="144" font-size="9.5" font-weight="700" fill="#059669">7π/4</text>
              <text x="175" y="162" font-size="9.5" font-weight="700" fill="#059669">3π/2</text>
            </svg>
            <div class="step-txt" style="text-align:center; margin-top:4px; font-size:12.5px;">
              紫點為 $z$（$|z|=2, \\arg=\\frac{2\\pi}{3}$）；內圓 6 個綠點即 (c) 全部 6 個解
            </div>
          `;
        }
      },
      {
        "year": "Mock W",
        "paper": "附加卷",
        "qNum": "第5題",
        "topic": "線性代數 · 奇異線性方程組、相容條件與非負解",
        "score": "20分",
        "q": "方程組為 $$\\begin{cases} x + y + z = 1 \\\\ x + 2y + 3z = p \\\\ 2x + 3y + 4z = q \\end{cases}$$ $p, q$ 為實數。<br>(a) 求係數行列式，並指出有幾個獨立方程。(6分)<br>(b) 求有解條件及有解時的全部解。(8分)<br>(c) 當 $p = 2$、$q = 3$ 時，求所有分量非負的解。(6分)",
        "knowledge": {
          "formulas": [
            "D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 2 & 3 & 4 \\end{vmatrix} = 0",
            "\\text{增廣矩陣消元：} R_3 \\leftarrow R_3 - (R_1 + R_2) \\implies 0 = q - (1 + p)"
          ],
          "points": [
            "<b>行線性相關一眼定零</b>：第 3 行恰好等於第 1 行加第 2 行（$(1,1,1) + (1,2,3) = (2,3,4)$），故係數行列式必為 $0$，且右側也必須滿足 $q = 1 + p$ 方程組才有解！",
            "<b>參數解與不等式聯立</b>：有 $3$ 個未知數、$2$ 個獨立方程，故有 $1$ 個自由參數 $t$；將 $x, y, z \\ge 0$ 全部轉化為關於 $t$ 的不等式即可求得非負解集！"
          ],
          "pitfall": "在 (b) 中別忘了寫明自由參數「$t \\in \\mathbb{R}$」以及「有無限多解」；在 (c) 中必須同時給出參數式 $(t, 1 - 2t, t)$ 與參數範圍 $0 \\le t \\le \\frac{1}{2}$！"
        },
        "solution": {
          "thinking": "(a) 觀察第三行等於前兩行之和得出行列式為 $0$，檢查前兩行不共線得獨立方程個數為 $2$；(b) 消元得相容條件 $q = 1 + p$ 並令 $z = t$ 寫出參數通解；(c) 代入 $p=2, q=3$ 解非負不等式組。",
          "steps": [
            "(a) 觀察係數矩陣：第 3 行的係數 $(2, 3, 4)$ 恰好等於第 1 行 $(1, 1, 1)$ 與第 2 行 $(1, 2, 3)$ 之和，即 $R_3 = R_1 + R_2$。",
            "因此係數行列式：$$D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 2 & 3 & 4 \\end{vmatrix} = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 0 & 0 & 0 \\end{vmatrix} = 0$$",
            "又前兩行向量 $(1, 1, 1)$ 與 $(1, 2, 3)$ 不成比例（線性獨立，其前二階子式 $\\begin{vmatrix} 1 & 1 \\\\ 1 & 2 \\end{vmatrix} = 1 \\ne 0$），故原方程組有 $2$ 個獨立方程。",
            "(b) 將第 1 式與第 2 式相加得 $2x + 3y + 4z = 1 + p$。與第 3 式比較，可知方程組有解的充要條件為 $q = 1 + p$（若 $q \\ne 1 + p$ 則無解）。",
            "當 $q = 1 + p$ 時，第 3 式為冗餘方程。設自由參數 $z = t \\ (t \\in \\mathbb{R})$：",
            "由第 2 式減第 1 式得 $y + 2z = p - 1 \\implies y = p - 1 - 2t$。",
            "代回第 1 式得 $x = 1 - y - z = 1 - (p - 1 - 2t) - t = 2 - p + t$。",
            "故有解時的全部解為 $(x, y, z) = (2 - p + t,\\ p - 1 - 2t,\\ t)$（$t \\in \\mathbb{R}$，共有無限多解）。",
            "(c) 當 $p = 2, \\ q = 3$ 時，驗證 $1 + p = 3 = q$，滿足有解條件。",
            "代入通解得 $(x, y, z) = (t,\\ 1 - 2t,\\ t)$。",
            "要求所有分量非負，即 $t \\ge 0$ 且 $1 - 2t \\ge 0$，解得 $0 \\le t \\le \\frac{1}{2}$。",
            "因此所有分量非負的解為 $(x, y, z) = (t,\\ 1 - 2t,\\ t)$，其中 $0 \\le t \\le \\frac{1}{2}$。"
          ],
          "ans": "(a) $D = 0$，$2$ 個獨立方程；(b) 有解條件 $q = 1 + p$，全部解 $(2 - p + t,\\ p - 1 - 2t,\\ t)$（$t \\in \\mathbb{R}$）；(c) $(t,\\ 1 - 2t,\\ t)$，$0 \\le t \\le \\frac{1}{2}$",
          "quickTip": "幾何圖像幫助檢查 (c)：解集是連接 $(0, 1, 0)$（$t=0$）與 $\\left(\\frac{1}{2}, 0, \\frac{1}{2}\\right)$（$t=\\frac{1}{2}$）的線段，兩端點代入原方程皆完美成立！"
        }
      }
    ]
  });
})();
