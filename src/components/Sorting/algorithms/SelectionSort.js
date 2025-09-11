const selectionSort = (arr, length) => {
  var results = [];
  for (let i = 0; i < length; i++) {
    let min = i;
    arr[i].style = "bar-swap";
    for (let j = i + 1; j < length; j++) {
      if (arr[j].value < arr[min].value) {
        arr[min].style = "bar";
        min = j;
      }
      arr[j].style = "bar-swap";
      arr[min].style = "bar-min";
      results.push(JSON.parse(JSON.stringify(arr)));
      arr[j].style = "bar";
    }
    arr[i].style = "bar";
    [arr[i], arr[min]] = [arr[min], arr[i]];
    arr[i].style = "bar-sorted";
    results.push(JSON.parse(JSON.stringify(arr)));
  }
  results.push(JSON.parse(JSON.stringify(arr)));
  return results;
};
export default selectionSort;
