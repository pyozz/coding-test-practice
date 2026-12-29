function solution(sentence, word) {
  let answer = 0;

  for (const char of sentence) {
    if (char === word) {
      answer++;
    }
  }

  return answer;
}

console.log(solution("COMPUTERPROGRAMMING", "R"));
