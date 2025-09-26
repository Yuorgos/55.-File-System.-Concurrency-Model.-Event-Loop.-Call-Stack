
console.log('#54. Node.js homework: deleteFileAsync');

async function deleteFileAsync(filename) {
  try {
    const fs = await import('fs/promises');
    await fs.unlink(filename);
    console.log('Файл успішно видалено');
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Файл не існує:', filename);
    } else {
      console.error('Помилка при видаленні файлу:', error);
    }
    throw error;
  }
}

export { deleteFileAsync };
