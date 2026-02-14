var user = { name: 'Tharun Balaji', age: 21 };

console.log(user);

type mtp = Record<number, string>

const map: mtp = {
  1: 'a',
  2: 'b',
  3: 'c',
  4: 'd'
}

console.log(typeof map);

const moo: unknown = 0;

let bbb: any = moo;

let value: any = 42;
value = "hello"; // Allowed

console.log(value.toUpperCase());

const str: string = 'a';

console.log(/[A-Z]/.test(str));

export { };