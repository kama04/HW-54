console.log('#53. JavaScript homework example file');

/*
 *
 * #1
 *
 * Технічне завдання для розробки функції "isDebugMode"
 *
 * Задача:
 * Розробити функцію, яка визначає чи знаходиться додаток у режимі відладки, виходячи зі значення змінної середовища `NODE_ENV`.
 * Функція повинна аналізувати стан середовища і відповідно повертати булеве значення, яке індикує режим відладки.
 * Додатково функція забезпечує логування процесу перевірки для допомоги у розумінні поточного стану виконання та середовища.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - Не потребує вхідних параметрів.
 *
 * 2. Визначення режиму відладки:
 *  - Функція `isDebugMode()` перевіряє значення змінної середовища `NODE_ENV`.
 *  - Повертає `true`, якщо `NODE_ENV` дорівнює 'development'.
 *  - Повертає `false`, якщо `NODE_ENV` має будь-яке інше значення або не встановлено.
 *
 * 3. Логування:
 *  - Логування поверненого значення у консоль перед завершенням функції.
 *  - Опційно, логування поточного значення `NODE_ENV` для кращого розуміння стану середовища.
 *
 * Технічні вимоги:
 * - Строга перевірка рівності використовуючи оператор `===`.
 * - Запис функції має бути виконаний з використанням стрілкової функції для підтримки сучасних стандартів ES6+.
 * - Код має бути написаний чисто і чітко, з урахуванням потенційних розширень для додаткових перевірок середовища.
 *
 */

const isDebugMode = () => {
  const nodeEnv = process.env.NODE_ENV;
  const isDebug = nodeEnv === 'development';

  console.log(`NODE_ENV: ${nodeEnv ?? 'undefined'}, isDebugMode: ${isDebug}`);

  return isDebug;
};


/*
 *
 * #2
 *
 * Технічне завдання для розробки функцій "encodeToBase64", "encodeToHex", "decodeFromBase64", і "decodeFromHex"
 *
 * Задача:
 * Розробити набір функцій, які забезпечують кодування та декодування рядків.
 * Функції повинні дозволяти об'єднувати вхідні параметри у рядок з роздільником та кодувати або декодувати його у формати Base64 і Hex.
 * Ці функції мають бути гнучкими для обробки довільної кількості рядків та забезпечувати чітке логування процесів кодування та декодування.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - Довільна кількість рядків як параметри функцій.
 *
 * 2. Операції кодування:
 *  - Використання функції `encodeToBase64(...args)`: об'єднання всіх аргументів у рядок з роздільником `:` і кодування його в формат base64.
 *  - Використання функції `encodeToHex(...args)`: об'єднання всіх аргументів у рядок з роздільником `:` і кодування його в шістнадцятковий формат.
 *
 * 3. Операції декодування:
 *  - Використання функції `decodeFromBase64(base64String)`: декодування рядка з формату base64 у звичайний рядок.
 *  - Використання функції `decodeFromHex(hexString)`: декодування рядка з шістнадцяткового формату у звичайний рядок.
 *
 * 4. Логування:
 *  - Логування отриманих даних у консоль при виклику кожної з функцій.
 *  - Логування можливих помилок в процесі кодування/декодування.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), зокрема rest-параметрів для збору аргументів.
 * - Належне управління помилками та виключеннями.
 * - Код має бути чистим, добре структурованим, зі зрозумілими назвами змінних та функцій.
 *
 */

// Функції для кодування даних з довільною кількістю аргументів
const encodeToBase64 = (...args) => {
  try {
    console.log('Encoding to Base64:', args);

    const combinedString = args.join(':');
    const result = Buffer.from(combinedString, 'utf8').toString('base64');

    console.log('Encoded Base64:', result);
    return result;
  } catch (error) {
    console.error('Base64 encoding error:', error.message);
    throw error;
  }
};

const encodeToHex = (...args) => {
  try {
    console.log('Encoding to Hex:', args);

    const combinedString = args.join(':');
    const result = Buffer.from(combinedString, 'utf8').toString('hex');

    console.log('Encoded Hex:', result);
    return result;
  } catch (error) {
    console.error('Hex encoding error:', error.message);
    throw error;
  }
};

const decodeFromBase64 = (base64String) => {
  try {
    console.log('Decoding from Base64:', base64String);

    const result = Buffer.from(base64String, 'base64').toString('utf8');

    console.log('Decoded string:', result);
    return result;
  } catch (error) {
    console.error('Base64 decoding error:', error.message);
    throw error;
  }
};

const decodeFromHex = (hexString) => {
  try {
    console.log('Decoding from Hex:', hexString);

    const result = Buffer.from(hexString, 'hex').toString('utf8');

    console.log('Decoded string:', result);
    return result;
  } catch (error) {
    console.error('Hex decoding error:', error.message);
    throw error;
  }
};

const base64Encoded = encodeToBase64('john@email.com', '123', 'extraData')
console.log('Base64 Encoded:', base64Encoded)

const hexEncoded = encodeToHex('john@email.com', '123', 'extraData')
console.log('Hex Encoded:', hexEncoded)

const base64Decoded = decodeFromBase64(base64Encoded)
console.log('Base64 Decoded:', base64Decoded)

const hexDecoded = decodeFromHex(hexEncoded)
console.log('Hex Decoded:', hexDecoded)

/*
 *
 * #3
 *
 * Технічне завдання для розробки функцій "safeDecodeFromBase64" та "safeDecodeFromHex"
 *
 * Задача:
 * Розробити функції для безпечного декодування даних з форматів base64 та hex.
 * Функції повинні перевіряти валідність вхідних рядків і забезпечувати відповідні повідомлення про помилки та логування успішного виконання.
 *
 * Функціональні вимоги:
 * 1. Вхідні параметри:
 *  - `base64String` та `hexString`: рядки, які мають бути декодовані відповідно з форматів base64 та hex.
 *
 * 2. Операції декодування з перевіркою:
 *  - Використання функції `safeDecodeFromBase64(base64String)`: перевірка на валідність рядка у форматі base64 перед декодуванням, повернення декодованого рядка або помилки при невалідних даних.
 *  - Використання функції `safeDecodeFromHex(hexString)`: перевірка на валідність рядка у шістнадцятковому форматі перед декодуванням, повернення декодованого рядка або помилки при невалідних даних.
 *
 * 3. Обробка помилок:
 *  - Якщо декодування не вдається через невалідність вхідних даних, функції викидають помилку з інформативним повідомленням (`Invalid base64 string` або `Invalid hex string`).
 *  - Забезпечення прозорого інформування користувача про помилку при її виникненні.
 *
 * 4. Логування:
 *  - Логування декодованих даних у консоль при успішному декодуванні.
 *  - Логування помилок у консоль при їх виникненні.
 *
 * Технічні вимоги:
 * - Використання сучасних можливостей JavaScript (ES6+), зокрема регулярних виразів для перевірки формату вхідних даних.
 * - Належне управління помилками та виключеннями.
 * - Код має бути чистим, добре структурованим, зі зрозумілими назвами змінних та функцій.
 *
 */

const isValidBase64 = (value) => {
  if (typeof value !== 'string' || value.length === 0) return false;

  // base64 chars + optional padding (=). Also length must be multiple of 4.
  const base64Regex = /^[A-Za-z0-9+/]+={0,2}$/;

  return value.length % 4 === 0 && base64Regex.test(value);
};

const isValidHex = (value) => {
  if (typeof value !== 'string' || value.length === 0) return false;

  // hex only, even length
  const hexRegex = /^[0-9a-fA-F]+$/;

  return value.length % 2 === 0 && hexRegex.test(value);
};

const safeDecodeFromBase64 = (base64String) => {
  try {
    console.log('Safe decoding from Base64:', base64String);

    if (!isValidBase64(base64String)) {
      throw new Error('Invalid base64 string');
    }

    const decodedString = Buffer.from(base64String, 'base64').toString('utf8');
    console.log('Safe decoded string:', decodedString);

    return decodedString;
  } catch (error) {
    console.error('Safe Base64 decoding error:', error.message);
    throw new Error('Invalid base64 string');
  }
};

const safeDecodeFromHex = (hexString) => {
  try {
    console.log('Safe decoding from Hex:', hexString);

    if (!isValidHex(hexString)) {
      throw new Error('Invalid hex string');
    }

    const decodedString = Buffer.from(hexString, 'hex').toString('utf8');
    console.log('Safe decoded string:', decodedString);

    return decodedString;
  } catch (error) {
    console.error('Safe Hex decoding error:', error.message);
    throw new Error('Invalid hex string');
  }
};


// ! Приклад використання:
const safeBase64Decoded = safeDecodeFromBase64(base64Encoded)
console.log('Safe Base64 Decoded:', safeBase64Decoded)

const safeHexDecoded = safeDecodeFromHex(hexEncoded)
console.log('Safe Hex Decoded:', safeHexDecoded)

module.exports = {
  isDebugMode,
  encodeToBase64,
  encodeToHex,
  decodeFromBase64,
  decodeFromHex,
  safeDecodeFromBase64,
  safeDecodeFromHex,
};
