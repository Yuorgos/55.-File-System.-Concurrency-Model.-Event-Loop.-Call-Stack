
console.log('#54. Node.js homework: writeFileAsync');

async function writeFileAsync(filename, content) {
  try {
    const fs = await import('fs/promises');
    await fs.writeFile(filename, content);
    console.log('Файл успішно записано');
  } catch (error) {
    console.error('Помилка при записі файлу:', error);
    throw error;
  }
}

export { writeFileAsync };
