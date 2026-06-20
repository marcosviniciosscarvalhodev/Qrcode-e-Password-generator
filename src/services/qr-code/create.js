import prompt from 'prompt'
import promptQRcode from '../../prompts/prompt-qrcode.js';
import handler from './handler.js';

async function createQRcode(){
    prompt.get(promptQRcode, handler)
    prompt.start()
}
export default createQRcode;