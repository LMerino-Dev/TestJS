//* DECORADOR QUE FUNCIONA COMO LOGGER
export function customMethodDecorator(
  target: Object,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`Method ${String(propertyKey)} is called with args:`, args); // Argumentos que recibe el metodo original
    const result = originalMethod.apply(this, args);
    console.log(`Method ${String(propertyKey)} returned:`, result); //Retorna el resultado de la ejecucion del metodo
    return result;
  };
}
