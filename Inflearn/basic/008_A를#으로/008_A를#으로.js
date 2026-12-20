function solution(word) {
  let answer = "";

  for (const char of word) {
    if (char === "A") {
      answer += "#";
    } else {
      answer += char;
    }
  }

  return answer;
}

console.log(solution("BANANA"));
