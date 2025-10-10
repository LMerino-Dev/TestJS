export function customClassDecorator(message: string) {
  console.log(message);
  return function (classConstructor: Function) {
    console.log('Custom decorator applied to:', classConstructor.name);
  };
}
