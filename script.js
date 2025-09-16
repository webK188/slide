const textInput = document.getElementById('textInput');
const rangeInput = document.getElementById('rangeInput');

rangeInput.addEventListener('input', () => {
    textInput.value = rangeInput.value;
});

textInput.addEventListener('input', () => {
    let val = parseInt(textInput.value);
    if (isNaN(val)) {
        val = rangeInput.min;
    } else {
        val = Math.min(Math.max(val, rangeInput.min), rangeInput.max);
    }
    rangeInput.value = val;
    textInput.value = val; // 입력한 숫자가 범위 밖일 때 보정해주기 위함
});
