import chalk from "chalk"

const promptQRcode =[
    {
        name: "Link",
        description: chalk.yellow.italic("Digite o link para gerar o QRCODE"),
        require: true
    },
    {
        name:"type",
        description: chalk.yellow.italic("Escolha se deseja que seja pelo terminal ou normal.  (1 - Normal (2 - Terminal"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Escolha apenas entre 1 e 2"),
        require: true
    }
];

export default promptQRcode;