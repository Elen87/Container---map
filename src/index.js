import ErrorRepository from './js/ErrorRepository';

const errorRepo = new ErrorRepository();

console.log('=== Error Repository Demo ===');
console.log('Error 404:', errorRepo.translate(404));
console.log('Error 999:', errorRepo.translate(999));

console.log('\n=== Adding new error ===');
errorRepo.addError(1001, 'Custom error - данные не валидны');
console.log('Error 1001:', errorRepo.translate(1001));

console.log('\n=== All errors ===');
const allErrors = errorRepo.getAllErrors();
allErrors.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});

export default errorRepo;
