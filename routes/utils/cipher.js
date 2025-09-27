
const morseMap = {
  'A': '.-',    'B': '-...',  'C': '-.-.',  'D': '-..',
  'E': '.',     'F': '..-.',  'G': '--.',   'H': '....',
  'I': '..',    'J': '.---',  'K': '-.-',   'L': '.-..',
  'M': '--',    'N': '-.',    'O': '---',   'P': '.--.',
  'Q': '--.-',  'R': '.-.',   'S': '...',   'T': '-',
  'U': '..-',   'V': '...-',  'W': '.--',   'X': '-..-',
  'Y': '-.--',  'Z': '--..',

  '0': '-----', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.',

  ' ': '/' 
};

// Invertir Diccionario para decifrar
const reverseMorseMap = {};
for (const key in morseMap) {
  reverseMorseMap[morseMap[key]] = key;
}

// Encrypt: texto normal -> morse 
function encrypt(password) {
  if (typeof password !== 'string') password = String(password);
  return password
    .toUpperCase()
    .split('')
    .map(ch => morseMap[ch] || '') 
    .join(' '); // separamos códigos por espacio
}

// Decrypt: morse -> texto normal 
function decrypt(cipherText) {
  if (!cipherText) return '';
  return cipherText
    .split(' ')
    .map(code => reverseMorseMap[code] || '')
    .join('');
}

// Compare: compara un texto con su versión en morse 
function compare(plain, ciphered) {
  return encrypt(plain) === ciphered;
}

module.exports = {
  encrypt,
  decrypt,
  compare
};
