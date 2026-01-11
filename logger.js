function logger(iter) {
  for (iter, result = iter.next(); !result.done; result = iter.next()) {
    console.log(result.value);
  }
}