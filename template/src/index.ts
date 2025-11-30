export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export function add(a: number, b: number): number {
  return a + b;
}

// Runtime example
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(greet("World"));
  console.log(`2 + 3 = ${add(2, 3)}`);
}
