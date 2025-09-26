
import { writeFileAsync } from './writeFileAsync.js';
import { readFileAsync } from './readFileAsync.js';
import { deleteFileAsync } from './deleteFileAsync.js';

const filename = 'example.txt';
const content = 'Привіт, це тестовий файл!';

(async () => {
  try {
    await writeFileAsync(filename, content);
    await readFileAsync(filename);
    await deleteFileAsync(filename);
  } catch (error) {
    console.error('Виникла помилка у процесі роботи з файлом:', error);
  }
})();
