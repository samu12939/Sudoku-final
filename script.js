const size = 9;
    let puzzle = [];
    let solution = [];
    let timerInterval;
    let seconds = 0;
    let selectedCell = null;
    let isEditMode = false;
    let isPencilMode = false;
    let historyStack = [];
    let historyPointer = -1;
    let currentLanguage = 'en';

    // Sistema de traducción
    const translations = {
      en: {
        title: "🧩 Sudoku 9×9",
        subtitle: "Created by Your Name",
        difficulty: "Difficulty: ",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        expert: "Expert",
        newPuzzle: "🎲 New Puzzle",
        check: "✅ Check",
        revealOne: "💡 Reveal One",
        solve: "🎯 Solve",
        clear: "🗑️ Clear All",
        editMode: "✏️ Edit Mode",
        editModeActive: "✓ Edit Mode Active",
        pencil: "✏️ Pencil",
        pencilModeActive: "✓ Pencil Active",
        selectCell: "Select a cell to see available options",
        suggestions: "Suggestions",
        clickEmptyCell: "Click on an empty cell",
        undo: "↩️ Undo",
        redo: "↪️ Redo",
        fixedCell: "Fixed cell - cannot be modified",
        noValidNumbers: "No valid numbers available",
        optionsAvailable: "option(s) available",
        cellInfo: "Cell: Row, Column",
        completeMessage: "🎉 Congratulations! Sudoku completed in",
        noPuzzle: "No puzzle loaded. Generate a new one or create one in edit mode.",
        customErrors: "❌ Your custom sudoku has errors. Check the red cells.",
        customValid: "✅ Your custom sudoku is valid and complete!",
        modal: {
          complete: "🎉 Congratulations!",
          error: "❌ Error",
          info: "ℹ️ Information"
        }
      },
      es: {
        title: "🧩 Sudoku 9×9",
        subtitle: "Creado por Tu Nombre",
        difficulty: "Dificultad: ",
        easy: "Fácil",
        medium: "Medio",
        hard: "Difícil",
        expert: "Experto",
        newPuzzle: "🎲 Nuevo Puzzle",
        check: "✅ Comprobar",
        revealOne: "💡 Revelar una",
        solve: "🎯 Resolver",
        clear: "🗑️ Borrar todo",
        editMode: "✏️ Modo Edición",
        editModeActive: "✓ Modo Edición Activado",
        pencil: "✏️ Lápiz",
        pencilModeActive: "✓ Lápiz Activado",
        selectCell: "Selecciona una casilla para ver las opciones disponibles",
        suggestions: "Sugerencias",
        clickEmptyCell: "Haz clic en una casilla vacía",
        undo: "↩️ Deshacer",
        redo: "↪️ Rehacer",
        fixedCell: "Casilla fija - no se puede modificar",
        noValidNumbers: "No hay números válidos disponibles",
        optionsAvailable: "opción(es) disponible(s)",
        cellInfo: "Casilla: Fila, Columna",
        completeMessage: "🎉 ¡Felicidades! Sudoku completado en",
        noPuzzle: "No hay un puzzle cargado. Genera uno nuevo o crea uno en modo edición.",
        customErrors: "❌ Tu sudoku personalizado tiene errores. Revisa las casillas en rojo.",
        customValid: "✅ ¡Tu sudoku personalizado es válido y está completo!",
        modal: {
          complete: "🎉 ¡Felicidades!",
          error: "❌ Error",
          info: "ℹ️ Información"
        }
      },
      zh: {
        title: "🧩 数独 9×9",
        subtitle: "由你的名字创建",
        difficulty: "难度: ",
        easy: "简单",
        medium: "中等",
        hard: "困难",
        expert: "专家",
        newPuzzle: "🎲 新游戏",
        check: "✅ 检查",
        revealOne: "💡 揭示一个",
        solve: "🎯 解决",
        clear: "🗑️ 全部清除",
        editMode: "✏️ 编辑模式",
        editModeActive: "✓ 编辑模式已激活",
        pencil: "✏️ 铅笔",
        pencilModeActive: "✓ 铅笔模式已激活",
        selectCell: "选择一个单元格查看可用选项",
        suggestions: "建议",
        clickEmptyCell: "点击一个空单元格",
        undo: "↩️ 撤销",
        redo: "↪️ 重做",
        fixedCell: "固定单元格 - 无法修改",
        noValidNumbers: "没有有效的数字可用",
        optionsAvailable: "个可用选项",
        cellInfo: "单元格: 行, 列",
        completeMessage: "🎉 恭喜！数独完成用时",
        noPuzzle: "没有加载谜题。生成一个新谜题或在编辑模式下创建一个。",
        customErrors: "❌ 你的自定义数独有错误。请检查红色单元格。",
        customValid: "✅ 你的自定义数独是有效且完整的！",
        modal: {
          complete: "🎉 恭喜！",
          error: "❌ 错误",
          info: "ℹ️ 信息"
        }
      },
      ca: {
        title: "🧩 Sudoku 9×9",
        subtitle: "Creat per El Teu Nom",
        difficulty: "Dificultat: ",
        easy: "Fàcil",
        medium: "Mitjà",
        hard: "Difícil",
        expert: "Expert",
        newPuzzle: "🎲 Nou Puzzle",
        check: "✅ Comprovar",
        revealOne: "💡 Revelar una",
        solve: "🎯 Resoldre",
        clear: "🗑️ Esborrar tot",
        editMode: "✏️ Mode Edició",
        editModeActive: "✓ Mode Edició Activat",
        pencil: "✏️ Llapis",
        pencilModeActive: "✓ Mode Llapis Activat",
        selectCell: "Selecciona una casella per veure les opcions disponibles",
        suggestions: "Suggeriments",
        clickEmptyCell: "Fes clic en una casella buida",
        undo: "↩️ Desfer",
        redo: "↪️ Refer",
        fixedCell: "Casella fixa - no es pot modificar",
        noValidNumbers: "No hi ha números vàlids disponibles",
        optionsAvailable: "opció(ons) disponible(s)",
        cellInfo: "Casella: Fila, Columna",
        completeMessage: "🎉 Enhorabona! Sudoku completat en",
        noPuzzle: "No hi ha cap puzzle carregat. Genera'n un de nou o crea'n un en mode edició.",
        customErrors: "❌ El teu sudoku personalitzat té errors. Revisa les caselles en vermell.",
        customValid: "✅ El teu sudoku personalitzat és vàlid i complet!",
        modal: {
          complete: "🎉 Enhorabona!",
          error: "❌ Error",
          info: "ℹ️ Informació"
        }
      },
      fr: {
        title: "🧩 Sudoku 9×9",
        subtitle: "Créé par Votre Nom",
        difficulty: "Difficulté: ",
        easy: "Facile",
        medium: "Moyen",
        hard: "Difficile",
        expert: "Expert",
        newPuzzle: "🎲 Nouveau Puzzle",
        check: "✅ Vérifier",
        revealOne: "💡 Révéler une",
        solve: "🎯 Résoudre",
        clear: "🗑️ Tout effacer",
        editMode: "✏️ Mode Édition",
        editModeActive: "✓ Mode Édition Activé",
        pencil: "✏️ Crayon",
        pencilModeActive: "✓ Mode Crayon Activé",
        selectCell: "Sélectionnez une cellule pour voir les options disponibles",
        suggestions: "Suggestions",
        clickEmptyCell: "Cliquez sur une cellule vide",
        undo: "↩️ Annuler",
        redo: "↪️ Rétablir",
        fixedCell: "Cellule fixe - ne peut pas être modifiée",
        noValidNumbers: "Aucun nombre valide disponible",
        optionsAvailable: "option(s) disponible(s)",
        cellInfo: "Cellule: Ligne, Colonne",
        completeMessage: "🎉 Félicitations! Sudoku complété en",
        noPuzzle: "Aucun puzzle chargé. Générer un nouveau ou en créer un en mode édition.",
        customErrors: "❌ Votre sudoku personnalisé comporte des erreurs. Vérifiez les cellules rouges.",
        customValid: "✅ Votre sudoku personnalisé est valide et complet!",
        modal: {
          complete: "🎉 Félicitations!",
          error: "❌ Erreur",
          info: "ℹ️ Information"
        }
      }
    };

    function changeLanguage(lang) {
      currentLanguage = lang;
      document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
          if (element.tagName === 'OPTION') {
            element.textContent = translations[lang][key];
          } else {
            element.textContent = translations[lang][key];
          }
        }
      });
      
      // Actualizar también las opciones del selector de dificultad
      document.getElementById('difficulty').querySelectorAll('option').forEach((option, index) => {
        const difficultyKeys = ['easy', 'medium', 'hard', 'expert'];
        if (translations[lang][difficultyKeys[index]]) {
          option.textContent = translations[lang][difficultyKeys[index]];
        }
      });
      
      // Actualizar sugerencias si hay una celda seleccionada
      updateSuggestions();
    }

    // === CRONÓMETRO ===
    function startTimer() {
      clearInterval(timerInterval);
      seconds = 0;
      updateTimer();
      timerInterval = setInterval(() => {
        seconds++;
        updateTimer();
      }, 1000);
    }

    function updateTimer() {
      let mins = String(Math.floor(seconds / 60)).padStart(2, "0");
      let secs = String(seconds % 60).padStart(2, "0");
      document.getElementById("timer").textContent = `⏱ ${mins}:${secs}`;
    }

    // === TABLERO ===
    function createBoard() {
      const table = document.getElementById("sudoku");
      table.innerHTML = "";
      for (let r = 0; r < size; r++) {
        const row = document.createElement("tr");
        for (let c = 0; c < size; c++) {
          const cell = document.createElement("td");
          cell.classList.add("cell");
          cell.dataset.row = r;
          cell.dataset.col = c;

          const numberDiv = document.createElement("div");
          numberDiv.classList.add("number");

          const notesDiv = document.createElement("div");
          notesDiv.classList.add("notes");

          cell.appendChild(notesDiv);
          cell.appendChild(numberDiv);

          cell.contentEditable = true;

          // Eventos para selección y sugerencias
          cell.addEventListener("click", () => selectCell(cell));
          cell.addEventListener("focus", () => selectCell(cell));

          // Restricción: un solo dígito (1–9)
          cell.addEventListener("input", e => {
            const target = e.target;
            let rawInput = "";

            // Collect and remove raw text nodes to prevent DOM corruption
            for (const node of Array.from(target.childNodes)) {
              if (node.nodeType === 3) { // Node.TEXT_NODE
                rawInput += node.nodeValue;
                target.removeChild(node);
              }
            }

            const lastDigit = rawInput.replace(/[^1-9]/g, "").slice(-1);

            if (lastDigit) {
              if (isPencilMode) {
                const notesContainer = target.querySelector('.notes');
                const existingNotes = Array.from(notesContainer.querySelectorAll('.note')).map(n => n.textContent);
                if (!existingNotes.includes(lastDigit) && notesContainer.children.length < 9) {
                  const noteElement = document.createElement('div');
                  noteElement.classList.add('note');
                  noteElement.textContent = lastDigit;
                  notesContainer.appendChild(noteElement);
                  saveToHistory();
                }
              } else {
                target.querySelector('.number').textContent = lastDigit;
                target.querySelector('.notes').innerHTML = ''; // Clear notes when a number is set
                saveToHistory();
              }
            }
            
            updateSuggestions();
          });

          // Navegación con teclado (flechas y WASD)
          cell.addEventListener("keydown", e => {
            const key = e.key.toLowerCase();
            if (["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(key)) {
              e.preventDefault();
              moveSelection(cell, key);
            }
          });

          row.appendChild(cell);
        }
        table.appendChild(row);
      }
    }

    function togglePencilMode() {
      isPencilMode = !isPencilMode;
      const btn = document.getElementById("pencilBtn");
      const body = document.body;

      if (isPencilMode) {
        btn.textContent = translations[currentLanguage].pencilModeActive;
        btn.classList.add("pencil-mode-active");
        body.classList.add("pencil-mode-active");
      } else {
        btn.textContent = translations[currentLanguage].pencil;
        btn.classList.remove("pencil-mode-active");
        body.classList.remove("pencil-mode-active");
      }
    }

    function selectCell(cell) {
      // Remover selecciones y destacados previos
      document.querySelectorAll('.cell').forEach(c => {
        c.classList.remove('selected');
        c.classList.remove('highlighted');
      });

      // Seleccionar nueva celda
      selectedCell = cell;
      cell.classList.add('selected');

      // Resaltar números iguales
      const number = cell.querySelector('.number').textContent;
      if (number) {
        document.querySelectorAll('.cell').forEach(c => {
          if (c.querySelector('.number').textContent === number) {
            c.classList.add('highlighted');
          }
        });
      }

      // Actualizar sugerencias
      updateSuggestions();
    }

    function moveSelection(cell, key) {
      let r = parseInt(cell.dataset.row);
      let c = parseInt(cell.dataset.col);
      
      // Mapeo de teclas a movimientos
      switch(key) {
        case "arrowup":
        case "w":
          r = r > 0 ? r - 1 : size - 1;
          break;
        case "arrowdown":
        case "s":
          r = r < size - 1 ? r + 1 : 0;
          break;
        case "arrowleft":
        case "a":
          c = c > 0 ? c - 1 : size - 1;
          break;
        case "arrowright":
        case "d":
          c = c < size - 1 ? c + 1 : 0;
          break;
      }
      
      // Encontrar la siguiente celda editable
      let next;
      let attempts = 0;
      const maxAttempts = size * size; // Prevenir bucle infinito
      
      do {
        next = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
        
        // Si encontramos una celda editable, salir del bucle
        if (next && (!next.classList.contains("fixed") || isEditMode)) {
          break;
        }
        
        // Si no es editable, continuar moviéndonos en la misma dirección
        switch(key) {
          case "arrowup":
          case "w":
            r = r > 0 ? r - 1 : size - 1;
            break;
          case "arrowdown":
          case "s":
            r = r < size - 1 ? r + 1 : 0;
            break;
          case "arrowleft":
          case "a":
            c = c > 0 ? c - 1 : size - 1;
            break;
          case "arrowright":
          case "d":
            c = c < size - 1 ? c + 1 : 0;
            break;
        }
        
        attempts++;
      } while (attempts < maxAttempts);
      
      if (next && (!next.classList.contains("fixed") || isEditMode)) {
        next.focus();
        selectCell(next);
      }
    }

    // === SISTEMA DE SUGERENCIAS ===
    function getPossibleNumbers(row, col) {
      const possible = [];
      
      for (let num = 1; num <= 9; num++) {
        if (isValidMove(row, col, num)) {
          possible.push(num);
        }
      }
      
      return possible;
    }

    function isValidMove(row, col, num) {
      // Verificar fila
      for (let c = 0; c < size; c++) {
        const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${c}"]`);
        if (cell && cell.querySelector('.number').textContent == num && c != col) return false;
      }
      
      // Verificar columna
      for (let r = 0; r < size; r++) {
        const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${col}"]`);
        if (cell && cell.querySelector('.number').textContent == num && r != row) return false;
      }
      
      // Verificar bloque 3x3
      const blockRow = Math.floor(row / 3) * 3;
      const blockCol = Math.floor(col / 3) * 3;
      for (let r = blockRow; r < blockRow + 3; r++) {
        for (let c = blockCol; c < blockCol + 3; c++) {
          const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
          if (cell && cell.querySelector('.number').textContent == num && (r != row || c != col)) return false;
        }
      }
      
      return true;
    }

    function updateSuggestions() {
      const cellInfo = document.getElementById('cellInfo');
      const suggestionsContent = document.getElementById('suggestionsContent');
      
      if (!selectedCell || (selectedCell.classList.contains('fixed') && !isEditMode)) {
        cellInfo.textContent = selectedCell && selectedCell.classList.contains('fixed') && !isEditMode
          ? translations[currentLanguage].fixedCell
          : translations[currentLanguage].selectCell;
        suggestionsContent.innerHTML = `<div class="no-suggestions">${translations[currentLanguage].clickEmptyCell}</div>`;
        return;
      }

      const row = parseInt(selectedCell.dataset.row);
      const col = parseInt(selectedCell.dataset.col);
      
      cellInfo.textContent = `${translations[currentLanguage].cellInfo} ${row + 1}, ${col + 1}`;
      
      const possibleNumbers = getPossibleNumbers(row, col);
      
      if (possibleNumbers.length === 0) {
        suggestionsContent.innerHTML = `<div class="no-suggestions">${translations[currentLanguage].noValidNumbers}</div>`;
        return;
      }
      
      const numbersHTML = possibleNumbers.map(num => 
        `<button class="number-option" onclick="insertNumber(${num})">${num}</button>`
      ).join('');
      
      suggestionsContent.innerHTML = `
        <div style="margin-bottom: 10px; font-size: 14px; color: #7f8c8d;">
          ${possibleNumbers.length} ${translations[currentLanguage].optionsAvailable}:
        </div>
        <div class="possible-numbers">${numbersHTML}</div>
      `;
    }

    function insertNumber(num) {
      if (selectedCell && (!selectedCell.classList.contains("fixed") || isEditMode)) {
        if (isPencilMode) {
          const notesContainer = selectedCell.querySelector('.notes');
          const existingNotes = Array.from(notesContainer.querySelectorAll('.note')).map(n => n.textContent);

          if (!existingNotes.includes(String(num))) {
            const noteElement = document.createElement('div');
            noteElement.classList.add('note');
            noteElement.textContent = num;
            notesContainer.appendChild(noteElement);
            saveToHistory();
          }
        } else {
          saveToHistory();
          selectedCell.querySelector('.number').textContent = num;
          selectedCell.querySelector('.notes').innerHTML = ''; // Clear notes
          selectedCell.focus();
          updateSuggestions();
          setTimeout(checkIfComplete, 100);
        }
      }
    }

    function checkIfComplete() {
      const cells = document.querySelectorAll('.cell');
      let isEmpty = false;
      
      cells.forEach(cell => {
        if (cell.querySelector('.number').textContent.trim() === '') {
          isEmpty = true;
        }
      });
      
      if (!isEmpty) {
        checkPuzzle();
      }
    }

    // === GENERADOR DE SOLUCIÓN ===
    function generateSolution(board) {
      function isValid(board, row, col, num) {
        for (let i = 0; i < size; i++) {
          if (board[row][i] === num || board[i][col] === num) return false;
        }
        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            if (board[startRow + r][startCol + c] === num) return false;
          }
        }
        return true;
      }

      function solve(board) {
        for (let row = 0; row < size; row++) {
          for (let col = 0; col < size; col++) {
            if (board[row][col] === 0) {
              let nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
              for (let num of nums) {
                if (isValid(board, row, col, num)) {
                  board[row][col] = num;
                  if (solve(board)) return true;
                  board[row][col] = 0;
                }
              }
              return false;
            }
          }
        }
        return true;
      }

      solve(board);
      return board;
    }

    function generatePuzzle(removals) {
      puzzle = solution.map(row => [...row]);
      let count = removals;
      while (count > 0) {
        let row = Math.floor(Math.random() * size);
        let col = Math.floor(Math.random() * size);
        if (puzzle[row][col] !== 0) {
          puzzle[row][col] = 0;
          count--;
        }
      }
    }

    function renderPuzzle() {
      const cells = document.querySelectorAll(".cell");
      cells.forEach(cell => {
        const r = parseInt(cell.dataset.row);
        const c = parseInt(cell.dataset.col);
        cell.classList.remove("fixed", "correct", "incorrect", "selected");
        cell.querySelector('.notes').innerHTML = '';
        if (puzzle[r][c] !== 0) {
          cell.querySelector('.number').textContent = puzzle[r][c];
          cell.classList.add("fixed");
          cell.contentEditable = false;
        } else {
          cell.querySelector('.number').textContent = "";
          cell.contentEditable = true;
        }
      });
      
      selectedCell = null;
      updateSuggestions();
      
      // Reiniciar historial
      historyStack = [getBoardState()];
      historyPointer = 0;
      updateHistoryButtons();
    }

    // === FUNCIONES DE JUEGO ===
    function newPuzzle() {
      isEditMode = false;
      document.getElementById("toggleEditMode").textContent = translations[currentLanguage].editMode;
      document.getElementById("revealOneBtn").style.display = "inline-block";
      document.getElementById("solveBtn").style.display = "inline-block";
      
      let board = Array.from({ length: size }, () => Array(size).fill(0));
      solution = generateSolution(board);
      const removals = parseInt(document.getElementById("difficulty").value);
      generatePuzzle(removals);
      renderPuzzle();
      startTimer();

      // Fondo según dificultad
      document.body.classList.remove("edit", "easy", "medium", "hard", "expert");
      if (removals === 35) document.body.classList.add("easy");
      if (removals === 45) document.body.classList.add("medium");
      if (removals === 55) document.body.classList.add("hard");
      if (removals === 60) document.body.classList.add("expert");
    }

    function checkPuzzle() {
      const cells = document.querySelectorAll(".cell");
      let allCorrect = true;
      let hasErrors = false;

      cells.forEach(cell => {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);

        if (cell.classList.contains("fixed") && !isEditMode) return;

        const value = cell.querySelector('.number').textContent.trim();
        
        // En modo edición, verificamos contra las reglas del sudoku
        if (isEditMode) {
          if (value !== "") {
            const num = parseInt(value);
            if (isValidMove(row, col, num)) {
              cell.classList.remove("incorrect");
              cell.classList.add("correct");
            } else {
              cell.classList.remove("correct");
              cell.classList.add("incorrect");
              allCorrect = false;
              hasErrors = true;
            }
          } else {
            cell.classList.remove("correct", "incorrect");
            allCorrect = false;
          }
        } 
        // En modo juego normal, verificamos contra la solución
        else {
          if (value !== "" && solution[row][col] === parseInt(value)) {
            cell.classList.remove("incorrect");
            cell.classList.add("correct");
          } else if (value !== "" && solution[row][col] !== parseInt(value)) {
            cell.classList.remove("correct");
            cell.classList.add("incorrect");
            allCorrect = false;
            hasErrors = true;
          } else {
            cell.classList.remove("correct", "incorrect");
            allCorrect = false;
          }
        }
      });

      if (allCorrect && !hasErrors) {
        clearInterval(timerInterval);
        const timeText = document.getElementById("timer").textContent;
        setTimeout(() => {
          showModal(translations[currentLanguage].modal.complete, `${translations[currentLanguage].completeMessage} ${timeText}`);
        }, 100);
      } else if (hasErrors && isEditMode) {
        showModal(translations[currentLanguage].modal.error, translations[currentLanguage].customErrors);
      } else if (allCorrect && isEditMode) {
        showModal(translations[currentLanguage].modal.info, translations[currentLanguage].customValid);
      }
    }

    function solvePuzzle() {
      if (solution.length === 0) {
        showModal(translations[currentLanguage].modal.info, translations[currentLanguage].noPuzzle);
        return;
      }
      
      const cells = document.querySelectorAll(".cell");
      cells.forEach(cell => {
        const r = parseInt(cell.dataset.row);
        const c = parseInt(cell.dataset.col);
        if (!cell.classList.contains("fixed") || isEditMode) {
          cell.querySelector('.number').textContent = solution[r][c];
          cell.classList.add("correct");
        }
      });
      clearInterval(timerInterval);
      updateSuggestions();
    }

    function revealOne() {
      if (solution.length === 0) {
        showModal(translations[currentLanguage].modal.info, translations[currentLanguage].noPuzzle);
        return;
      }
      
      let emptyCells = Array.from(document.querySelectorAll(".cell"))
        .filter(cell => cell.querySelector('.number').textContent === "" && (!cell.classList.contains("fixed") || isEditMode));
      if (emptyCells.length === 0) return;
      let randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      let r = parseInt(randomCell.dataset.row);
      let c = parseInt(randomCell.dataset.col);
      randomCell.querySelector('.number').textContent = solution[r][c];
      randomCell.classList.add("correct");
      if (!isEditMode) {
        randomCell.contentEditable = false;
      }
      updateSuggestions();
    }

    function clearBoard() {
      const cells = document.querySelectorAll(".cell");
      cells.forEach(cell => {
        cell.querySelector('.number').textContent = "";
        cell.querySelector('.notes').innerHTML = '';
        cell.classList.remove("fixed", "correct", "incorrect", "selected");
        cell.contentEditable = true;
      });
      clearInterval(timerInterval);
      seconds = 0;
      updateTimer();
      selectedCell = null;
      updateSuggestions();
      
      // Limpiar también los arrays de puzzle y solución
      puzzle = [];
      solution = [];
      
      // Activar automáticamente el modo edición
      isEditMode = true;
      document.getElementById("toggleEditMode").textContent = translations[currentLanguage].editModeActive;
      document.getElementById("revealOneBtn").style.display = "none";
      document.getElementById("solveBtn").style.display = "none";
      document.body.classList.add("edit");
      
      // Reiniciar historial
      historyStack = [getBoardState()];
      historyPointer = 0;
      updateHistoryButtons();
    }

    function toggleEditMode() {
      isEditMode = !isEditMode;
      const btn = document.getElementById("toggleEditMode");
      
      if (isEditMode) {
        btn.textContent = translations[currentLanguage].editModeActive;
        document.getElementById("revealOneBtn").style.display = "none";
        document.getElementById("solveBtn").style.display = "none";
        
        // Cambiar el fondo a azul pastel
        document.body.classList.add("edit");
      } else {
        btn.textContent = translations[currentLanguage].editMode;
        if (solution.length > 0) {
          document.getElementById("revealOneBtn").style.display = "inline-block";
          document.getElementById("solveBtn").style.display = "inline-block";
        }
        
        // Restaurar el color de fondo según la dificultad
        const removals = parseInt(document.getElementById("difficulty").value);
        document.body.classList.remove("edit");
        if (removals === 35) document.body.classList.add("easy");
        if (removals === 45) document.body.classList.add("medium");
        if (removals === 55) document.body.classList.add("hard");
        if (removals === 60) document.body.classList.add("expert");
      }
    }

    // === FUNCIONES DE HISTORIAL (DESHACER/REHACER) ===
    function getBoardState() {
      const cells = document.querySelectorAll('.cell');
      const state = [];
      
      cells.forEach(cell => {
        const r = parseInt(cell.dataset.row);
        const c = parseInt(cell.dataset.col);
        if (!state[r]) state[r] = [];
        state[r][c] = {
          number: cell.querySelector('.number').textContent,
          notes: Array.from(cell.querySelectorAll('.note')).map(n => n.textContent)
        };
      });
      
      return state;
    }

    function setBoardState(state) {
      const cells = document.querySelectorAll('.cell');
      
      cells.forEach(cell => {
        const r = parseInt(cell.dataset.row);
        const c = parseInt(cell.dataset.col);
        const cellState = state[r][c];
        if (cellState) {
          cell.querySelector('.number').textContent = cellState.number || '';
          const notesContainer = cell.querySelector('.notes');
          notesContainer.innerHTML = '';
          if(cellState.notes) {
            cellState.notes.forEach(noteText => {
              const noteElement = document.createElement('div');
              noteElement.classList.add('note');
              noteElement.textContent = noteText;
              notesContainer.appendChild(noteElement);
            });
          }
        }
      });
    }

    function saveToHistory() {
      // Eliminar estados futuros si estamos en medio del historial
      if (historyPointer < historyStack.length - 1) {
        historyStack = historyStack.slice(0, historyPointer + 1);
      }
      
      // Agregar nuevo estado al historial
      historyStack.push(getBoardState());
      historyPointer = historyStack.length - 1;
      
      updateHistoryButtons();
    }

    function updateHistoryButtons() {
      document.getElementById('undoBtn').disabled = historyPointer <= 0;
      document.getElementById('redoBtn').disabled = historyPointer >= historyStack.length - 1;
    }

    function undo() {
      if (historyPointer > 0) {
        historyPointer--;
        setBoardState(historyStack[historyPointer]);
        updateHistoryButtons();
        updateSuggestions();
      }
    }

    function redo() {
      if (historyPointer < historyStack.length - 1) {
        historyPointer++;
        setBoardState(historyStack[historyPointer]);
        updateHistoryButtons();
        updateSuggestions();
      }
    }

    function toggleDarkMode() {
      document.body.classList.toggle('dark-mode');
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
      } else {
        localStorage.removeItem('darkMode');
      }
    }

    function showModal(title, message) {
      const modal = document.getElementById('customModal');
      const modalTitle = document.getElementById('modalTitle');
      const modalMessage = document.getElementById('modalMessage');
      modalTitle.textContent = title;
      modalMessage.textContent = message;
      modal.style.display = 'block';
    }

    // === INICIALIZAR ===
    if (localStorage.getItem('darkMode') === 'enabled') {
      document.body.classList.add('dark-mode');
    }

    const modal = document.getElementById('customModal');
    const closeBtn = document.querySelector('.close-btn');
    closeBtn.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    };

    createBoard();
    newPuzzle();