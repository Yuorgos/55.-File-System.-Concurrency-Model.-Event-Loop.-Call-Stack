
console.log('#54. Node.js homework: readFileAsync');

async function readFileAsync(filename) {
  try {
    const fs = await import('fs/promises');
    const content = await fs.readFile(filename, 'utf8');
    console.log('Файл успішно прочитано:', content);
    return content;
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Файл не існує:', filename);
    } else {
      console.error('Помилка при читанні файлу:', error);
    }
    throw error;
  }
}

export { readFileAsync };
