function solution(day, cars) {
  let answer = 0;

  for (let i = 0; i < cars.length; i++) {
    if (cars[i] % 10 === day) {
      answer++;
    }
  }

  return answer;
}

console.log(solution(3, [25, 23, 11, 47, 53, 17, 33]));
