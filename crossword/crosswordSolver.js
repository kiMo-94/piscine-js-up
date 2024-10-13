function crosswordSolver(emptyPuzzle, words){
    // Validate input
    if (!emptyPuzzle){
        console.log("Error: No 'puzzle' input found");
        return;
    } else if (!words) {
        console.log("Error: No 'words' input found");
        return;
    } else if (typeof emptyPuzzle !== 'string'){
        console.log("Error: Invalid 'puzzle' input - not a string");
        return;
    } else if (!Array.isArray(words)) {
        console.log("Error: Invalid 'words' input - not an array");
        return;
    }

    // Convert puzzle string to 2D array
    const  grid = emptyPuzzle.split('\n').map(row => row.split(''));
    const rows = grid.length;
    const cols = grid[0].length;

    console.log(grid);
    console.log(findSlots(grid));
    // console.log(grid);




    // Function to identify all possible slots
    function findSlots(grid) {
        const slots = [];
        // Directions: 'H' for horizontal, 'V' for vertical

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const cell = grid[r][c];
                if (isNumeric(cell)) {
                    const num = parseInt(cell, 10);
                    if (num < 0 || num > 2) {
                        // Assuming numbers are only 1 or 2
                        return console.log("Error - invalid number inside a grid slot"); // Invalid number
                    }

                    // Check Horizontal slot
                    const canPlaceH = canStartWord(grid, r, c, 'H');
                    // Check Vertical slot
                    const canPlaceV = canStartWord(grid, r, c, 'V');

                    // Count possible directions
                    let possibleDirs = 0;
                    if (canPlaceH) possibleDirs++;
                    if (canPlaceV) possibleDirs++;

                    if (possibleDirs < num) {
                        // Not enough directions to satisfy the number
                        return null;
                    }

                    // Add slots based on the number
                    if (num === 2) {
                        if (canPlaceH && canPlaceV) {
                            const hSlot = getSlot(grid, r, c, 'H');
                            const vSlot = getSlot(grid, r, c, 'V');
                            if (hSlot) slots.push(hSlot);
                            if (vSlot) slots.push(vSlot);
                        } else {
                            // If num=2 but only one direction is possible
                            return null; // Invalid puzzle
                        }
                    } else if (num === 1) {
                        if (canPlaceH) {
                            const hSlot = getSlot(grid, r, c, 'H');
                            if (hSlot) slots.push(hSlot);
                        }
                        if (canPlaceV) {
                            const vSlot = getSlot(grid, r, c, 'V');
                            if (vSlot) slots.push(vSlot);
                        }
                    }
                }
            }
        }
        return slots;
    }

    // Check if a word can start at (r, c) in the given direction
    function canStartWord(grid, r, c, direction) {
        if (direction === 'H') {
            // Ensure there's space to the right
            return !(c + 1 >= cols || grid[r][c + 1] === '.');

        } else {
            // 'V'
            // Ensure there's space below
            return !(r + 1 >= rows || grid[r + 1][c] === '.');

        }
    }

    // Get the slot details starting at (r, c) in the given direction
    function getSlot(grid, r, c, direction) {
        let length = 0;
        if (direction === 'H') {
            let col = c;
            while (col < cols && grid[r][col] !== '.') {
                length++;
                col++;
            }
        } else {
            // 'V'
            let row = r;
            while (row < rows && grid[row][c] !== '.') {
                length++;
                row++;
            }
        }
        // Words must be at least length 2
        if (length < 2) return null;
        return { row: r, col: c, direction, length };
    }

    // Find all slots
    const slots = findSlots(grid);
    let availableSlots = slots.length - checkDoubleSlots(emptyPuzzle);


    // If number of slots doesn't match number of words, return 'Error'
    if (availableSlots !== words.length) {
        return console.log("Error: number of slots doesn't match number of words");
    }
}

function checkDoubleSlots(emptyPuzzle) {
    return emptyPuzzle.split("2").length-1;
}

// Helper to check if a cell is numeric
function isNumeric(char) {
    return /^\d+$/.test(char);
}


const emptyPuzzle = `2001
0..0
1000
0..0`
const words = ['casa', 'alan', 'ciao', 'anta']

crosswordSolver(emptyPuzzle, words)

/* output:
`casa
i..l
anta
o..n`
*/