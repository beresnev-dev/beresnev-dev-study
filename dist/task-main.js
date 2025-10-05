import * as readline from 'readline';
export function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.question('Введите что-нибудь: ', (answer) => {
        console.log(`Вы ввели: ${answer}`);
        rl.close();
    });
}
main();
//# sourceMappingURL=task-main.js.map