import prompt from "prompt"

import mainPrompt from "./prompts/prompt-main.js"

import chalk from "chalk"

import createQRcode from "./services/qr-code/create.js"
import createPassword from "./services/password/create.js"


async function main() {
    prompt.get(mainPrompt, async (err, resultchoose) => {
        if (resultchoose.select == 1) {
           await createQRcode();
        }
        if (resultchoose.select == 2) {
            await createPassword();
        }

    });
    prompt.start();
}


main();