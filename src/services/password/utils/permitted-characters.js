async function permittedCharacters() {
    let permmitted = [];
    if (process.env.UPPERCASE_LETTERS === "true") {
        permmitted.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ") // adiciona dentro de characters caso condição seja verdadeira
    }

    if (process.env.LOWERCASE_LETTERS === "true") {
        permmitted.push(... "abcdefghijklmnopqrstuvwxyz")
    }

    if (process.env.NUMBERS === "true") {
        permmitted.push(... "0123456789")
    }

    if (process.env.SPECIAL_CHARACTERS === "true") {
        permmitted.push(... "!@#$%¨&*()-_+=")
    }
    return permmitted;
}
export default permittedCharacters;