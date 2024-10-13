// // crosswordSolver.js
//
// function crosswordSolver(puzzle, words) {
//     // Parse the puzzle into a 2D grid
//     const grid = puzzle.split('\n').map(line => line.trim().split(''));
//     const rows = grid.length;
//     const cols = grid[0].length;
//
//     // Function to identify all possible slots
//     function findSlots(grid) {
//         const slots = [];
//         // Directions: 'H' for horizontal, 'V' for vertical
//
//         for (let r = 0; r < rows; r++) {
//             for (let c = 0; c < cols; c++) {
//                 const cell = grid[r][c];
//                 if (isNumeric(cell)) {
//                     const num = parseInt(cell, 10);
//                     if (num < 1 || num > 2) {
//                         // Assuming numbers are only 1 or 2
//                         return null; // Invalid number
//                     }
//
//                     // Check Horizontal slot
//                     const canPlaceH = canStartWord(grid, r, c, 'H');
//                     // Check Vertical slot
//                     const canPlaceV = canStartWord(grid, r, c, 'V');
//
//                     // Count possible directions
//                     let possibleDirs = 0;
//                     if (canPlaceH) possibleDirs++;
//                     if (canPlaceV) possibleDirs++;
//
//                     if (possibleDirs < num) {
//                         // Not enough directions to satisfy the number
//                         return null;
//                     }
//
//                     // Add slots based on the number
//                     if (num === 2) {
//                         if (canPlaceH && canPlaceV) {
//                             const hSlot = getSlot(grid, r, c, 'H');
//                             const vSlot = getSlot(grid, r, c, 'V');
//                             if (hSlot) slots.push(hSlot);
//                             if (vSlot) slots.push(vSlot);
//                         } else {
//                             // If num=2 but only one direction is possible
//                             return null; // Invalid puzzle
//                         }
//                     } else if (num === 1) {
//                         if (canPlaceH) {
//                             const hSlot = getSlot(grid, r, c, 'H');
//                             if (hSlot) slots.push(hSlot);
//                         }
//                         if (canPlaceV) {
//                             const vSlot = getSlot(grid, r, c, 'V');
//                             if (vSlot) slots.push(vSlot);
//                         }
//                     }
//                 }
//             }
//         }
//         return slots;
//     }
//
//     // Helper to check if a cell is numeric
//     function isNumeric(char) {
//         return /^\d+$/.test(char);
//     }
//
//     // Check if a word can start at (r, c) in the given direction
//     function canStartWord(grid, r, c, direction) {
//         if (direction === 'H') {
//             // Ensure there's space to the right
//             if (c + 1 >= cols || grid[r][c + 1] === '.') return false;
//             // Ensure it's the start of a word
//             if (c > 0 && grid[r][c - 1] !== '.') return false;
//             return true;
//         } else {
//             // 'V'
//             // Ensure there's space below
//             if (r + 1 >= rows || grid[r + 1][c] === '.') return false;
//             // Ensure it's the start of a word
//             if (r > 0 && grid[r - 1][c] !== '.') return false;
//             return true;
//         }
//     }
//
//     // Get the slot details starting at (r, c) in the given direction
//     function getSlot(grid, r, c, direction) {
//         let length = 0;
//         if (direction === 'H') {
//             let col = c;
//             while (col < cols && grid[r][col] !== '.') {
//                 length++;
//                 col++;
//             }
//         } else {
//             // 'V'
//             let row = r;
//             while (row < rows && grid[row][c] !== '.') {
//                 length++;
//                 row++;
//             }
//         }
//         // Words must be at least length 2
//         if (length < 2) return null;
//         return { row: r, col: c, direction, length };
//     }
//
//     // Find all slots
//     const slots = findSlots(grid);
//
//     if (slots === null) {
//         console.log("Error1");
//         return;
//     }
//
//     // Check if number of slots matches number of words
//     // Since some slots might be optional (for n=1 with two possible directions),
//     // we need to handle this via backtracking.
//     // Hence, we don't enforce slots.length === words.length here.
//
//     // Sort words by length descending to optimize backtracking
//     const sortedWords = [...words].sort((a, b) => b.length - a.length);
//
//     // Backtracking function to assign words to slots
//     function backtrack(slotIndex, usedWords, currentGrid) {
//         if (slotIndex === slots.length) {
//             // All slots are filled
//             return currentGrid;
//         }
//
//         const slot = slots[slotIndex];
//         const possibleWords = sortedWords.filter((word, idx) => {
//             if (usedWords.has(idx) && usedWords.size > 0) return false;
//             if (word.length !== slot.length) return false;
//             return canFit(currentGrid, slot, word);
//         });
//
//         for (let i = 0; i < possibleWords.length; i++) {
//             const word = possibleWords[i];
//             const wordIndex = words.indexOf(word);
//             if (usedWords.has(wordIndex)) continue;
//
//             // Place the word
//             const newGrid = JSON.parse(JSON.stringify(currentGrid));
//             placeWord(newGrid, slot, word);
//
//             usedWords.add(wordIndex);
//             const result = backtrack(slotIndex + 1, usedWords, newGrid);
//             if (result) {
//                 return result;
//             }
//             usedWords.delete(wordIndex);
//         }
//
//         return null;
//     }
//
//     // Check if a word can fit in the slot
//     function canFit(grid, slot, word) {
//         const { row, col, direction, length } = slot;
//         for (let i = 0; i < length; i++) {
//             let r = row;
//             let c = col;
//             if (direction === 'H') {
//                 c += i;
//             } else {
//                 r += i;
//             }
//             const cell = grid[r][c];
//             if (cell !== '.' && cell !== word[i]) {
//                 return false;
//             }
//         }
//         return true;
//     }
//
//     // Place a word in the slot
//     function placeWord(grid, slot, word) {
//         const { row, col, direction, length } = slot;
//         for (let i = 0; i < length; i++) {
//             if (direction === 'H') {
//                 grid[row][col + i] = word[i];
//             } else {
//                 grid[row + i][col] = word[i];
//             }
//         }
//     }
//
//     // Start backtracking
//     const solutionGrid = backtrack(0, new Set(), grid);
//
//     if (solutionGrid) {
//         // Check for uniqueness by trying to find a second solution
//         let solutionCount = 0;
//         function countSolutions(slotIndex, usedWords, currentGrid) {
//             if (slotIndex === slots.length) {
//                 solutionCount++;
//                 if (solutionCount > 1) return;
//                 return;
//             }
//
//             const slot = slots[slotIndex];
//             const possibleWords = sortedWords.filter((word, idx) => {
//                 if (usedWords.has(idx) && usedWords.size > 0) return false;
//                 if (word.length !== slot.length) return false;
//                 return canFit(currentGrid, slot, word);
//             });
//
//             for (let i = 0; i < possibleWords.length; i++) {
//                 const word = possibleWords[i];
//                 const wordIndex = words.indexOf(word);
//                 if (usedWords.has(wordIndex)) continue;
//
//                 // Place the word
//                 const newGrid = JSON.parse(JSON.stringify(currentGrid));
//                 placeWord(newGrid, slot, word);
//
//                 usedWords.add(wordIndex);
//                 countSolutions(slotIndex + 1, usedWords, newGrid);
//                 if (solutionCount > 1) return;
//                 usedWords.delete(wordIndex);
//             }
//         }
//
//         countSolutions(0, new Set(), grid);
//
//         if (solutionCount === 1) {
//             // Unique solution found
//             const filledGrid = solutionGrid.map(row => row.join('')).join('\n');
//             console.log(filledGrid);
//         } else {
//             // Either no solution or multiple solutions
//             console.log("Error2");
//         }
//     } else {
//         // No solution found
//         console.log("Error3");
//     }
// }
//
// // Test example
// const emptyPuzzle = `2001
// 0..0
// 1000
// 0..0`;
// const words = ['casa', 'alan', 'ciao', 'anta'];
//
// crosswordSolver(emptyPuzzle, words);
//
// /* Expected output:
// casa
// i..l
// anta
// o..n
// */
