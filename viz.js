// Step-by-step visual explainer: 3D data stage + pseudocode + live variables + animated flowchart.
(function () {
  const clone = o => JSON.parse(JSON.stringify(o));
  class G {
    constructor() { this.F = []; this.rows = []; this.vars = {}; this.out = ''; }
    row(r) { r.cls = r.cls || {}; r.ptr = r.ptr || {}; this.rows.push(r); return r; }
    snap(line, node, note, extra = {}) { this.F.push({ line, node, note, rows: clone(this.rows), vars: { ...this.vars }, out: this.out, ...extra }); }
  }
  const arr = (label, vals, o = {}) => ({ type: 'cells', label, vals: [...vals], idx: o.idx !== false, chars: !!o.chars });
  const grid = (label, vals) => ({ type: 'grid', label, vals: vals.map(r => [...r]) });
  const showCh = c => c === '\0' ? '\\0' : c === ' ' ? '␣' : c;

  // Flowchart node helpers: [id, type, label, {yes, no, next}]
  const D = {};

  // ---------------- q01: running sum ----------------
  D.q01 = {
    pseudo: ['read n', 'sum = 0', 'for i = 0 to n-1', '    read a[i]', '    sum = sum + a[i]', 'avg = sum / n   (float!)', 'print Total, Average'],
    flow: [['s', 'start', 'Start'], ['rn', 'io', 'Read n'], ['z', 'proc', 'sum = 0, i = 0'], ['c', 'dec', 'i < n ?', { no: 'av' }], ['ad', 'proc', 'sum += a[i]'], ['in', 'proc', 'i++', { next: 'c' }], ['av', 'proc', 'avg = sum / n'], ['pr', 'io', 'Print'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [120, 80, 50, 30], a = g.row(arr('a[ ]', v));
      g.vars = { n: 4 }; g.snap(0, 'rn', 'Read n = 4: there are 4 bills.');
      g.vars.sum = 0; g.vars.i = 0; g.snap(1, 'z', 'Start the running total at 0. Think of an empty cash box.');
      for (let i = 0; i < 4; i++) {
        g.vars.i = i; a.cls = {}; for (let k = 0; k < i; k++) a.cls[k] = 'done'; a.cls[i] = 'cur'; a.ptr = { i };
        g.snap(2, 'c', `Is i (${i}) < n (4)? Yes, so go inside the loop.`);
        g.vars.sum += v[i]; g.snap(4, 'ad', `Add a[${i}] = ${v[i]} to sum. sum is now ${g.vars.sum}.`);
        a.cls[i] = 'done'; g.snap(2, 'in', 'i++ moves to the next bill.');
      }
      g.vars.i = 4; a.ptr = {}; g.snap(2, 'c', 'Is i (4) < n (4)? No, the loop ends.');
      g.vars.avg = '70.00'; g.snap(5, 'av', 'avg = 280 / 4 = 70.00. Use (float) or (double), otherwise 281/4 would give 70 instead of 70.25.');
      g.out = 'Total: 280\nAverage: 70.00'; g.snap(6, 'pr', 'Print in the exact output format.');
      g.snap(6, 'e', 'Done! The same skeleton gives: sum of evens, sum of even indexes, average marks.');
      return g.F;
    }
  };

  // ---------------- q02: track best ----------------
  D.q02 = {
    pseudo: ['max = a[0], min = a[0]', 'for i = 1 to n-1', '    if a[i] > max: max = a[i]', '    if a[i] < min: min = a[i]', 'print max, min'],
    flow: [['s', 'start', 'Start'], ['in', 'proc', 'max = min = a[0]'], ['c', 'dec', 'i < n ?', { no: 'p' }], ['g', 'dec', 'a[i] > max ?', { no: 'l' }], ['um', 'proc', 'max = a[i]'], ['l', 'dec', 'a[i] < min ?', { no: 'nx' }], ['un', 'proc', 'min = a[i]'], ['nx', 'proc', 'i++', { next: 'c' }], ['p', 'io', 'Print'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [45, 78, 12, 90, 33], a = g.row(arr('marks[ ]', v));
      let mx = 0, mn = 0; const paint = (i) => { a.cls = {}; a.cls[mx] = 'best'; a.cls[mn] = mn === mx ? 'best' : 'low'; if (i !== undefined && i !== mx && i !== mn) a.cls[i] = 'cur'; };
      g.vars = { max: 45, min: 45 }; paint(); g.snap(0, 'in', 'Start with the FIRST element as both max and min (not 0: marks could be negative).');
      for (let i = 1; i < 5; i++) {
        a.ptr = { i }; g.vars.i = i; paint(i); g.snap(1, 'c', `Look at a[${i}] = ${v[i]}.`);
        if (v[i] > v[mx]) { g.snap(2, 'g', `${v[i]} > max (${v[mx]})? Yes!`); mx = i; g.vars.max = v[i]; paint(); g.snap(2, 'um', `New max = ${v[i]} (gold).`); }
        else g.snap(2, 'g', `${v[i]} > max (${v[mx]})? No.`);
        if (v[i] < v[mn]) { g.snap(3, 'l', `${v[i]} < min (${v[mn]})? Yes!`); mn = i; g.vars.min = v[i]; paint(); g.snap(3, 'un', `New min = ${v[i]} (blue).`); }
        else g.snap(3, 'l', `${v[i]} < min (${v[mn]})? No.`);
        g.snap(1, 'nx', 'i++');
      }
      a.ptr = {}; paint(); g.out = 'Highest: 90\nLowest: 12'; g.snap(4, 'p', 'Loop over. Print both.');
      g.snap(4, 'e', 'Same pattern: position of max, largest even number, topper in a structure array.');
      return g.F;
    }
  };

  // ---------------- q03: linear search ----------------
  D.q03 = {
    pseudo: ['for i = 0 to n-1', '    if a[i] == key:', '        return i + 1', 'return -1   (after the loop)'],
    flow: [['s', 'start', 'Start'], ['c', 'dec', 'i < n ?', { no: 'nf' }], ['eq', 'dec', 'a[i] == key ?', { no: 'nx' }], ['f', 'io', 'return i+1', { next: 'e' }], ['nx', 'proc', 'i++', { next: 'c' }], ['nf', 'io', 'return -1'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [11, 22, 33, 22, 55], a = g.row(arr('a[ ]', v));
      g.vars = { key: 22 }; g.snap(0, 's', 'We are looking for key = 22.');
      for (let i = 0; i < 2; i++) {
        a.cls = {}; for (let k = 0; k < i; k++) a.cls[k] = 'skip'; a.cls[i] = 'cur'; a.ptr = { i }; g.vars.i = i;
        g.snap(0, 'c', `i = ${i}: still inside the array.`);
        if (v[i] === 22) { a.cls[i] = 'hit'; g.snap(1, 'eq', `a[${i}] = ${v[i]} equals the key!`); g.vars.return = i + 1; g.out = 'Found at position 2'; g.snap(2, 'f', 'Return immediately: position = index + 1 = 2. The second 22 is never checked.'); }
        else { g.snap(1, 'eq', `a[${i}] = ${v[i]} is not 22.`); g.snap(0, 'nx', 'i++'); }
      }
      g.snap(3, 'e', 'If the loop had finished without a match, we would return -1 AFTER the loop (not inside an else!).');
      return g.F;
    }
  };

  // ---------------- q04: second max ----------------
  D.q04 = {
    pseudo: ['max = largest value (pass 1)', 'found = 0', 'for each x in a  (pass 2)', '    if x != max and (not found or x > second):', '        second = x, found = 1', 'return found ? second : 0'],
    flow: [['s', 'start', 'Start'], ['p1', 'proc', 'Pass 1: find max'], ['c', 'dec', 'more elements ?', { no: 'r' }], ['t', 'dec', 'x != max and x > second ?', { no: 'c' }], ['u', 'proc', 'second = x', { next: 'c' }], ['r', 'io', 'found ? second : 0'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [40, -20, 50, 40, 10], a = g.row(arr('a[ ]', v));
      for (let i = 0; i < 5; i++) { a.cls = { [i]: 'cur' }; a.ptr = { i }; g.vars = { max: Math.max(...v.slice(0, i + 1)) }; g.snap(0, 'p1', `Pass 1: max so far = ${g.vars.max}.`); }
      a.cls = { 2: 'best' }; a.ptr = {}; g.vars = { max: 50, found: 0, second: '-' }; g.snap(1, 'p1', 'Max is 50 (gold). Now pass 2 looks for the biggest value that is NOT 50.');
      let s = null;
      for (let i = 0; i < 5; i++) {
        a.ptr = { i }; const base = { 2: 'best' }; if (s !== null) base[v.indexOf(s)] = 'low'; a.cls = { ...base }; if (i !== 2) a.cls[i] = a.cls[i] || 'cur';
        if (v[i] === 50) { a.cls[i] = 'best'; g.snap(3, 't', `${v[i]} is the max itself, skip it.`); continue; }
        if (s === null || v[i] > s) { g.snap(3, 't', `${v[i]} != 50 and ${s === null ? 'nothing found yet' : v[i] + ' > ' + s}.`); s = v[i]; g.vars.second = s; g.vars.found = 1; a.cls = { 2: 'best', [i]: 'low' }; g.snap(4, 'u', `second = ${s} (blue).`); }
        else g.snap(3, 't', `${v[i]} is not bigger than second (${s}), ignore.`);
      }
      a.ptr = {}; g.out = '40'; g.snap(5, 'r', 'Answer: 40. The duplicate 40 did not matter.');
      g.snap(5, 'e', 'Edge case: if every value equals max, found stays 0, so return 0.');
      return g.F;
    }
  };

  // ---------------- q05: reverse ----------------
  D.q05 = {
    pseudo: ['for i = 0 to n/2 - 1', '    j = n - 1 - i', '    swap a[i] and a[j]'],
    flow: [['s', 'start', 'Start'], ['c', 'dec', 'i < n/2 ?', { no: 'e' }], ['j', 'proc', 'j = n-1-i'], ['sw', 'proc', 'swap a[i], a[j]'], ['nx', 'proc', 'i++', { next: 'c' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [1, 2, 3, 4, 5], a = g.row(arr('a[ ]', v)); const n = 5;
      g.vars = { n, 'n/2': 2 }; g.snap(0, 's', 'Two pointers start at both ends and walk towards the middle.');
      for (let i = 0; i < 2; i++) {
        const j = n - 1 - i; g.vars.i = i; g.vars.j = j; a.ptr = { i, j }; a.cls = {}; for (let k = 0; k < i; k++) { a.cls[k] = 'done'; a.cls[n - 1 - k] = 'done'; } a.cls[i] = 'cur'; a.cls[j] = 'cur';
        g.snap(1, 'j', `i = ${i}, j = ${j}.`);
        const t = a.vals[i]; a.vals[i] = a.vals[j]; a.vals[j] = t; g.vars.temp = t; g.snap(2, 'sw', `temp = a[i]; a[i] = a[j]; a[j] = temp. Swapped ${t} and ${a.vals[i]}.`, { swap: [0, i, j] });
        a.cls[i] = 'done'; a.cls[j] = 'done'; g.snap(0, 'nx', 'i++');
      }
      a.cls = { 0: 'done', 1: 'done', 2: 'best', 3: 'done', 4: 'done' }; a.ptr = { i: 2 }; g.vars.i = 2; g.snap(0, 'c', 'i = 2 is not < 2. Stop! The middle element stays.');
      a.ptr = {}; g.out = '5 4 3 2 1'; g.snap(0, 'e', 'If you looped till n, every pair would be swapped twice and you get the original array back.');
      return g.F;
    }
  };

  // ---------------- q06: frequency ----------------
  D.q06 = {
    pseudo: ['for i = 0 to n-1', '    if visited[i]: skip', '    count = 0', '    for j = i to n-1', '        if a[j] == a[i]: count++, visited[j] = 1', '    print a[i]-count'],
    flow: [['s', 'start', 'Start'], ['c', 'dec', 'i < n ?', { no: 'e' }], ['v', 'dec', 'visited[i] ?', { yes: 'nx', no: 'z' }], ['z', 'proc', 'count = 0'], ['in', 'proc', 'inner j loop: count copies'], ['p', 'io', 'print a[i]-count'], ['nx', 'proc', 'i++', { next: 'c' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [1, 3, 3, 8, 1, 8, 6], n = 7, a = g.row(arr('a[ ]', v)), vis = g.row(arr('visited[ ]', Array(n).fill(0)));
      g.snap(0, 's', 'visited[] remembers which elements were already counted.');
      const out = [];
      for (let i = 0; i < n; i++) {
        a.ptr = { i }; a.cls = { [i]: 'cur' }; g.vars = { i };
        if (vis.vals[i]) { a.cls[i] = 'skip'; g.snap(1, 'v', `a[${i}] = ${v[i]} was already counted. Skip.`); continue; }
        g.vars.count = 0; g.snap(2, 'z', `New value ${v[i]}: count its copies.`);
        for (let j = i; j < n; j++) {
          if (v[j] === v[i]) { g.vars.count++; vis.vals[j] = 1; vis.cls[j] = 'done'; a.cls[j] = 'hit'; a.ptr = { i, j }; g.vars.j = j; g.snap(4, 'in', `a[${j}] = ${v[j]} matches. count = ${g.vars.count}, mark visited.`); }
        }
        delete g.vars.j; out.push(v[i] + '-' + g.vars.count); g.out = out.join(' '); a.ptr = { i }; g.snap(5, 'p', `Print ${v[i]}-${g.vars.count}.`);
      }
      a.cls = {}; a.ptr = {}; g.snap(5, 'e', 'Order of first appearance is kept automatically. Same trick: count duplicates (count > 1), unique elements (count == 1).');
      return g.F;
    }
  };

  // ---------------- q07: rotate ----------------
  D.q07 = {
    pseudo: ['k = k % n', 'repeat k times:', '    temp = a[0]', '    for i = 0 to n-2: a[i] = a[i+1]', '    a[n-1] = temp'],
    flow: [['s', 'start', 'Start'], ['m', 'proc', 'k = k % n'], ['c', 'dec', 'k > 0 ?', { no: 'e' }], ['t', 'proc', 'temp = a[0]'], ['sh', 'proc', 'shift all left by 1'], ['l', 'proc', 'a[n-1] = temp; k--', { next: 'c' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), v = [1, 2, 3, 4, 5], n = 5, a = g.row(arr('a[ ]', v)), tb = g.row({ type: 'cells', label: 'temp', vals: [' '], idx: false });
      g.vars = { n, k: 7 }; g.snap(0, 's', 'Rotate left by k = 7.');
      g.vars.k = 2; g.snap(0, 'm', '7 % 5 = 2. Rotating 5 times gives the same array, so only 2 rotations are needed.');
      for (let r = 0; r < 2; r++) {
        g.vars.round = r + 1; a.cls = { 0: 'cur' }; a.ptr = {}; g.snap(1, 'c', `Rotation ${r + 1}.`);
        tb.vals[0] = a.vals[0]; tb.cls = { 0: 'best' }; g.vars.temp = a.vals[0]; g.snap(2, 't', `Save the first element (${a.vals[0]}) in temp, or it gets overwritten.`);
        for (let i = 0; i < n - 1; i++) { a.vals[i] = a.vals[i + 1]; a.cls = { [i]: 'hit', [i + 1]: 'cur' }; a.ptr = { i }; g.vars.i = i; g.snap(3, 'sh', `a[${i}] = a[${i + 1}] = ${a.vals[i]}`); }
        a.vals[n - 1] = tb.vals[0]; a.cls = { [n - 1]: 'best' }; a.ptr = {}; delete g.vars.i; g.vars.k--; g.snap(4, 'l', `Put temp (${tb.vals[0]}) at the end.`);
      }
      a.cls = {}; g.out = '3 4 5 1 2'; g.snap(4, 'e', 'Insert and delete at a position use the same shifting loop (right shift to make space, left shift to close a gap).');
      return g.F;
    }
  };

  // ---------------- q08: add matrices ----------------
  D.q08 = {
    pseudo: ['for i = 0 to r-1', '    for j = 0 to c-1', '        C[i][j] = A[i][j] + B[i][j]', '    print newline after each row'],
    flow: [['s', 'start', 'Start'], ['ci', 'dec', 'i < r ?', { no: 'e' }], ['cj', 'dec', 'j < c ?', { no: 'nl' }], ['ad', 'proc', 'C[i][j] = A + B'], ['nj', 'proc', 'j++', { next: 'cj' }], ['nl', 'io', 'newline, i++', { next: 'ci' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), A = [[1, 2, 3], [4, 5, 6]], B = [[10, 20, 30], [40, 50, 60]];
      const ga = g.row(grid('A', A)), gb = g.row(grid('B', B)), gc = g.row(grid('C = A + B', [['', '', ''], ['', '', '']]));
      g.snap(0, 's', 'Outer loop = rows, inner loop = columns. Every matrix question uses this skeleton.');
      const lines = [];
      for (let i = 0; i < 2; i++) {
        g.vars = { i }; g.snap(0, 'ci', `Row i = ${i}.`); let line = [];
        for (let j = 0; j < 3; j++) {
          g.vars.j = j; const key = i + ',' + j; ga.cls = { [key]: 'cur' }; gb.cls = { [key]: 'cur' };
          gc.vals[i][j] = A[i][j] + B[i][j]; gc.cls[key] = 'hit'; line.push(gc.vals[i][j]);
          g.snap(2, 'ad', `C[${i}][${j}] = ${A[i][j]} + ${B[i][j]} = ${gc.vals[i][j]}`);
          gc.cls[key] = 'done';
        }
        lines.push(line.join(' ')); g.out = lines.join('\n'); g.snap(3, 'nl', 'Row finished: print newline.');
      }
      ga.cls = {}; gb.cls = {}; g.snap(3, 'e', 'Change one line for: subtraction, max of matrix, row sum, column sum.');
      return g.F;
    }
  };

  // ---------------- q09: transpose ----------------
  D.q09 = {
    pseudo: ['for j = 0 to c-1        (columns outside!)', '    for i = 0 to r-1', '        print a[i][j]', '    newline'],
    flow: [['s', 'start', 'Start'], ['cj', 'dec', 'j < c ?', { no: 'e' }], ['ci', 'dec', 'i < r ?', { no: 'nl' }], ['p', 'io', 'print a[i][j]'], ['ni', 'proc', 'i++', { next: 'ci' }], ['nl', 'io', 'newline, j++', { next: 'cj' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), A = [[1, 2, 3], [4, 5, 6]];
      const ga = g.row(grid('A (2 x 3)', A)), gt = g.row(grid('Transpose (3 x 2)', [['', ''], ['', ''], ['', '']]));
      g.snap(0, 's', 'The trick: loop over columns first, and print a[i][j] going DOWN each column.');
      const lines = [];
      for (let j = 0; j < 3; j++) {
        g.vars = { j }; const line = [];
        for (let i = 0; i < 2; i++) {
          g.vars.i = i; ga.cls = { [i + ',' + j]: 'cur' }; gt.vals[j][i] = A[i][j]; gt.cls[j + ',' + i] = 'hit'; line.push(A[i][j]);
          g.snap(2, 'p', `Print a[${i}][${j}] = ${A[i][j]}. It lands at row ${j}, column ${i} of the answer.`); gt.cls[j + ',' + i] = 'done';
        }
        lines.push(line.join(' ')); g.out = lines.join('\n'); g.snap(3, 'nl', `Column ${j} of A became row ${j} of the answer.`);
      }
      ga.cls = {}; g.snap(3, 'e', 'Column sum uses the same "column outside" loop order.');
      return g.F;
    }
  };

  // ---------------- q10: diagonals ----------------
  D.q10 = {
    pseudo: ['main = 0, minor = 0', 'for i = 0 to n-1', '    main  += a[i][i]', '    minor += a[i][n-1-i]', 'print main, minor'],
    flow: [['s', 'start', 'Start'], ['z', 'proc', 'main = minor = 0'], ['c', 'dec', 'i < n ?', { no: 'p' }], ['m', 'proc', 'main += a[i][i]'], ['k', 'proc', 'minor += a[i][n-1-i]'], ['nx', 'proc', 'i++', { next: 'c' }], ['p', 'io', 'Print'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], ga = g.row(grid('a (3 x 3)', A)); const n = 3;
      g.vars = { main: 0, minor: 0 }; g.snap(0, 'z', 'One loop is enough: row i gives us one cell of each diagonal.');
      for (let i = 0; i < n; i++) {
        g.vars.i = i; g.snap(1, 'c', `i = ${i}`);
        ga.cls[i + ',' + i] = 'best'; g.vars.main += A[i][i]; g.snap(2, 'm', `Main diagonal: a[${i}][${i}] = ${A[i][i]}. main = ${g.vars.main}`);
        const c = n - 1 - i; ga.cls[i + ',' + c] = c === i ? 'hit' : 'low'; g.vars.minor += A[i][c]; g.snap(3, 'k', `Minor diagonal: a[${i}][${n}-1-${i}] = a[${i}][${c}] = ${A[i][c]}. minor = ${g.vars.minor}`);
      }
      g.out = 'Main: 15\nMinor: 15'; g.snap(4, 'p', 'Gold = main, blue = minor, the centre belongs to both.');
      g.snap(4, 'e', 'Related: identity matrix (a[i][i]==1, others 0), upper triangle (j > i).');
      return g.F;
    }
  };

  // ---------------- q11: multiply ----------------
  D.q11 = {
    pseudo: ['if c1 != r2: print Not possible', 'for i = 0 to r1-1', '    for j = 0 to c2-1', '        sum = 0', '        for k = 0 to c1-1: sum += A[i][k] * B[k][j]', '        C[i][j] = sum'],
    flow: [['s', 'start', 'Start'], ['chk', 'dec', 'c1 == r2 ?', { no: 'np' }], ['ij', 'dec', 'next cell (i, j) ?', { no: 'e' }], ['z', 'proc', 'sum = 0'], ['k', 'proc', 'k loop: sum += A[i][k]*B[k][j]'], ['st', 'proc', 'C[i][j] = sum', { next: 'ij' }], ['np', 'io', 'Not possible'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]];
      const ga = g.row(grid('A', A)), gb = g.row(grid('B', B)), gc = g.row(grid('C = A x B', [['', ''], ['', '']]));
      g.vars = { c1: 2, r2: 2 }; g.snap(0, 'chk', 'Columns of A (2) must equal rows of B (2). OK!');
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        g.vars = { i, j, sum: 0 }; ga.cls = { [i + ',0']: 'cmp', [i + ',1']: 'cmp' }; gb.cls = { ['0,' + j]: 'cmp', ['1,' + j]: 'cmp' };
        g.snap(3, 'z', `Cell C[${i}][${j}]: row ${i} of A meets column ${j} of B. sum = 0 (reset for EVERY cell).`);
        for (let k = 0; k < 2; k++) {
          ga.cls[i + ',' + k] = 'cur'; gb.cls[k + ',' + j] = 'cur'; g.vars.k = k; g.vars.sum += A[i][k] * B[k][j];
          g.snap(4, 'k', `k = ${k}: ${A[i][k]} x ${B[k][j]} = ${A[i][k] * B[k][j]}. sum = ${g.vars.sum}`);
          ga.cls[i + ',' + k] = 'cmp'; gb.cls[k + ',' + j] = 'cmp';
        }
        gc.vals[i][j] = g.vars.sum; gc.cls = { ...gc.cls, [i + ',' + j]: 'hit' }; g.snap(5, 'st', `C[${i}][${j}] = ${g.vars.sum}`); gc.cls[i + ',' + j] = 'done';
      }
      ga.cls = {}; gb.cls = {}; g.out = '19 22\n43 50'; g.snap(5, 'e', 'Three loops: i (row), j (column), k (walk along). That is the whole idea.');
      return g.F;
    }
  };

  // ---------------- q12: reverse string ----------------
  D.q12 = {
    pseudo: ['n = 0', "while s[n] != '\\0': n++", 'for i = 0 to n/2 - 1', '    swap s[i] and s[n-1-i]'],
    flow: [['s', 'start', 'Start'], ['z', 'proc', 'n = 0'], ['w', 'dec', "s[n] != '\\0' ?", { no: 'c' }], ['inc', 'proc', 'n++', { next: 'w' }], ['c', 'dec', 'i < n/2 ?', { no: 'e' }], ['sw', 'proc', 'swap s[i], s[n-1-i]; i++', { next: 'c' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), s = g.row(arr('s[ ]', ['h', 'e', 'l', 'l', 'o', '\0'], { chars: true }));
      g.vars = { n: 0 }; g.snap(0, 'z', "A string is a char array ending with '\\0' (the invisible stopper).");
      for (let n = 0; n <= 5; n++) {
        s.cls = {}; for (let k = 0; k < n; k++) s.cls[k] = 'done'; s.cls[n] = n === 5 ? 'bad' : 'cur'; s.ptr = { n }; g.vars.n = n;
        if (n < 5) g.snap(1, 'w', `s[${n}] = '${s.vals[n]}', not '\\0', so n++.`); else g.snap(1, 'w', "s[5] is '\\0': stop. Length n = 5.");
      }
      for (let i = 0; i < 2; i++) {
        const j = 4 - i; s.cls = { [i]: 'cur', [j]: 'cur' }; s.ptr = { i, j }; g.vars.i = i;
        const t = s.vals[i]; s.vals[i] = s.vals[j]; s.vals[j] = t; g.snap(3, 'sw', `Swap s[${i}] and s[${j}].`, { swap: [0, i, j] });
      }
      s.cls = {}; s.ptr = {}; g.out = 'olleh'; g.snap(2, 'e', "'\\0' never moves: it must stay at the end. Own strlen, copy and palindrome all walk till '\\0'.");
      return g.F;
    }
  };

  // ---------------- q13: palindrome ----------------
  D.q13 = {
    pseudo: ['n = strlen(s)', 'for i = 0 to n/2 - 1', '    if s[i] != s[n-1-i]: return 0', 'return 1'],
    flow: [['s', 'start', 'Start'], ['c', 'dec', 'i < n/2 ?', { no: 'y' }], ['m', 'dec', 's[i] == s[n-1-i] ?', { no: 'no' }], ['nx', 'proc', 'i++', { next: 'c' }], ['y', 'io', 'return 1 (YES)', { next: 'e' }], ['no', 'io', 'return 0 (NO)'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), s = g.row(arr('s = "madam"', ['m', 'a', 'd', 'a', 'm'], { chars: true }));
      g.vars = { n: 5 }; g.snap(0, 's', 'Compare from both ends, moving inwards.');
      for (let i = 0; i < 2; i++) { const j = 4 - i; s.cls = { [i]: 'hit', [j]: 'hit' }; for (let k = 0; k < i; k++) { s.cls[k] = 'done'; s.cls[4 - k] = 'done'; } s.ptr = { i, j }; g.vars.i = i; g.snap(2, 'm', `s[${i}] = '${s.vals[i]}' and s[${j}] = '${s.vals[j]}' match.`); g.snap(1, 'nx', 'i++'); }
      s.ptr = {}; s.cls = { 0: 'done', 1: 'done', 2: 'best', 3: 'done', 4: 'done' }; g.out = 'YES'; g.snap(3, 'y', 'All pairs matched: palindrome, return 1.');
      const t = g.row(arr('s = "Code"', ['C', 'o', 'd', 'e'], { chars: true })); s.cls = {}; t.cls = { 0: 'bad', 3: 'bad' }; t.ptr = { i: 0, j: 3 }; g.vars = { n: 4, i: 0 };
      g.snap(2, 'm', "Second word: 'C' vs 'e' do not match."); g.out = 'YES\nNO'; g.snap(2, 'no', 'Return 0 at the FIRST mismatch. No need to check the rest.');
      g.snap(3, 'e', 'Case matters: "Aba" is NO because A and a are different characters.');
      return g.F;
    }
  };

  // ---------------- q14: char classification ----------------
  D.q14 = {
    pseudo: ['for each ch in line', '    if isalpha(ch):', '        vowel? v++  else c++', '    else if isdigit(ch): d++', "    else if ch == ' ': s++", 'print counts'],
    flow: [['s', 'start', 'Start'], ['rd', 'io', 'fgets(line)'], ['c', 'dec', "ch != '\\0' ?", { no: 'p' }], ['al', 'dec', 'isalpha(ch) ?', { no: 'dg' }], ['vw', 'proc', 'vowel ? v++ : c++', { next: 'nx' }], ['dg', 'dec', 'isdigit(ch) ?', { no: 'sp' }], ['dd', 'proc', 'd++', { next: 'nx' }], ['sp', 'proc', "ch == ' ' ? s++"], ['nx', 'proc', 'next char', { next: 'c' }], ['p', 'io', 'Print'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), txt = 'Hi 2 you!', s = g.row(arr('line[ ]', [...txt, '\0'], { chars: true }));
      g.vars = { v: 0, c: 0, d: 0, s: 0 }; g.snap(0, 'rd', 'fgets reads the whole line including spaces (scanf %s would stop at the first space).');
      for (let i = 0; i < txt.length; i++) {
        const ch = txt[i]; s.ptr = { i }; s.cls[i] = 'cur';
        if (/[a-z]/i.test(ch)) { const vw = 'aeiou'.includes(ch.toLowerCase()); g.vars[vw ? 'v' : 'c']++; s.cls[i] = vw ? 'best' : 'low'; g.snap(2, 'vw', `'${ch}' is a letter, ${vw ? 'a vowel' : 'a consonant'}.`); }
        else if (/\d/.test(ch)) { g.vars.d++; s.cls[i] = 'hit'; g.snap(3, 'dd', `'${ch}' is a digit.`); }
        else if (ch === ' ') { g.vars.s++; s.cls[i] = 'cmp'; g.snap(4, 'sp', 'A space.'); }
        else { s.cls[i] = 'skip'; g.snap(4, 'sp', `'${ch}' is a symbol: ignored.`); }
      }
      s.ptr = { i: txt.length }; s.cls[txt.length] = 'bad'; g.snap(0, 'c', "Reached '\\0': stop.");
      s.ptr = {}; g.out = 'Vowels: 3\nConsonants: 3\nDigits: 1\nSpaces: 2'; g.snap(5, 'p', 'Gold = vowel, blue = consonant, green = digit, outlined = space.');
      g.snap(5, 'e', 'tolower(ch) lets you check vowels once for both cases.');
      return g.F;
    }
  };

  // ---------------- q15: word count ----------------
  D.q15 = {
    pseudo: ['count = 0, inWord = 0', 'for each ch in s', "    if ch == ' ': inWord = 0", '    else if inWord == 0:', '        inWord = 1, count++', 'return count'],
    flow: [['s', 'start', 'Start'], ['z', 'proc', 'count = 0, inWord = 0'], ['c', 'dec', "ch != '\\0' ?", { no: 'r' }], ['sp', 'dec', "ch == ' ' ?", { no: 'iw' }], ['o', 'proc', 'inWord = 0', { next: 'nx' }], ['iw', 'dec', 'inWord == 0 ?', { no: 'nx' }], ['st', 'proc', 'inWord = 1, count++'], ['nx', 'proc', 'next char', { next: 'c' }], ['r', 'io', 'return count'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), txt = '  I  love C ', s = g.row(arr('s[ ]', [...txt], { chars: true }));
      g.vars = { count: 0, inWord: 0 }; g.snap(0, 'z', 'Counting spaces fails with extra spaces. Instead, count the START of each word.');
      for (let i = 0; i < txt.length; i++) {
        const ch = txt[i]; s.ptr = { i };
        if (ch === ' ') { s.cls[i] = 'skip'; g.vars.inWord = 0; g.snap(2, 'o', 'Space: we are outside a word.'); }
        else if (!g.vars.inWord) { g.vars.inWord = 1; g.vars.count++; s.cls[i] = 'best'; g.snap(4, 'st', `'${ch}' starts a new word! count = ${g.vars.count}`); }
        else { s.cls[i] = 'done'; g.snap(3, 'iw', `'${ch}' is inside the same word: no count.`); }
      }
      s.ptr = {}; g.out = '3'; g.snap(5, 'r', 'Answer: 3 words, even with leading, trailing and double spaces.');
      g.snap(5, 'e', 'The same flag helps to capitalise the first letter of every word.');
      return g.F;
    }
  };

  // ---------------- q16: strcmp ----------------
  D.q16 = {
    pseudo: ['i = 0', "while a[i] != '\\0' and a[i] == b[i]: i++", 'return a[i] - b[i]   (ASCII difference)'],
    flow: [['s', 'start', 'Start'], ['z', 'proc', 'i = 0'], ['c', 'dec', "a[i]==b[i] and a[i] != '\\0' ?", { no: 'r' }], ['nx', 'proc', 'i++', { next: 'c' }], ['r', 'io', 'return a[i] - b[i]'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), A = g.row(arr('a[ ]', [...'apple', '\0'], { chars: true })), B = g.row(arr('b[ ]', [...'apply', '\0'], { chars: true }));
      g.vars = { i: 0 }; g.snap(0, 'z', 'Walk both strings together with the same index i.');
      for (let i = 0; i < 5; i++) {
        A.ptr = { i }; B.ptr = { i }; g.vars.i = i;
        if (A.vals[i] === B.vals[i]) { A.cls[i] = 'done'; B.cls[i] = 'done'; g.snap(1, 'c', `'${A.vals[i]}' == '${B.vals[i]}', keep going.`); g.snap(1, 'nx', 'i++'); }
        else { A.cls[i] = 'bad'; B.cls[i] = 'bad'; g.vars["a[i]"] = `'e' = 101`; g.vars["b[i]"] = `'y' = 121`; g.snap(1, 'c', `First mismatch at i = ${i}: 'e' vs 'y'.`); break; }
      }
      g.vars.return = -20; g.out = '-20'; g.snap(2, 'r', "Return 101 - 121 = -20. Negative means a comes first in the dictionary.");
      g.snap(2, 'e', "If both reach '\\0' together, '\\0' - '\\0' = 0: equal strings.");
      return g.F;
    }
  };

  // ---------------- q17: toggle case ----------------
  D.q17 = {
    pseudo: ['for each ch in s', "    if 'A' <= ch <= 'Z': ch = ch + 32", "    else if 'a' <= ch <= 'z': ch = ch - 32", '    (others unchanged)'],
    flow: [['s', 'start', 'Start'], ['c', 'dec', "ch != '\\0' ?", { no: 'e' }], ['up', 'dec', 'uppercase ?', { no: 'lo' }], ['a', 'proc', 'ch += 32', { next: 'nx' }], ['lo', 'dec', 'lowercase ?', { no: 'nx' }], ['b', 'proc', 'ch -= 32'], ['nx', 'proc', 'next char', { next: 'c' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), txt = 'hELLo 1!', s = g.row(arr('s[ ]', [...txt], { chars: true }));
      g.snap(0, 's', "ASCII trick: 'a' (97) - 'A' (65) = 32.");
      for (let i = 0; i < txt.length; i++) {
        const ch = txt[i]; s.ptr = { i }; s.cls[i] = 'cur';
        if (ch >= 'A' && ch <= 'Z') { g.vars = { ch: `'${ch}' = ${ch.charCodeAt(0)}` }; g.snap(1, 'up', `'${ch}' is uppercase.`); s.vals[i] = ch.toLowerCase(); s.cls[i] = 'hit'; g.vars.ch = `'${s.vals[i]}' = ${s.vals[i].charCodeAt(0)}`; g.snap(1, 'a', `${ch.charCodeAt(0)} + 32 = ${s.vals[i].charCodeAt(0)} = '${s.vals[i]}'`); }
        else if (ch >= 'a' && ch <= 'z') { g.vars = { ch: `'${ch}' = ${ch.charCodeAt(0)}` }; g.snap(2, 'lo', `'${ch}' is lowercase.`); s.vals[i] = ch.toUpperCase(); s.cls[i] = 'best'; g.vars.ch = `'${s.vals[i]}' = ${s.vals[i].charCodeAt(0)}`; g.snap(2, 'b', `${ch.charCodeAt(0)} - 32 = ${s.vals[i].charCodeAt(0)} = '${s.vals[i]}'`); }
        else { g.vars = { ch: `'${showCh(ch)}'` }; s.cls[i] = 'skip'; g.snap(3, 'lo', `'${showCh(ch)}' is not a letter: unchanged.`); }
      }
      s.ptr = {}; g.out = 'HellO 1!'; g.snap(3, 'e', "Same trick: digit char to number with ch - '0'.");
      return g.F;
    }
  };

  // ---------------- q18: array of structures ----------------
  D.q18 = {
    pseudo: ['struct Student { name, m1, m2, m3 }', 'read n students into s[ ]', 'for i = 0 to n-1', '    total = s[i].m1 + s[i].m2 + s[i].m3, print', '    if total > best total: best = i', 'print Topper: s[best].name'],
    flow: [['s', 'start', 'Start'], ['rd', 'io', 'read s[0..n-1]'], ['c', 'dec', 'i < n ?', { no: 'p' }], ['t', 'proc', 'total = m1+m2+m3, print'], ['b', 'dec', 'total > best ?', { no: 'nx' }], ['ub', 'proc', 'best = i'], ['nx', 'proc', 'i++', { next: 'c' }], ['p', 'io', 'Print topper'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), S = [['Aman', 70, 80, 90], ['Riya', 90, 95, 85], ['Karan', 60, 70, 65]];
      const cards = g.row({ type: 'cards', label: 's[ ]  (array of struct Student)', items: S.map((x, i) => ({ title: `s[${i}]`, f: { name: x[0], m1: x[1], m2: x[2], m3: x[3], total: '?' } })) });
      g.snap(1, 'rd', 'Each box is one struct: all data of one student stays together. Access with s[i].name, s[i].m1 ...');
      let best = -1, bt = -1; const out = [];
      for (let i = 0; i < 3; i++) {
        const t = S[i][1] + S[i][2] + S[i][3]; cards.items[i].f.total = t; cards.cls = {}; if (best >= 0) cards.cls[best] = 'best'; cards.cls[i] = 'cur'; g.vars = { i, total: t, best: best < 0 ? '-' : best };
        out.push(S[i][0] + ' ' + t); g.out = out.join('\n'); g.snap(3, 't', `s[${i}].m1 + s[${i}].m2 + s[${i}].m3 = ${t}`);
        if (t > bt) { best = i; bt = t; g.vars.best = i; cards.cls = { [i]: 'best' }; g.snap(4, 'ub', `${t} is the best so far: best = ${i}.`); }
        else g.snap(4, 'b', `${t} is not better than ${bt}.`);
      }
      cards.cls = { [best]: 'best' }; out.push('Topper: Riya'); g.out = out.join('\n'); g.snap(5, 'p', 'Print s[best].name.');
      g.snap(5, 'e', 'Same as "track the best", just on a field of a struct. Works for highest salary, oldest employee, etc.');
      return g.F;
    }
  };

  // ---------------- q19: struct + carry ----------------
  D.q19 = {
    pseudo: ['r.inch = a.inch + b.inch', 'r.feet = a.feet + b.feet + r.inch / 12', 'r.inch = r.inch % 12', 'return r'],
    flow: [['s', 'start', 'Start'], ['i', 'proc', 'r.inch = a.inch + b.inch'], ['f', 'proc', 'r.feet = a.feet + b.feet + r.inch/12'], ['m', 'proc', 'r.inch %= 12'], ['r', 'io', 'return r'], ['e', 'end', 'End']],
    gen() {
      const g = new G(), cards = g.row({ type: 'cards', label: 'struct Distance', items: [{ title: 'a', f: { feet: 5, inch: 9 } }, { title: 'b', f: { feet: 3, inch: 8 } }, { title: 'r (result)', f: { feet: '?', inch: '?' } }] });
      g.snap(0, 's', 'Add each part separately, then carry the extra inches into feet (12 inch = 1 foot).');
      cards.cls = { 0: 'cur', 1: 'cur' }; cards.items[2].f.inch = 17; g.vars = { 'r.inch': 17 }; g.snap(0, 'i', '9 + 8 = 17 inches (too many!).');
      cards.items[2].f.feet = 9; cards.cls = { 2: 'cur' }; g.vars['17 / 12'] = 1; g.vars['r.feet'] = 9; g.snap(1, 'f', '5 + 3 + 17/12 = 5 + 3 + 1 = 9 feet. Integer division gives the carry.');
      cards.items[2].f.inch = 5; g.vars['r.inch'] = 5; delete g.vars['17 / 12']; g.vars['17 % 12'] = 5; cards.cls = { 2: 'best' }; g.snap(2, 'm', '17 % 12 = 5 inches left over.');
      g.out = '9 feet 5 inch'; g.snap(3, 'r', 'Return the whole struct.');
      g.snap(3, 'e', 'Same idea: seconds to minutes (60), paise to rupees (100), complex numbers (add real and imag separately).');
      return g.F;
    }
  };

  // ---------------- q20: static ----------------
  D.q20 = {
    pseudo: ['int nextToken() {', '    static int t = 100;   // runs ONCE', '    t++;', '    return t;', '}'],
    flow: [['s', 'start', 'main: press button'], ['call', 'proc', 'call nextToken()'], ['inc', 'proc', 't++  (static t)'], ['ret', 'io', 'return t'], ['c', 'dec', 'more presses ?', { yes: 'call', no: 'e' }], ['e', 'end', 'End']],
    gen() {
      const g = new G(), mem = g.row({ type: 'boxes', label: 'Memory', items: [{ title: 'Static area (lives till program ends)', f: { t: 100 }, cls: 'best' }, { title: 'Stack frame of nextToken()', f: {}, cls: 'ghost' }] });
      g.snap(1, 's', 'static int t = 100 is set up once, before the first call, and is NOT stored in the function\'s stack frame.');
      const out = [];
      for (let k = 1; k <= 3; k++) {
        mem.items[1].cls = 'cur'; mem.items[1].f = { 'call #': k }; g.vars = { press: k }; g.snap(0, 'call', `Call #${k}: a fresh stack frame appears.`);
        mem.items[0].f.t++; mem.items[0].cls = 'hit'; g.snap(2, 'inc', `t++ makes t = ${mem.items[0].f.t}. The old value was remembered!`); mem.items[0].cls = 'best';
        out.push(mem.items[0].f.t); g.out = out.join(' '); g.snap(3, 'ret', `Return ${mem.items[0].f.t}. The frame disappears, but t stays.`);
        mem.items[1].cls = 'ghost'; mem.items[1].f = {}; g.snap(3, 'c', k < 3 ? 'Next press...' : 'No more presses.');
      }
      g.snap(4, 'e', 'Without static, t would be created again as 100 on every call: output 101 101 101. This is the classic exam output question.');
      return g.F;
    }
  };

  // ======================= Renderer =======================
  const NW = 230, NH = 34, GAP = 20, X0 = 40;
  function layoutFlow(spec) {
    const nodes = spec.map(([id, type, label, ex = {}], k) => ({ id, type, label, ex, k, y: 16 + k * (NH + GAP) }));
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const edges = [];
    nodes.forEach((n, k) => {
      if (n.type === 'end') return;
      if (n.type === 'dec') {
        const yes = n.ex.yes ? byId[n.ex.yes] : nodes[k + 1], no = n.ex.no ? byId[n.ex.no] : null;
        if (yes) edges.push({ from: n, to: yes, label: 'yes' });
        if (no) edges.push({ from: n, to: no, label: 'no' });
      } else {
        const to = n.ex.next ? byId[n.ex.next] : nodes[k + 1];
        if (to) edges.push({ from: n, to });
      }
    });
    let back = 0, skip = 0;
    edges.forEach(e => {
      const cx = X0 + NW / 2, fy = e.from.y, ty = e.to.y;
      if (e.to.k === e.from.k + 1) e.d = `M${cx},${fy + NH} L${cx},${ty}`;
      else if (e.to.k <= e.from.k) { const off = X0 + NW + 18 + 12 * (back++ % 3); e.d = `M${X0 + NW},${fy + NH / 2} L${off},${fy + NH / 2} L${off},${ty + NH / 2} L${X0 + NW + 6},${ty + NH / 2}`; e.side = 'r'; }
      else { const off = X0 - 18 - 10 * (skip++ % 2); e.d = `M${X0},${fy + NH / 2} L${off},${fy + NH / 2} L${off},${ty + NH / 2} L${X0 - 6},${ty + NH / 2}`; e.side = 'l'; }
    });
    return { nodes, edges, byId, h: 16 + nodes.length * (NH + GAP) };
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function flowSVG(L) {
    const w = X0 + NW + 70;
    let s = `<svg viewBox="0 0 ${w} ${L.h}" class="vz-flow" role="img" aria-label="Flowchart"><defs><marker id="vzA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>`;
    L.edges.forEach((e, i) => {
      s += `<path id="vzE${i}" d="${e.d}" class="vz-edge" marker-end="url(#vzA)"/>`;
      if (e.label) { const lx = e.side === 'l' ? X0 - 24 : e.side === 'r' ? X0 + NW + 8 : X0 + NW / 2 + 6; const ly = e.side ? e.from.y + NH / 2 - 4 : e.from.y + NH + 12; s += `<text x="${lx}" y="${ly}" class="vz-el">${e.label}</text>`; }
    });
    L.nodes.forEach(n => {
      const x = X0, y = n.y;
      let shape;
      if (n.type === 'dec') shape = `<polygon points="${x + 14},${y} ${x + NW - 14},${y} ${x + NW},${y + NH / 2} ${x + NW - 14},${y + NH} ${x + 14},${y + NH} ${x},${y + NH / 2}"/>`;
      else if (n.type === 'io') shape = `<polygon points="${x + 12},${y} ${x + NW},${y} ${x + NW - 12},${y + NH} ${x},${y + NH}"/>`;
      else if (n.type === 'start' || n.type === 'end') shape = `<rect x="${x + 40}" y="${y}" width="${NW - 80}" height="${NH}" rx="17"/>`;
      else shape = `<rect x="${x}" y="${y}" width="${NW}" height="${NH}" rx="6"/>`;
      s += `<g class="vz-node t-${n.type}" data-id="${n.id}">${shape}<text x="${x + NW / 2}" y="${y + NH / 2 + 4}" text-anchor="middle">${esc(n.label)}</text></g>`;
    });
    return s + `<circle r="6" class="vz-dot" cx="${X0 + NW / 2}" cy="0" opacity="0"/></svg>`;
  }

  function cellsHTML(r, ri) {
    if (r.type === 'cells') {
      return `<div class="vz-row c"><div class="vz-lab">${esc(r.label)}</div><div class="vz-cells">${r.vals.map((v, i) => {
        const p = Object.entries(r.ptr).filter(([, x]) => x === i).map(([k]) => k).join(', ');
        return `<div class="vz-cw" data-k="${ri}-${i}"><div class="vz-cell ${r.cls[i] || ''} ${r.chars ? 'ch' : ''}"><span>${esc(r.chars ? showCh(v) : v)}</span></div>${r.idx ? `<i class="vz-ix">${i}</i>` : ''}${p ? `<b class="vz-ptr">↑ ${esc(p)}</b>` : ''}</div>`;
      }).join('')}</div></div>`;
    }
    if (r.type === 'grid') {
      return `<div class="vz-row g"><div class="vz-lab">${esc(r.label)}</div><div class="vz-grid" style="grid-template-columns:repeat(${r.vals[0].length},auto)">${r.vals.map((row, i) => row.map((v, j) => `<div class="vz-cw"><div class="vz-cell ${r.cls[i + ',' + j] || ''}"><span>${esc(v)}</span></div></div>`).join('')).join('')}</div></div>`;
    }
    if (r.type === 'cards' || r.type === 'boxes') {
      return `<div class="vz-row"><div class="vz-lab">${esc(r.label)}</div><div class="vz-cards">${r.items.map((it, i) => `<div class="vz-card ${(r.type === 'boxes' ? it.cls : r.cls[i]) || ''}"><div class="vz-ct">${esc(it.title)}</div>${Object.entries(it.f).map(([k, v]) => `<div class="vz-cf"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('') || '<div class="vz-cf"><span>(empty)</span></div>'}</div>`).join('')}</div></div>`;
    }
    return '';
  }

  function mount(host, id, title) {
    const def = D[id]; if (!def) { host.textContent = 'No animation for this question yet.'; return () => {}; }
    const F = def.gen(), L = layoutFlow(def.flow);
    host.innerHTML = `
      <div class="vz">
        <div class="vz-top"><div class="vz-stage"><div class="vz-plane"></div></div>
          <div class="vz-note" aria-live="polite"></div></div>
        <div class="vz-side">
          <div class="vz-panel"><h5>Logic (step by step)</h5><ol class="vz-code">${def.pseudo.map(l => `<li><code>${esc(l)}</code></li>`).join('')}</ol></div>
          <div class="vz-panel"><h5>Variables</h5><div class="vz-vars"></div></div>
          <div class="vz-panel"><h5>Output</h5><pre class="vz-out"></pre></div>
        </div>
        <div class="vz-panel vz-fp"><h5>Flowchart (watch the dot move)</h5>${flowSVG(L)}</div>
        <div class="vz-ctl">
          <button data-a="first" aria-label="Restart">⏮</button><button data-a="prev" aria-label="Previous step">◀</button>
          <button data-a="play" class="vz-play" aria-label="Play">▶ Play</button><button data-a="next" aria-label="Next step">▶|</button>
          <input type="range" min="0" max="${F.length - 1}" value="0" aria-label="Step">
          <span class="vz-step"></span>
          <select aria-label="Speed"><option value="1800">Slow</option><option value="1100" selected>Normal</option><option value="600">Fast</option></select>
        </div>
      </div>`;
    const $ = s => host.querySelector(s);
    const plane = $('.vz-plane'), note = $('.vz-note'), vars = $('.vz-vars'), out = $('.vz-out'), code = host.querySelectorAll('.vz-code li'), range = $('input[type=range]'), stepT = $('.vz-step'), playB = $('.vz-play'), speed = $('select');
    const svg = $('.vz-flow'), dot = svg.querySelector('.vz-dot');
    let cur = -1, timer = null, prevVars = {}, anim = null;

    function route(fromId, toId) { // BFS over edges: list of edge indexes from -> to
      const q = [[fromId, []]], seen = new Set([fromId]);
      while (q.length) {
        const [id, p] = q.shift();
        if (id === toId) return p;
        L.edges.forEach((e, i) => { if (e.from.id === id && !seen.has(e.to.id)) { seen.add(e.to.id); q.push([e.to.id, [...p, i]]); } });
      }
      return null;
    }
    function moveDot(fromId, toId) {
      const n = L.byId[toId]; if (!n) return;
      if (anim) cancelAnimationFrame(anim);
      const p = route(fromId, toId);
      if (!p || !p.length || matchMedia('(prefers-reduced-motion: reduce)').matches) { dot.setAttribute('cx', X0 + NW / 2); dot.setAttribute('cy', n.y + NH / 2); dot.setAttribute('opacity', 1); return; }
      const paths = p.map(i => svg.querySelector('#vzE' + i)), lens = paths.map(x => x.getTotalLength()), total = lens.reduce((a, b) => a + b, 0);
      const t0 = performance.now(), dur = Math.min(900, 380 + 120 * (p.length - 1));
      paths.forEach(x => { x.classList.add('on'); setTimeout(() => x.classList.remove('on'), dur + 300); });
      const fr = t => {
        let d = Math.min(1, (t - t0) / dur) * total, k = 0;
        while (k < lens.length - 1 && d > lens[k]) { d -= lens[k]; k++; }
        const pt = paths[k].getPointAtLength(Math.min(d, lens[k]));
        dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); dot.setAttribute('opacity', 1);
        if (t - t0 < dur) anim = requestAnimationFrame(fr);
      };
      anim = requestAnimationFrame(fr);
    }

    function show(k) {
      k = Math.max(0, Math.min(F.length - 1, k));
      const f = F[k], prev = F[cur];
      plane.innerHTML = f.rows.map(cellsHTML).join('');
      if (f.swap) { const [ri, a, b] = f.swap; const ca = plane.querySelector(`[data-k="${ri}-${a}"] .vz-cell`), cb = plane.querySelector(`[data-k="${ri}-${b}"] .vz-cell`); if (ca && cb) { const dx = cb.getBoundingClientRect().left - ca.getBoundingClientRect().left; ca.style.setProperty('--dx', -dx + 'px'); cb.style.setProperty('--dx', dx + 'px'); ca.classList.add('swp'); cb.classList.add('swp'); } }
      note.textContent = f.note;
      code.forEach((li, i) => li.classList.toggle('on', i === f.line));
      vars.innerHTML = Object.entries(f.vars).map(([n, v]) => `<span class="vz-var ${prevVars[n] !== undefined && prevVars[n] !== v ? 'chg' : ''}"><i>${esc(n)}</i>${esc(v)}</span>`).join('') || '<span class="vz-mut">none yet</span>';
      prevVars = f.vars;
      out.textContent = f.out || ' ';
      svg.querySelectorAll('.vz-node').forEach(g => g.classList.toggle('on', g.dataset.id === f.node));
      if (prev && prev.node !== f.node && k === cur + 1) moveDot(prev.node, f.node); else { const n = L.byId[f.node]; if (n) { dot.setAttribute('cx', X0 + NW / 2); dot.setAttribute('cy', n.y + NH / 2); dot.setAttribute('opacity', 1); } }
      cur = k; range.value = k; stepT.textContent = `Step ${k + 1} / ${F.length}`;
      if (k === F.length - 1) stop();
    }
    function play() { if (cur >= F.length - 1) show(0); playB.textContent = '⏸ Pause'; playB.setAttribute('aria-label', 'Pause'); timer = setInterval(() => show(cur + 1), +speed.value); }
    function stop() { clearInterval(timer); timer = null; playB.textContent = '▶ Play'; playB.setAttribute('aria-label', 'Play'); }
    host.querySelector('.vz-ctl').addEventListener('click', e => {
      const a = e.target.closest('button')?.dataset.a; if (!a) return;
      if (a === 'play') return timer ? stop() : play();
      stop(); if (a === 'first') show(0); if (a === 'prev') show(cur - 1); if (a === 'next') show(cur + 1);
    });
    range.addEventListener('input', () => { stop(); show(+range.value); });
    speed.addEventListener('change', () => { if (timer) { stop(); play(); } });
    const key = e => { if (e.key === 'ArrowRight') { stop(); show(cur + 1); } if (e.key === 'ArrowLeft') { stop(); show(cur - 1); } if (e.key === ' ' && e.target === document.body) { e.preventDefault(); timer ? stop() : play(); } };
    addEventListener('keydown', key);
    show(0);
    return () => { stop(); removeEventListener('keydown', key); if (anim) cancelAnimationFrame(anim); };
  }

  window.VIZ = { mount, has: id => !!D[id], steps: id => D[id] ? D[id].gen().length : 0 };
})();
