function solution(s) {
  let answer = "";

  for (const char of s) {
    const ASCII = char.charCodeAt();

    if (ASCII >= 65 && ASCII <= 90) {
      answer += String.fromCharCode(ASCII + 32);
    } else if (ASCII >= 97 && ASCII <= 122) {
      answer += String.fromCharCode(ASCII - 32);
    }
  }

  return answer;
}

console.log(solution("StuDy"));
