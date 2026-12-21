export function calculatePrimes(start: number, end: number): number[] {
  const primes: number[] = [];

  for (let number = start; number <= end; number++) {
    if (number < 2) continue;

    let isPrime = true;

    for (let divisor = 2; divisor <= Math.sqrt(number); divisor++) {
      if (number % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      primes.push(number);
    }
  }

  return primes;
}