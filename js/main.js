'use strict';

window.onload = () => {
    const wordInput = document.getElementById('word');
    const meaningInput = document.getElementById('meaning');
    const addBtn = document.getElementById('addBtn');
    const tbody = document.getElementById('tbody');
    const total = document.getElementById('total');
    const storageKey = 'wordList';

    let wordList = JSON.parse(localStorage.getItem(storageKey)) || [];

    // 編集用ダイアログ関連
    const editDialog = document.getElementById('editDialog');
    const editWordInput = document.getElementById('editWord');
    const editMeaningInput = document.getElementById('editMeaning');
    const saveEditBtn = document.getElementById('saveEditBtn');
    let currentEditIndex = null;

    const saveToStorage = () => {
        localStorage.setItem(storageKey, JSON.stringify(wordList));
    }

    addBtn.addEventListener('click', () => {
        const word = wordInput.value.trim();
        const meaning = meaningInput.value.trim();

        if (word === '' || meaning === '') {
            alert('単語と意味を入力してください。');
            return;
        }

        wordList.push({ word, meaning });
        updateTable();

        wordInput.value = '';
        meaningInput.value = '';
    });


    const updateTable = () => {
        tbody.innerHTML = ''; // tbody内の内容をリセット
        wordList.forEach((wordObj, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
        <td>${wordObj.word}</td>
        <td>${wordObj.meaning}</td>
        <td>
          <button data-index="${index}" class="editBtn">編集</button>
          <button data-index="${index}" class="deleteBtn">削除</button>
        </td>
      `;
            tbody.appendChild(row);
        });

        total.textContent = `全${wordList.length}件`;
        saveToStorage();
    }

    table.addEventListener('click', (e) => {
        const target = e.target;
        const index = target.dataset.index;

        if (target.classList.contains('editBtn')) {
            currentEditIndex = index;
            editWordInput.value = wordList[index].word;
            editMeaningInput.value = wordList[index].meaning;
            editDialog.showModal();
        } else if (target.classList.contains('deleteBtn')) {
            wordList.splice(index, 1);
            updateTable();
        }
    });

    saveEditBtn.addEventListener('click', () => {
        const newWord = editWordInput.value.trim();
        const newMeaning = editMeaningInput.value.trim();

        if (newWord === '' || newMeaning === '') {
            alert('単語と意味を入力してください。');
            return;
        }

        wordList[currentEditIndex] = { word: newWord, meaning: newMeaning };
        updateTable();
        editDialog.close();
    });
    updateTable();
};